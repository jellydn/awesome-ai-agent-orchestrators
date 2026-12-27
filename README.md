# **Awesome AI Agent Orchestrators**
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-3-orange.svg?style=flat-square)](#contributors-)
<!-- ALL-CONTRIBUTORS-BADGE:END -->

_A curated list of awesome AI coding-agent orchestrators and the companion tools that make multi-agent development practical._

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

AI coding is moving from **one agent in one terminal** to **orchestrated teams of agents**. This list focuses on software that coordinates coding agents: spawning and supervising parallel sessions, isolating work, routing tasks, enabling agent-to-agent or human-to-agent coordination, reviewing changes, and integrating results.

**Orchestrator** is intentionally broad here. It includes desktop Agent Development Environments (ADEs), terminal/TUI multiplexers, task and Kanban systems, and programmable multi-agent workflow engines. A tool does not need to resemble Conductor to qualify.

> [!NOTE]
> Companion tools are kept separate so this remains an orchestrator list rather than a generic AI-tools directory.
>
> **Curation threshold:** GitHub-hosted tools must have **at least 1,000 stars on their canonical upstream repository**. Links and star eligibility were last verified on **2026-11-16**. Projects that fall below the threshold are removed until they qualify again.

## **Table of Contents**

1. [Desktop & GUI Orchestrators](#desktop--gui-orchestrators)
2. [Terminal & TUI Orchestrators](#terminal--tui-orchestrators)
3. [Kanban & Workflow Orchestrators](#kanban--workflow-orchestrators)
4. [Cloud Coding Agents & Remote Sessions](#cloud-coding-agents--remote-sessions)
5. [ADE Performance Benchmarks](#ade-performance-benchmarks)
6. [Companion Tools](#companion-tools)
   - [Agent Launchers & Providers](#agent-launchers--providers)
   - [Review & Diff](#review--diff)
   - [Context, Memory & Code Intelligence](#context-memory--code-intelligence)
   - [Coding Agents](#coding-agents)
7. [Related Awesome Lists](#related-awesome-lists)
8. [Contributions](#contributions)
9. [Author](#author)
10. [Support](#support)

## **1. Desktop & GUI Orchestrators**

Visual environments for coordinating coding agents. These range from parallel-session workspaces to full ADEs with worktree isolation, task management, review, remote control, and multi-agent coordination.

### Quick Comparison

> Pricing is the **orchestrator price**, not the cost of Claude, Codex, Gemini, model APIs, cloud VMs, or other agent/provider subscriptions. **BYO** means the orchestrator uses credentials/subscriptions you provide. Pricing changes frequently; verify the linked project before purchasing.

| Orchestrator | License | Plan | Published price | Agent cost | Interface | Isolation | Remote |
| --- | --- | --- | --- | --- | --- | --- | :---: |
| [Omnigent](https://github.com/omnigent-ai/omnigent) | Apache-2.0 | Free / self-hosted | $0 | BYO | Desktop / Web / CLI | Sandboxes | ✅ |
| [Alethe](https://github.com/Kc1t/alethe-agents) | AGPL-3.0-or-later | Free / local | $0 | BYO | Desktop (macOS / Windows / Linux) | Persistent PTYs | — |
| [CodeNomad](https://github.com/NeuralNomadsAI/CodeNomad) | MIT | Free / self-hosted | $0 | BYO | Desktop / Web | Worktrees | ✅ |
| [HumanLayer](https://github.com/humanlayer/humanlayer) | Apache-2.0 | Starter + Pro | Free (up to 3 users / 200 sessions); Pro $100/user/mo | BYO | Desktop / Web / Daemon | Worktrees / remote hosts | ✅ |
| [nodeterm](https://github.com/eneskirca/nodeterm) | BUSL-1.1 source-available | Free download | Check vendor | BYO | Desktop / Web / iOS companion | tmux sessions | ✅ |
| [OpenMeld](https://github.com/amplifthq/openmeld) | MIT core; third-party terms | Free + hosted services | Check hosted usage | BYO / hosted | Desktop / Web / CLI | Shared agent workspaces | ✅ |
| [Delta](https://delta.dev/) | Proprietary | Free + Pro | Free; Pro $10/mo | BYO / hosted | Desktop / Web / Mobile | Delta worktrees | Cloud beta |
| [Supacode](https://github.com/supabitapp/supacode) | FSL-1.1-ALv2 | Trial + lifetime | 5 worktrees free; Basic $99 once | BYO | Desktop (macOS) | Worktrees | — |
| [Golutra](https://github.com/golutra/golutra) | BSL-1.1 | Check vendor | Check vendor | BYO | Desktop | Agent workspaces | — |
| [stagewise](https://github.com/stagewise-io/stagewise) | AGPL-3.0 | Free + Individual | Free; Individual $20/mo | BYO / hosted | IDE | Agent workflows | — |
| [Codeg](https://github.com/spacering-net/codeg) | Apache-2.0 | Self-hosted | $0 self-hosted | BYO | Desktop / Web / Mobile | Agent sessions | ✅ |
| [Ekko Studio](https://github.com/EKKOLearnAI/ekko-studio) | BSL-1.1 | Non-commercial free | Commercial use restricted | BYO | Desktop / Web | Agent sessions | Web |
| [cc-haha](https://github.com/NanmiCoder/cc-haha) | Community Source | Check license | Check vendor | BYO | Desktop / Web | Worktrees | Web |
| [iPolloWork](https://github.com/Devin-AXIS/iPolloWork) | Source-available | Personal use | Commercial use restricted | BYO | Desktop | Multi-agent projects | — |
| [bb](https://github.com/get-bb/bb) | MIT | Free / self-hosted | $0 | BYO | Desktop / Web / CLI / API | Worktrees | Web |
| [Orca](https://github.com/stablyai/orca) | MIT | Free / self-hosted | $0 | BYO | Desktop / Mobile / CLI | Worktrees / SSH | ✅ |
| [Paradev (formerly Superset)](https://github.com/ParadevAI/Paradev) | MIT | Free + Pro + Team | Free; Pro $20/seat/mo ($16 yearly); Team $60/seat/mo | BYO | Desktop / Mobile / CLI / SDK | Worktrees | Pro |
| [Emdash](https://github.com/generalaction/emdash) | Apache-2.0 | Free / self-hosted | $0 | BYO | Desktop | Isolated workspaces | — |
| [OpenChamber](https://github.com/openchamber/openchamber) | MIT | Free / self-hosted | $0 | BYO | Desktop / Web / Editor / Mobile | Worktrees | ✅ |
| [Nimbalyst](https://github.com/nimbalyst/nimbalyst) | MIT | Free + Teams (beta) | Free individual; Teams $20/seat/mo after beta | BYO | Desktop | Worktrees | Mobile companion |
| [Parallel Code](https://github.com/johannesjo/parallel-code) | MIT | Free | $0 | BYO | Desktop | Worktrees | — |
| [Synara](https://github.com/Emanuele-web04/synara) | MIT | Free / local | $0 | BYO | Desktop | Worktrees | — |
| [Paseo](https://github.com/getpaseo/paseo) | Apache-2.0 | Free / self-hosted | $0 | BYO | Desktop / Web / CLI | Agent workspaces | ✅ |
| [Conductor](https://www.conductor.build/) | Proprietary | Development resuming | Check current plans | BYO locally | Desktop / Cloud | Worktrees / cloud sandboxes | Cloud status unclear |
| [Tesseract](https://tesseract.dev/) | Proprietary | Free + paid plans | Free; Plus $20/mo for more AI allowance | BYO / hosted | Desktop (macOS / Windows / Linux) / Web / iOS | Worktrees | ✅ |

\* Published pricing can change. Entries with paid plans should be checked against the vendor's current pricing page.

### Pricing Labels

- **Free** — no orchestrator subscription fee.
- **Free / self-hosted** — the software itself can be run without a paid orchestrator plan; infrastructure may still cost money.
- **Free + Pro** — usable free tier plus optional paid functionality.
- **Paid** — requires a paid orchestrator plan for normal use.
- **BYO** — bring your own coding-agent subscription, API key, or model provider; those costs are separate.
- **Custom / Enterprise** — vendor does not publish a fixed public price.

For projects without a commercial service, the list uses **$0 + BYO** rather than calling the complete AI workflow free. Running five free orchestrator sessions against five paid model subscriptions can still be expensive.

The table emphasizes orchestration mechanics rather than declaring a single tool the reference implementation. Only GitHub projects meeting the 1,000-star threshold are included.

- [omnigent-ai/omnigent](https://github.com/omnigent-ai/omnigent) - Open-source desktop and web meta-harness for supervising Claude Code, Codex, Cursor, OpenCode, Pi, and custom agents, with collaborative sessions and sandboxed execution.
- [Kc1t/alethe-agents](https://github.com/Kc1t/alethe-agents) - AGPL-3.0-or-later local-first desktop workspace for supervising persistent Claude Code, Codex, Copilot, and other coding-agent PTY sessions.
- [NeuralNomadsAI/CodeNomad](https://github.com/NeuralNomadsAI/CodeNomad) - MIT-licensed desktop/browser cockpit for OpenCode with parallel project sessions, Git worktrees, and remote control.
- [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) - Apache-2.0 collaborative coding-agent workspace for coordinating tasks, sessions, plans, reviews, and remote agent daemons.
- [eneskirca/nodeterm](https://github.com/eneskirca/nodeterm) - BUSL-1.1 source-available spatial desktop workspace for running parallel coding-agent terminals with tmux persistence, agent status, and a task board.
- [alookai/alook](https://github.com/alookai/alook) - Apache-2.0 workspace where people and locally running coding agents coordinate in shared rooms and channels.
- [amplifthq/openmeld](https://github.com/amplifthq/openmeld) - MIT-licensed core for a human-and-agent collaboration workspace spanning desktop, web, and CLI; third-party components retain their own licenses.
- [Delta](https://delta.dev/) - Proprietary Zed-team desktop/web workspace with synchronized agent threads, isolated Delta worktrees, in-context review, and multiplayer collaboration.
- [supabitapp/supacode](https://github.com/supabitapp/supacode) - FSL-1.1 source-available macOS command center for running coding agents in parallel Git worktrees.
- [golutra/golutra](https://github.com/golutra/golutra) - BSL-1.1 source-available desktop platform for coordinating Claude Code, Codex, and other agents in shared workflows.
- [stagewise-io/stagewise](https://github.com/stagewise-io/stagewise) - AGPL-3.0 agentic IDE with integrated coding agents, project previews, and orchestrated workflows.
- [spacering-net/codeg](https://github.com/spacering-net/codeg) - Apache-2.0 desktop/self-hosted workspace aggregating Claude Code, Codex, OpenCode, Pi, and other agent sessions.
- [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) - BSL-1.1 local-first desktop/web workspace for multi-agent chat, coding, and visual workflows.
- [NanmiCoder/cc-haha](https://github.com/NanmiCoder/cc-haha) - Community Source desktop coding-agent workspace with worktrees, diff review, Agent Teams, and workflow coordination.
- [Devin-AXIS/iPolloWork](https://github.com/Devin-AXIS/iPolloWork) - Source-available local-first desktop workbench for multi-engine agent teams, projects, and tasks.
- [get-bb/bb](https://github.com/get-bb/bb) - Open-source agentic IDE with desktop, web, CLI, and HTTP API surfaces. Runs agent work in steerable threads and supports managed Git worktrees.
- [stablyai/orca](https://github.com/stablyai/orca) - Open-source Agent Development Environment for running fleets of coding agents in parallel using your own subscriptions, with desktop, mobile, and remote runtime support.
- [generalaction/emdash](https://github.com/generalaction/emdash) - Open-source agentic development environment for running multiple coding agents in parallel with any model provider.
- [ParadevAI/Paradev](https://github.com/ParadevAI/Paradev) - Formerly Superset (same upstream repository ID); MIT-licensed IDE for running coding agents in parallel Git worktrees with diff review, automations, and remote hosts.
- [pingdotgg/t3code](https://github.com/pingdotgg/t3code) - Open-source control surface for running coding-agent sessions across web, desktop, and mobile.
- [nimbalyst/nimbalyst](https://github.com/nimbalyst/nimbalyst) - Visual workspace for Claude Code, Codex, and OpenCode with parallel worktrees, task tracking, visual editing, and mobile companions.
- [coollabsio/jean](https://github.com/coollabsio/jean) - Development environment for AI agents across projects and Git worktrees.
- [johannesjo/parallel-code](https://github.com/johannesjo/parallel-code) - Desktop app for running Claude Code, Codex, and Gemini CLI side by side in isolated Git worktrees.
- [Emanuele-web04/synara](https://github.com/Emanuele-web04/synara) - MIT-licensed local-first desktop workspace for parallel coding-agent sessions, Git worktrees, integrated terminals, previews, and change review.
- [getpaseo/paseo](https://github.com/getpaseo/paseo) - Self-hosted multi-agent environment controllable from desktop, mobile, web, and CLI.
- [Conductor](https://www.conductor.build/) - Proprietary desktop orchestrator for parallel coding agents. After initially announcing a wind-down on November 4, 2026, founder Charlie Holtz announced on November 12 that development would continue at Meta, with regular updates resuming the following week. The earlier Conductor Cloud shutdown deadlines have not yet been explicitly clarified.
- [Tesseract](https://tesseract.dev/) - Proprietary free desktop app (macOS, Windows, Linux) that runs 13 coding-agent frameworks, including Claude Code, Codex, Gemini CLI, and OpenCode, one per conversation, with Git worktrees, a code editor, a terminal, and agents on your own servers via the tesseract-agent CLI.

- [AndyMik90/Aperant](https://github.com/AndyMik90/Aperant) - Parallel agent workspace supporting up to 12 agent terminals, self-validating QA, and conflict-aware merging.
- [hardbeat920/monocode](https://github.com/hardbeat920/monocode) - Cross-platform Tauri desktop UI for running many coding-agent CLIs in parallel tabs using existing subscriptions.
- [openchamber/openchamber](https://github.com/openchamber/openchamber) - Open-source workspace for parallel coding-agent runs across desktop, browser, editor, and mobile with per-run worktrees and review.
- [egoist/waku](https://github.com/egoist/waku) - Native macOS desktop workspace for local coding-agent projects, sessions, and transcripts.
- [coder/xum](https://github.com/coder/xum) - Desktop application for isolated parallel agentic development.
- [zeronsh/zeron](https://github.com/zeronsh/zeron) - Cross-device coding-agent control plane with an always-on daemon and synchronized sessions across machines.

- [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) - Apache-2.0 orchestration platform for planning, running, supervising, reviewing, and merging teams of coding agents across desktop, web, mobile, and cloud.
- [HarnessMD/munder-difflin](https://github.com/HarnessMD/munder-difflin) - Local multi-agent harness for coordinating an office of agents using existing Claude Code and Codex subscriptions.
- [automazeio/ccpm](https://github.com/automazeio/ccpm) - GitHub Issues and Git-worktree based project-management system for parallel agent execution.

## **2. Terminal & TUI Orchestrators**

For developers who prefer a terminal-native workflow.

- [Ataraxy-Labs/opensessions](https://github.com/Ataraxy-Labs/opensessions) - tmux sidebar for switching and supervising Amp, Claude Code, Codex, and OpenCode sessions; README claims MIT but no repository LICENSE file was found.
- [codeaholicguy/ai-devkit](https://github.com/codeaholicguy/ai-devkit) - Apache-2.0 local control plane with a TUI for supervising coding agents, cross-agent messaging, and shared project configuration.
- [first-fluke/oh-my-agent](https://github.com/first-fluke/oh-my-agent) - MIT-licensed multi-agent engineering workflows and specialist teams for Claude Code, Codex, Cursor, and other coding agents.
- [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) - MIT-licensed teams-first multi-agent orchestration layer for Claude Code.
- [Yeachan-Heo/oh-my-codex](https://github.com/Yeachan-Heo/oh-my-codex) - MIT-licensed Codex extension with coordinated agent teams, hooks, and session HUDs.
- [mvschwarz/openrig](https://github.com/mvschwarz/openrig) - Apache-2.0 persistent teams of Claude Code, Codex, and Pi agents with roles, shared context, and task ownership.
- [stellarlinkco/myclaude](https://github.com/stellarlinkco/myclaude) - AGPL-3.0 multi-agent workflow for Claude Code, Codex, Gemini, and OpenCode.
- [fynnfluegge/agtx](https://github.com/fynnfluegge/agtx) - Apache-2.0 terminal agent-development workspace for coordinating coding-agent tasks.
- [yohey-w/multi-agent-shogun](https://github.com/yohey-w/multi-agent-shogun) - MIT-licensed hierarchical Claude Code agent orchestration using tmux.
- [asheshgoplani/agent-deck](https://github.com/asheshgoplani/agent-deck) - MIT-licensed TUI session manager for Claude Code, Codex, Gemini, and OpenCode.
- [ChesterRa/cccc](https://github.com/ChesterRa/cccc) - Apache-2.0 local-first coordination and messaging for persistent coding-agent teams, with web/mobile access.
- [SeemSeam/claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) - AGPL-3.0 multi-agent TUI bridging Claude, Codex, Gemini, and other coding CLIs.
- [tintinweb/pi-subagents](https://github.com/tintinweb/pi-subagents) - MIT-licensed Pi extension for parallel subagents, pipelines, and deterministic orchestration.

- [just-every/code](https://github.com/just-every/code) - Apache-2.0 terminal coding agent with multi-agent `/plan`, `/code`, and `/solve` orchestration, automated execution, and parallel worktree-based reviews.
- [Danau5tin/multi-agent-coding-system](https://github.com/Danau5tin/multi-agent-coding-system) - Apache-2.0 coding-agent orchestrator that delegates exploration, implementation, and verification to specialized agents and shares their findings across tasks.
- [herdrdev/herdr](https://github.com/herdrdev/herdr) - Agent-aware terminal runtime with persistent panes, agent status, remote machines, CLI/socket APIs, and agent-to-agent orchestration.
- [smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad) - TUI for managing multiple Claude Code, Codex, OpenCode, Amp, Gemini, and other agent sessions with tmux and Git worktrees.
- [dmux](https://github.com/standardagents/dmux) - Developer-agent multiplexer pairing coding agents with Git worktrees and tmux.
- [Worktrunk](https://github.com/max-sixty/worktrunk) - Dual MIT/Apache-2.0 CLI for fast Git worktree management beneath parallel coding-agent setups.

- [agent-of-empires/agent-of-empires](https://github.com/agent-of-empires/agent-of-empires) - TUI plus web view for supervising the same coding-agent sessions locally or from a phone.
- [manaflow-ai/cmux](https://github.com/manaflow-ai/cmux) - Ghostty-based macOS terminal for concurrent coding-agent sessions; app GPL-3.0-or-later, with separately licensed BSL-1.1 server components.

- [awslabs/cli-agent-orchestrator](https://github.com/awslabs/cli-agent-orchestrator) - Apache-2.0 multi-agent orchestrator for coding CLIs such as Claude Code, Kiro, and Codex using isolated terminal sessions.

## **3. Kanban & Workflow Orchestrators**

Tools that organize agent work around tasks, boards, or structured execution rather than only terminals.

- [Mastra Factory](https://github.com/mastra-ai/mastra/tree/main/mastracode/factory) - Open-source, customizable software factory built in the canonical [mastra-ai/mastra](https://github.com/mastra-ai/mastra) monorepo. Coordinates issue intake (GitHub, GitLab, Linear, Jira and incident tools), triage, planning, cloud-sandbox coding, review and pull-request delivery through configurable stages and human approval gates; supports parallel persistent workspaces, live app previews, Slack collaboration, shared memory, and OpenAI-compatible model providers. [Docs](https://factory.mastra.ai/) · [November 2026 update](https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory) · [Platform plans](https://mastra.ai/factory) (Free $0, Starter $25/mo, Team $250/mo, Enterprise custom; model and compute costs may be additional). Factory is pre-1.0; the standalone template repository is not the canonical implementation.
- [Tencent/LoopForge](https://github.com/Tencent/LoopForge) - MIT-licensed self-hosted coding-agent delivery workspace with Docker sandboxes, agent roles, repeatable SOP workflows, and human approval gates across Claude Code, Codex, OpenCode, and other CLIs.
- [block/buzz](https://github.com/block/buzz) - Apache-2.0 self-hostable workspace where human and coding-agent teammates coordinate repository changes, reviews, signed workflow events, and agent delegation.
- [HKUDS/DeepCode](https://github.com/HKUDS/DeepCode) - MIT-licensed multi-agent coding framework for coordinating specialized agents through software-development and code-generation workflows.
- [gastownhall/gastown](https://github.com/gastownhall/gastown) - MIT-licensed multi-agent coding workspace manager for coordinating concurrent work.
- [gastownhall/gascity](https://github.com/gastownhall/gascity) - MIT-licensed SDK for building structured multi-agent coding workflows.
- [ApodexAI/FrontierAgent](https://github.com/ApodexAI/FrontierAgent) - Apache-2.0 terminal agent framework with Agent Team mode.
- [GreenSheep01201/claw-empire](https://github.com/GreenSheep01201/claw-empire) - Apache-2.0 local-first multi-agent office and task orchestration UI.
- [kdlbs/kandev](https://github.com/kdlbs/kandev) - AGPL-3.0 self-hosted Kanban development environment with parallel agent tasks, review gates, and integrated diff review.
- [mattpocock/sandcastle](https://github.com/mattpocock/sandcastle) - MIT-licensed TypeScript library for orchestrating coding agents in isolated sandboxes and merging their branches.

- [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) - Apache-2.0 Kanban planning, isolated agent workspaces, diff review, previews, and PRs. Upstream is sunsetting; retained as a historical reference.
- [automaker](https://github.com/AutoMaker-Org/automaker) - MIT-licensed feature-oriented Kanban/worktree agent workflow; upstream states it is no longer actively maintained.

## **4. Cloud Coding Agents & Remote Sessions**

Cloud coding agents execute tasks on **remote hosted development environments**, so sessions can continue after your laptop is closed. This section tracks first-party hosted agent services separately from desktop/terminal **orchestrators**. A cloud agent is not automatically a multi-agent orchestrator; the distinction matters when comparing products. Proprietary services are eligible here without a GitHub star requirement. GitHub-hosted open-source projects still follow the 1,000-star canonical-upstream rule.

| Cloud agent | Remote execution | Start / manage from | Workflow and handoff | Notes |
| --- | --- | --- | --- | --- |
| [Amp Orbs](https://ampcode.com/docs/orbs/getting-started) | Per-thread cloud machine | Web, desktop, mobile, CLI | Persistent sessions, live previews, agent-to-agent delegation | Amp-managed environments; cloud tasks continue while offline |
| [Cursor Cloud Agents](https://cursor.com/docs/cloud-agent) | Isolated cloud VMs | Web, desktop, iOS, Slack, GitHub, Linear, API | Parallel agents, tests, artifacts, branches and PRs | Formerly Background Agents; supports multi-repo tasks |
| [Devin](https://devin.ai/) | Hosted agent development environment | Web and integrations | Delegated coding tasks, review and PR handoff | Proprietary; verify current plan and integrations before purchasing |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web) | Hosted Claude Code sessions | Web | Async coding tasks and GitHub PR workflow | Distinct from running Claude Code locally |
| [OpenAI Codex cloud](https://developers.openai.com/codex/cloud) | Cloud task environments | Web and Codex clients | Async tasks, code changes, review and PR handoff | Distinct from local Codex CLI |
| [GitHub Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) | GitHub-hosted development environment | GitHub, IDE, issues and integrations | Research, plan, implement, test, review, PR | Available on paid Copilot plans; subject to repository policies |

### Cloud Agent Evaluation Checklist

When researching additional services, record: **execution environment** (hosted VM/container vs local), **session persistence**, **parallel sessions**, **agent-to-agent delegation**, **GitHub/GitLab support**, **environment setup and secrets**, **test/preview capabilities**, **PR handoff**, **mobile/API access**, **team collaboration**, and **pricing or usage limits**. Distinguish true remote execution from a remote UI controlling an agent running on the user's machine. Prefer official product documentation and pricing pages; avoid inferring orchestration capabilities from a product name.

## **5. ADE Performance Benchmarks**

An independent comparison by [ADEMark](https://ademark.dev/) tested 15 agent development environments on a **Mac mini M4 (16 GB)** using **Claude Opus 5.5, high effort** (first results, **12 November 2026**). The benchmark measures launch/responsiveness, memory and CPU usage, and token consumption. **Lower is better for each metric**; it is not a composite quality ranking or a measure of coding correctness.

| ADE | Cold start (s) | New thread (ms) | At-rest RAM (MB) | Idle CPU (%) | Real-prompt tokens |
| --- | ---: | ---: | ---: | ---: | ---: |
| super.engineering | 1.76 | 256 | 134 | 0.18 | 82.3K |
| Zeron | 1.92 | 309 | 951 | 1.7 | 123.9K |
| Paseo | 4.22 | 244 | 1,262 | 0.83 | 73.2K |
| Diri | 2.26 | 663 | — | 0.55 | 175.8K |
| T3 Code | 2.74 | 202 | 1,356 | 2.7 | 136.0K |
| Emdash | 4.25 | 183 | 2,334 | 2.3 | 165.3K |
| MonoCode | 1.80 | 191 | 419 | 9.0 | 122.4K |
| Synara | 7.13 | 256 | 1,348 | 2.2 | 122.2K |
| bb | 2.25 | 244 | 1,527 | 2.2 | 81.8K |
| Orca | — | — | 1,486 | 2.6 | 208.2K |
| Traycer | 11.4 | 336 | 1,874 | 15.8 | 357.3K |

**Partially measured:** Claude Desktop, Capy, Cloudroom, and Superset (DNF). The image reports 15 ADEs and 12 tests; not all tests completed for all tools. Values above are transcribed from the published chart, not independently reproduced. Missing data is not zero. The benchmark's tool labels are not sufficient to establish canonical upstream repositories or eligibility under this list's 1,000-star rule.

## **6. Companion Tools**

These are not necessarily Conductor replacements. They make a parallel-agent setup substantially better and are included because they complement the orchestrators above.


### Agent Launchers & Providers

- [dagger/container-use](https://github.com/dagger/container-use) - Apache-2.0 isolated development environments for running multiple coding agents safely and independently.
- [nkzw-tech/codiff](https://github.com/nkzw-tech/codiff) - Agent-aware code review/diff tool used in `my-ai-tools`, with configurable agent backends and review-comment workflows.
- [ctxrs/ctx](https://github.com/ctxrs/ctx) - Open-source local index and search layer for past coding-agent sessions, with SQLite-backed history and MCP access.
- [kaitranntt/ccs](https://github.com/kaitranntt/ccs) - MIT-licensed Claude Code Switch profile manager with multi-account support, OAuth providers, API profiles, a visual dashboard, and concurrent provider workflows.
- [vercel-labs/fx](https://github.com/vercel-labs/fx) - Tiny, open, embeddable native coding agent with ACP, MCP, skills, and subagents.

### Review & Diff

- [CodeRabbit Review](https://www.coderabbit.ai/) - Commercial AI PR review with coding-agent feedback loops and pre-merge checks; companion verification tooling, not a standalone multi-agent orchestrator.
- [CodeRabbit Verify](https://www.coderabbit.ai/blog/introducing-coderabbit-verify) - Public-beta application-level QA: prepares sandbox environments, tests PR changes and reusable user journeys, retains recordings and logs, and hands reproducible failures back to coding agents. Beta terms and pricing may change.

- [modem-dev/hunk](https://github.com/modem-dev/hunk) - Review-first terminal diff viewer designed for agent-authored changes, including live sessions and inline agent annotations.
- [dandavison/delta](https://github.com/dandavison/delta) - Syntax-highlighting pager for Git, diff, grep, and blame output; useful for agent-heavy terminal workflows.
- [Wilfred/difftastic](https://github.com/Wilfred/difftastic) - Structural diff tool that compares syntax rather than only lines.

### Context, Memory & Code Intelligence

- [tobi/qmd](https://github.com/tobi/qmd) - Local-first Markdown search and retrieval that can serve project knowledge to agents.
- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - Reference MCP servers and examples for extending agent tool access.
- [upstash/context7](https://github.com/upstash/context7) - Up-to-date library documentation/context for coding agents through MCP.

### Coding Agents

Orchestrators need agents to run. Common open-source or CLI-based companions include:

- [anthropics/claude-code](https://github.com/anthropics/claude-code) - Claude Code.
- [openai/codex](https://github.com/openai/codex) - OpenAI Codex CLI.
- [anomalyco/opencode](https://github.com/anomalyco/opencode) - Open-source coding agent.
- [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) - Gemini CLI.
- [Aider-AI/aider](https://github.com/Aider-AI/aider) - AI pair-programming CLI.
- [aaif-goose/goose](https://github.com/aaif-goose/goose) - Extensible open-source AI agent from Block.
- [earendil-works/pi](https://github.com/earendil-works/pi) - Pi coding-agent ecosystem.

## **Software Factory Reliability & Evaluation**

Beyond launching parallel agents, production-grade software factories need an independent **verification and delivery loop**. Lessons from [Harjot Gill's discussion with The Pragmatic Engineer (18 Nov 2026)](https://newsletter.pragmaticengineer.com/p/software-factories-and-code-reviews) and [CodeRabbit's agentic-development case study](https://openai.com/index/coderabbit-codex-daybreak/):

1. **Plan and release review:** Review task intent, architecture, acceptance criteria, and release outcomes, not just generated diffs. Keep human approval for high-risk changes.
2. **Layered verification:** Require deterministic unit/integration tests, realistic API emulation, browser/user-journey testing, and—in concurrency-critical systems—simulation or formal methods (e.g., TLA+). Record evidence per revision.
3. **Agent repair loop:** Feed failing tests, traces, screenshots, and reviewer findings back to coding agents; re-run verification before merging.
4. **CI capacity and economics:** Measure queue time, flaky-test rate, sandbox capacity, and cost per *accepted and deployed* change rather than raw PR counts.
5. **Progressive delivery:** Use feature flags, staged rollouts, telemetry, rollback controls, and explicit promotion gates. Do not grant unrestricted production access to autonomous agents.
6. **Risk-based permissions:** Define which changes can auto-merge or deploy and when human review becomes mandatory; log actions and revoke privileges after incidents.
7. **Long-running cloud sessions:** Assess checkpoint/recovery, unattended execution, remote observability, secrets isolation, and human takeover when agents stall.

These are **evaluation criteria**, not claims that every listed orchestrator implements them. High PR volume and high AI spend are anecdotes, not quality benchmarks; compare measurable delivery outcomes and failure rates.

## **7. Related Awesome Lists**

- [andyrewlee/awesome-agent-orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators) - Broad directory covering terminal, desktop/web, swarm, autonomous, and infrastructure orchestrators.
- [Ghosts/awesome-multi-agent-ides](https://github.com/Ghosts/awesome-multi-agent-ides) - IDEs and workspaces for running several coding agents at once.

## **8. Contributions**

Contributions are welcome. The primary list is for tools that **coordinate multiple coding agents, sessions, tasks, or execution environments**. Companion tools may supervise, isolate, review, route, provide context, or otherwise materially support those orchestrated workflows.

Before submitting a project:

1. Prefer an open-source repository or clearly identify source-available/proprietary software.
2. Link to the canonical upstream repository.
3. Use one short factual sentence; avoid marketing copy.
4. Put the project in the narrowest relevant section.
5. Do not add generic chatbots or model APIs unless they provide a concrete companion capability for agent orchestration.

See [CONTRIBUTING.md](CONTRIBUTING.md).

The [deterministic audit pipeline](docs/audit.md) checks upstream repository metadata and external links weekly. Review the dated GitHub Actions reports before changing eligibility, prices, descriptions, or the verification date.

## **9. Author**

**Dung Huynh**

- Website: [productsway.com](https://productsway.com/)
- YouTube: [IT Man Channel](https://www.youtube.com/@it-man)
- X: [@jellydn](https://twitter.com/jellydn)
- GitHub: [@jellydn](https://github.com/jellydn)

## **10. Support**

Give this project a ⭐️ if it helps you discover a better way to run coding agents.

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi&logoColor=white)](https://ko-fi.com/dunghd)
[![PayPal](https://img.shields.io/badge/PayPal-Support-00457C?logo=paypal&logoColor=white)](https://paypal.me/dunghd)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-Support-FFDD00?logo=buymeacoffee&logoColor=000000)](https://www.buymeacoffee.com/dunghd)

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/en/reference/emoji-key/)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/jellydn"><img src="https://avatars.githubusercontent.com/u/870029?v=4&size=100" width="100px" height="100px" alt="Dung Duc Huynh (Kaka)"/><br /><sub><b>Dung Duc Huynh (Kaka)</b></sub></a><br /><a href="https://github.com/jellydn/awesome-ai-agent-orchestrators/commits?author=jellydn" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/LindsayLiu777"><img src="https://avatars.githubusercontent.com/u/189509646?v=4&size=100" width="100px" height="100px" alt="LindsayLiu777"/><br /><sub><b>LindsayLiu777</b></sub></a><br /><a href="https://github.com/jellydn/awesome-ai-agent-orchestrators/commits?author=LindsayLiu777" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://cadensumner.com"><img src="https://avatars.githubusercontent.com/u/2401816?v=4&size=100" width="100px" height="100px" alt="Caden Sumner"/><br /><sub><b>Caden Sumner</b></sub></a><br /><a href="https://github.com/jellydn/awesome-ai-agent-orchestrators/commits?author=Ghosts" title="Documentation">📖</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!