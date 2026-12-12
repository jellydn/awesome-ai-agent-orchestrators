import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

type Project = { repository: string; id: number | null; claimedLicense?: string; section?: string; pricingSources?: string[]; identityEvidence?: string; reason?: string };
type Metadata = { id: number; full_name: string; stargazers_count: number; archived: boolean; disabled: boolean; fork: boolean; license: { spdx_id: string } | null; html_url: string; homepage: string | null; description: string | null; pushed_at: string };
type ApiResult = { status: number; data?: any; error?: string; url: string };
type LinkResult = { url: string; finalUrl?: string; status?: number; result: string; error?: string };
const API = 'https://api.github.com';
const normalize = (value: string) => value.toLowerCase();
const repoPattern = /^[\w.-]+\/[\w.-]+$/;

export function repositoryFromUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null;
    const [owner, raw] = url.pathname.split('/').filter(Boolean);
    const name = raw?.replace(/\.git$/, '');
    return owner && name && repoPattern.test(owner + '/' + name) ? owner + '/' + name : null;
  } catch { return null; }
}

// Audit only project entries, not author links, badges, related lists or benchmark names.
export function extractProjects(markdown: string): Project[] {
  const projects = new Map<string, Project>();
  let section = '';
  for (const line of markdown.split('\n')) {
    if (/^## /.test(line)) section = line;
    if (!/^## \*\*(?:[123]\.|6\.)/.test(section)) continue;
    const match = line.match(/^\s*(?:-\s+|\|\s*)\[([^\]]+)\]\((https:\/\/github\.com\/[^)\s]+)\)/i);
    if (!match) continue;
    const repository = repositoryFromUrl(match[2]);
    if (!repository) continue;
    const key = normalize(repository);
    const project = projects.get(key) ?? { repository, id: null, section };
    if (line.startsWith('|')) project.claimedLicense = line.split('|')[2]?.trim();
    projects.set(key, project);
  }
  return [...projects.values()];
}

export function extractLinks(markdown: string): string[] {
  const links = new Set<string>();
  for (const match of markdown.matchAll(/\]\((https?:\/\/[^)\s]+)\)|(?:href|src)="(https?:\/\/[^"]+)"|<(https?:\/\/[^>\s]+)>/gi)) {
    links.add(match[1] ?? match[2] ?? match[3]);
  }
  return [...links].sort();
}

export function classifyLink(status: number): string {
  if (status >= 200 && status < 300) return 'reachable';
  if (status === 404 || status === 410) return 'possibly-broken';
  return 'inconclusive';
}

export function evaluate(project: Project, named: ApiResult, pinned: ApiResult | null, minimum: number) {
  const findings: string[] = [];
  const observed = named.status === 200 ? named.data as Metadata : null;
  const byId = pinned?.status === 200 ? pinned.data as Metadata : null;
  const valid = (m: Metadata | null) => m && Number.isInteger(m.id) && typeof m.full_name === 'string' && Number.isInteger(m.stargazers_count) && typeof m.archived === 'boolean';
  const verified = Boolean(project.id !== null && valid(byId) && byId!.id === project.id &&
    (!observed || observed.id === project.id));
  const metadata = verified ? byId : observed;
  if (named.status !== 200) findings.push('listed-url-http-' + named.status);
  if (project.id === null) findings.push('identity-review-required');
  else if (!verified) findings.push('identity-unverified');
  if (observed && project.id !== null && observed.id !== project.id) findings.push('identity-mismatch');
  if (!valid(metadata)) findings.push('metadata-unavailable');
  if (valid(metadata)) {
    if (verified && normalize(metadata!.full_name) !== normalize(project.repository)) findings.push('canonical-rename');
    if (metadata!.stargazers_count < minimum) findings.push('below-threshold');
    if (metadata!.archived) findings.push('archived');
    if (metadata!.disabled) findings.push('disabled');
    if (metadata!.fork) findings.push('fork-review');
    const spdx = metadata!.license?.spdx_id;
    if (!spdx || spdx === 'NOASSERTION') findings.push('license-review');
    if (project.claimedLicense && spdx && spdx !== 'NOASSERTION' &&
        normalize(project.claimedLicense) !== normalize(spdx)) findings.push('license-claim-review');
  }
  const eligible = verified && valid(metadata) && !metadata!.archived && !metadata!.disabled &&
    !metadata!.fork && metadata!.stargazers_count >= minimum;
  return { repository: project.repository, expectedId: project.id, identityVerified: verified,
    eligibility: eligible ? 'eligible' : verified && valid(metadata) ? 'ineligible-or-review' : 'unverified',
    proposedIdentity: project.id === null && valid(observed) ? { id: observed!.id, repository: observed!.full_name } : null,
    metadata, findings, api: { listed: { status: named.status, url: named.url, error: named.error },
      pinned: pinned && { status: pinned.status, url: pinned.url, error: pinned.error } },
    manualReview: ['orchestration description', 'license scope', 'pricing and plan terms'] };
}

async function api(path: string): Promise<ApiResult> {
  let url = new URL(path, API);
  try {
    for (let attempt = 0; attempt < 5; attempt++) {
      // Never forward the GitHub token to another origin.
      if (url.origin !== API) return { status: 0, url: url.href, error: 'Unexpected API redirect' };
      const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'awesome-agent-orchestrators-audit' };
      if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
      const response = await fetch(url, { headers, redirect: 'manual', signal: AbortSignal.timeout(15000) });
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        const next = response.headers.get('location');
        await response.body?.cancel();
        if (!next) return { status: response.status, url: url.href, error: 'Missing redirect location' };
        url = new URL(next, url);
        continue;
      }
      const data = await response.json().catch(() => null);
      return { status: response.status, url: url.href, data,
        ...(response.ok ? {} : { error: String(data?.message ?? response.statusText) }) };
    }
    return { status: 0, url: url.href, error: 'Redirect limit exceeded' };
  } catch (error) { return { status: 0, url: url.href, error: String(error) }; }
}

async function checkLink(url: string): Promise<LinkResult> {
  try {
    // Public links only; no credentials. A blocked or throttled request is not proof of a dead link.
    const options = { redirect: 'follow' as const, signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'awesome-agent-orchestrators-audit' } };
    let response = await fetch(url, { ...options, method: 'HEAD' });
    if (!response.ok) {
      await response.body?.cancel();
      response = await fetch(url, { ...options, method: 'GET', signal: AbortSignal.timeout(12000) });
    }
    const result = { url, finalUrl: response.url, status: response.status, result: classifyLink(response.status) };
    await response.body?.cancel();
    return result;
  } catch (error) { return { url, result: 'inconclusive', error: String(error) }; }
}

async function pool<T, R>(items: T[], worker: (item: T) => Promise<R>, concurrency = 5): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += concurrency) {
    results.push(...await Promise.all(items.slice(i, i + concurrency).map(worker)));
  }
  return results;
}

async function json(path: string) { return JSON.parse(await readFile(path, 'utf8')); }

export async function main() {
  const readme = await readFile('README.md', 'utf8');
  const inventory = await json('data/projects.json');
  const watchlist = await json('data/watchlist.json');
  const minimum = inventory.minimumStars;
  if (minimum !== 1000) throw new Error('Unexpected eligibility threshold');
  const live = extractProjects(readme);
  const saved = new Map<string, Project>(inventory.projects.map((p: Project) => [normalize(p.repository), p]));
  const current = live.map(p => ({ ...saved.get(normalize(p.repository)), ...p,
    id: saved.get(normalize(p.repository))?.id ?? null }));
  const stale = inventory.projects.filter((p: Project) => !live.some(x => normalize(x.repository) === normalize(p.repository)));
  const newEntries = live.filter(p => !saved.has(normalize(p.repository))).map(p => p.repository);
  const source = await api('/repos/jellydn/my-ai-tools/readme');
  const reference = source.status === 200 && source.data?.encoding === 'base64'
    ? Buffer.from(source.data.content, 'base64').toString('utf8') : '';
  const referenceRepos = [...new Set(extractLinks(reference).map(repositoryFromUrl).filter(Boolean))] as string[];
  const currentKeys = new Set(current.map(p => normalize(p.repository)));
  const candidates = referenceRepos.filter(p => !currentKeys.has(normalize(p)));
  const audit = async (p: Project) => {
    if (!repoPattern.test(p.repository) || (p.id !== null && !Number.isSafeInteger(p.id))) throw new Error('Invalid inventory entry: ' + p.repository);
    const [named, pinned] = await Promise.all([api('/repos/' + p.repository), p.id === null ? null : api('/repositories/' + p.id)]);
    return { ...evaluate(p, named, pinned, minimum), section: p.section,
      identityEvidence: p.identityEvidence, pricingSources: p.pricingSources ?? [],
      referenceMatch: referenceRepos.some(x => normalize(x) === normalize(p.repository)) };
  };
  const projects = await pool(current, audit);
  const watched = await pool(watchlist.projects as Project[], audit);
  const extraPricing = current.flatMap(p => p.pricingSources ?? []);
  const links = await pool([...new Set([...extractLinks(readme), ...extraPricing])].sort(), checkLink);
  const date = new Date().toISOString();
  const report = { checkedAt: date, minimumStars: minimum, source: { repository: 'jellydn/my-ai-tools', status: source.status, url: source.url, blobSha: source.data?.sha ?? null, exactRepositoryLinks: referenceRepos },
    projects, watchlist: watched, unresolvedWatchlist: watchlist.unresolved, inventoryDrift: { newEntries, stale }, links,
    discoveryCandidates: candidates.map(repository => ({ repository, status: 'manual-identity-and-scope-review' })),
    manualReview: ['Vendor pricing and usage limits: link reachability does not verify price.', 'README claims and orchestration scope: compare against official docs.', 'Unpinned identities: verify official provenance before accepting proposed IDs.', 'New candidates: assess scope, verify canonical identity and threshold before adding.'] };
  const flagged = projects.filter(p => p.findings.length);
  const eligible = projects.filter(p => p.eligibility === 'eligible').length;
  const summary = [
    '# Repository audit — ' + date, '',
    '- Listed GitHub repositories: ' + projects.length,
    '- Verified eligible: ' + eligible,
    '- Identity unverified: ' + projects.filter(p => !p.identityVerified).length,
    '- Flagged entries: ' + flagged.length,
    '- External links checked: ' + links.length,
    '- Potentially broken links: ' + links.filter(l => l.result === 'possibly-broken').length,
    '- Inconclusive links: ' + links.filter(l => l.result === 'inconclusive').length,
    '- my-ai-tools README HTTP status: ' + source.status, '',
    '## Review proposals (not automatic edits)', '',
    ...flagged.map(p => '- ' + p.repository + ': ' + p.findings.join(', ') +
      (p.proposedIdentity ? ' (observed ID ' + p.proposedIdentity.id + ', ' + p.proposedIdentity.repository + ')' : '') +
      (p.metadata ? ' — ' + p.metadata.stargazers_count + ' stars; ' + (p.metadata.license?.spdx_id ?? 'license unknown') : '')),
    '', '## Watchlist', '',
    ...watched.map(p => '- ' + p.repository + ': ' + p.eligibility + ' — ' + (p.metadata?.stargazers_count ?? 'unknown') + ' stars'),
    ...watchlist.unresolved.map((p: {name: string}) => '- ' + p.name + ': identity unresolved'),
    '', '## Link review', '',
    ...links.filter(l => l.result !== 'reachable').map(l => '- ' + l.url + ': ' + l.result + ' (' + (l.status ?? l.error ?? 'unknown') + ')'),
    '', '## Inventory drift', '',
    '- New README entries: ' + (newEntries.join(', ') || 'none'),
    '- Stale inventory entries: ' + (stale.map((p: Project) => p.repository).join(', ') || 'none'),
    '', '## Manual research', '',
    ...report.manualReview.map(s => '- ' + s),
    '- Exact reference links not currently listed: ' + candidates.length + ' (see JSON; not recommendations).', '',
    'No README entries or verification dates were modified. A reported 404, low star count or archived flag requires review.', ''
  ].join('\n');
  const out = resolve('reports');
  await mkdir(out, { recursive: true });
  const prefix = date.replace(/[:.]/g, '-');
  await writeFile(resolve(out, prefix + '.json'), JSON.stringify(report, null, 2) + '\n');
  await writeFile(resolve(out, prefix + '.md'), summary);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
  console.log(summary);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
