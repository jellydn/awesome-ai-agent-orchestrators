import test from 'node:test';
import assert from 'node:assert/strict';
import { extractProjects, extractLinks, repositoryFromUrl, classifyLink, evaluate } from './audit.ts';

const project = { repository: 'old/tool', id: 42 };
const meta = { id: 42, full_name: 'new/tool', stargazers_count: 1000, archived: false, disabled: false, fork: false, license: { spdx_id: 'MIT' } };
const response = (data: any, status = 200) => ({ status, data, url: 'https://api.github.com/repos/old/tool' });

test('exact upstream links are deduplicated, including monorepo paths', () => {
  const markdown = '## **1. Desktop & GUI Orchestrators**\n| [Tool](https://github.com/old/tool) | MIT | Free |\n- [tool](https://github.com/OLD/TOOL/tree/main/feature) - desc\n## **9. Author**\n- [Unrelated](https://github.com/a/b)';
  const result = extractProjects(markdown);
  assert.equal(result.length, 1);
  assert.equal(result[0].repository, 'old/tool');
  assert.equal(result[0].claimedLicense, 'MIT');
  assert.equal(repositoryFromUrl('https://github.com/mastra-ai/mastra/tree/main/mastracode/factory'), 'mastra-ai/mastra');
  assert.equal(repositoryFromUrl('https://github.com.evil.example/a/b'), null);
  assert.equal(repositoryFromUrl('https://github.com/owner'), null);
});

test('stable ID verifies a moved repository at exactly the threshold', () => {
  const result = evaluate(project, response(meta), response(meta), 1000);
  assert.equal(result.eligibility, 'eligible');
  assert.ok(result.findings.includes('canonical-rename'));
});

test('same-name replacement with different ID never qualifies', () => {
  const result = evaluate(project, response({ ...meta, id: 99, stargazers_count: 50000 }), response(meta), 1000);
  assert.equal(result.eligibility, 'unverified');
  assert.ok(result.findings.includes('identity-mismatch'));
});

test('unpinned high-star repo produces evidence, not eligibility', () => {
  const result = evaluate({ ...project, id: null }, response(meta), null, 1000);
  assert.equal(result.eligibility, 'unverified');
  assert.deepEqual(result.proposedIdentity, { id: 42, repository: 'new/tool' });
});

test('archived, disabled, forked and below-threshold repos need review', () => {
  for (const patch of [{ archived: true }, { disabled: true }, { fork: true }, { stargazers_count: 999 }]) {
    const data = { ...meta, ...patch };
    assert.equal(evaluate(project, response(data), response(data), 1000).eligibility, 'ineligible-or-review');
  }
});

test('API error cannot be used as evidence of ineligibility', () => {
  const error = response(null, 403);
  const result = evaluate(project, error, error, 1000);
  assert.equal(result.eligibility, 'unverified');
  assert.ok(result.findings.includes('metadata-unavailable'));
  assert.ok(!result.findings.includes('below-threshold'));
});

test('license conflicts are review findings, not automatic edits', () => {
  const result = evaluate({ ...project, claimedLicense: 'Apache-2.0' }, response(meta), response(meta), 1000);
  assert.ok(result.findings.includes('license-claim-review'));
});

test('external links distinguish unavailable from blocked', () => {
  assert.deepEqual(extractLinks('[a](https://a.example) [a](https://a.example) <a href="https://b.example">b</a>'), ['https://a.example', 'https://b.example']);
  assert.equal(classifyLink(200), 'reachable');
  assert.equal(classifyLink(404), 'possibly-broken');
  for (const status of [401, 403, 429, 503]) assert.equal(classifyLink(status), 'inconclusive');
});
