<div align="center">

<img src="docs/images/hero.svg" width="100%" alt="AIO for Claude Code. One command. 34,707 skills. Only the right ones.">

<br>

[![check](https://github.com/rayrxn/aio/actions/workflows/check.yml/badge.svg)](https://github.com/rayrxn/aio/actions/workflows/check.yml)
![34,707 skills](https://img.shields.io/badge/skills-34%2C707-6ea0ff)
![1,958 repositories](https://img.shields.io/badge/repositories-1%2C958-6ea0ff)
[![MIT license](https://img.shields.io/badge/license-MIT-3fa66b)](LICENSE)

**English** · [Bahasa Indonesia](README.id.md)

[Install](#install) · [Why AIO](#why-aio) · [What you can make](#what-you-can-make) · [Numbers](#the-numbers) · [Saver mode](#saver-mode) · [Library](#the-library) · [Safety](#is-it-safe) · [Questions](#questions)

</div>

Claude gets much better at a job when it has the right skill: a guide, written by someone who knows that job, that it follows while it works. Thousands of them are free on GitHub. The hard part is finding the right one.

**AIO does that for you.** Type what you want in plain words. Claude searches 34,707 skills, loads the few that fit, does the task, then opens or runs the result to check it.

```
/aio pitch deck for my startup
```

<table>
<tr>
<td align="center" width="25%"><h3>34,707</h3>skills, ready to use<br><sub>44 categories, 1,958 repositories</sub></td>
<td align="center" width="25%"><h3>2,100×</h3>lighter than loading every name<br><sub>781 tokens, not 1.64 million</sub></td>
<td align="center" width="25%"><h3>31 ms</h3>to search the whole library<br><sub>on your own computer</sub></td>
<td align="center" width="25%"><h3>0.4 s</h3>to fetch three skills<br><sub>straight from their authors</sub></td>
</tr>
</table>

<div align="center"><sub>Real measurements that you can <a href="docs/benchmarks.md">repeat yourself</a>.</sub></div>

## Why AIO

| | Finding skills by hand | With AIO |
|---|---|---|
| **Find** | Browse GitHub, open repositories, compare | One sentence, 31 ms |
| **Choose** | Read each one and guess | Claude picks the ones that fit your task |
| **Install** | Copy files for every skill | Nothing to install. Keep a favorite with one press |
| **Context** | Every installed skill takes space in every message | 781 tokens, however big the library gets |
| **Combine** | Load them one at a time | Up to 10 together in one go |
| **Check** | Up to you | Claude opens, runs or renders the result |
| **Limits** | You find out when you run out | Shown live, with three saver levels |

**Made for** people who build with Claude Code: developers, designers, founders, marketers, students, game makers, and anyone who would rather describe the result than hunt for tools.

## Install

```bash
claude plugin marketplace add rayrxn/aio
claude plugin install skill-pilot@aio
```

Open a new session and type `/aio menu`. You need a recent version of Claude Code.

<details>
<summary>Install from inside Claude Code, or update</summary>

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

To update from an earlier version:

```bash
claude plugin marketplace update aio
claude plugin update skill-pilot@aio
```

</details>

<img src="docs/images/overview.png" width="100%" alt="The AIO panel: saver mode on the left, the skill library with two skills picked on the right">

<div align="center"><sub>The side panel, drawn with sample data.</sub></div>

## What you can make

Each of these has skills waiting in the library. Copy one and change the words:

| You want | Type | One of the skills inside |
|---|---|---|
| Slides | `/aio pitch deck for my startup` | [`pitch-deck`](https://github.com/anthropics/financial-services) |
| A website that sells | `/aio review my landing page and fix it` | [`landing-page-conversion-audit`](https://github.com/github/awesome-copilot) |
| A consistent brand | `/aio brand guide for my coffee shop` | [`brand-guidelines`](https://github.com/anthropics/skills) |
| Payments | `/aio add Stripe checkout to my store` | [`stripe-best-practices`](https://github.com/stripe/ai) |
| A contract checked | `/aio review this contract and list the risks` | [`review-contract`](https://github.com/anthropics/knowledge-work-plugins) |
| Safer code | `/aio security review of this project` | [`security-review`](https://github.com/getsentry/skills) |
| Answers from data | `/aio analyze sales.csv and chart the trend` | [`data-analysis`](https://github.com/bytedance/deer-flow) |
| A podcast | `/aio podcast episode from this article` | [`podcast-generation`](https://github.com/bytedance/deer-flow) |
| Video | `/aio YouTube script about home coffee` | [`youtube-script-writer`](https://github.com/aiskillstore/marketplace) |
| A new job | `/aio improve my resume for a designer role` | [`resume-bullet-writer`](https://github.com/davila7/claude-code-templates) |
| A Roblox game | `/aio save player progress in my Roblox game` | [`roblox-datastores`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) |
| An iPhone app | `/aio add swipe gestures to my SwiftUI app` | [`swiftui-gestures`](https://github.com/dpearson2699/swift-ios-skills) |

## What happens when you type /aio

You do not pick skills. This runs by itself:

| Step | What Claude does | Time | Tokens |
|---|---|---|---|
| 1 | Reads the AIO instructions | | about 1,100 |
| 2 | Searches 34,707 skills on your computer | 31 ms | about 520 for 8 results |
| 3 | Fetches the ones that fit, checked for unsafe patterns | 0.4 s for three | about 2,000 each |
| 4 | Does the task | depends on the task | depends on the task |
| 5 | Opens, runs or renders the result to check it | depends on the task | depends on the task |

A task with three skills starts with about 8,500 tokens of guidance. The other 34,704 skills cost nothing, because they stay on GitHub until someone needs them.

Searching and fetching together take under half a second. The rest of the time goes into your task.

## The numbers

**The whole library for the price of a short note.**

<img src="docs/images/context.svg" width="100%" alt="Tokens carried in every message: 1,640,000 for the name and description of every skill, 781 for AIO">

Every installed skill puts its name and description in Claude's context, used or not: about 47 tokens each. All 34,707 would take 1.64 million tokens before you typed a word. AIO adds 781, and that number stays the same as the library grows.

More room in the context means longer conversations, more of your own files in view, and less of your limit spent on skills that you are not using.

## Saver mode

**Strict used 81% fewer tokens on the same task.** Measured, not estimated: real Claude Code sessions on a computer with 34 connectors (MCP servers) and long skill and agent lists.

<img src="docs/images/saver.svg" width="100%" alt="Tokens for the same four-step task: off 322,600, Low 322,000, Balance 173,500, Strict 61,200">

| Level | Start of a session | Whole test task | Tokens saved on the task | Best for |
|---|---|---|---|---|
| Off | 74,300 | 322,600 | | Learning, long explanations |
| **Low** | 74,300 | 322,000 | about 0% | Shorter answers, nothing else changes |
| **Balance** | 38,600 | 173,500 | **46%** | Building, most of the time |
| **Strict** | **13,000** | **61,200** | **81%** | Making your limit last |

With Claude Opus, a session started at 73,400 tokens when off and 12,500 in Strict: **83% less**.

<details>
<summary><b>How this was measured</b></summary>

Every level got the same task: three commands, one after the other, then a short reply. Counted are all input tokens of every step, cached ones included, as Claude Code reports them. The start is the mean of two sessions for each level, the task is one full run for each level, both with Claude Haiku on 2027-01-01. Opus is one session start for each.

These are tokens, not a share of your plan's limit: Anthropic does not publish how the limit is counted. The saving is largest with many connectors, plugins and skills, and the share gets smaller as a conversation grows. The test task needed only short answers, so shorter answers are not part of these numbers.

</details>

Press **Turn off** whenever you like.

| Level | What changes | What it costs you |
|---|---|---|
| **Low** | No small talk. Second copies of a connector are hidden. | Hardly noticeable |
| **Balance** | Short answers, the smallest code that works. Large connectors unused for 14 days are hidden. Skill and agent descriptions and long command output are shortened. | Less explanation. A hidden connector must be turned on before use. |
| **Strict** | Very terse answers. Every connector unused for 7 days is hidden, with its instructions. Skills, agents and tools are listed by name or found by search, and load when needed. Instructions of connectors arrive with their first use. Long command output and the text other plugins add at the start are cut. | No explanations, alternatives or subagents unless you ask. A tool or skill can need one extra step the first time. The panel shows no time left. |

Claude is told never to shorten code, commands, error text, security warnings, input checks or tests. When long command output is cut, its start and end stay, with lines from the middle that mention a problem, as far as they fit.

Once a conversation passes 150,000 tokens, AIO suggests `/clear` for your next task.

It also keeps connectors (MCP servers) from piling up. The panel lists each hidden one with the context it frees, and one press brings it back.

### Turn off what you do not use

Every plugin and skill adds to what Claude reads. Open `/aio menu`, then **Skills**, then **On/Off**:

- Turn a single plugin or skill off and on
- **Turn all off** in one press. Token savers (Ponytail, Caveman, Headroom) and AIO stay on
- **Turn back on** brings back the plugins you turned off here

Nothing is deleted. Plugins change in Claude Code's own settings file, with a copy of it kept beside it. Changes count from the next session.

Switch at the start of a session. A change midway makes Claude read the whole conversation again once.

## The library

<img src="docs/images/categories.svg" width="100%" alt="Number of skills in each of the 44 categories">

Slides, design, code, finance, video, games, law, health: if people do it on a computer, there is probably a skill for it here. Search in the panel, or let Claude do it.

**1,770 of them come straight from official teams**, and the panel marks each one **Official**. Some of the repositories inside:

[Anthropic](https://github.com/anthropics/knowledge-work-plugins) · [Google](https://github.com/google/skills) · [Microsoft](https://github.com/microsoft/skills) · [OpenAI](https://github.com/openai/skills) · [Cloudflare](https://github.com/cloudflare/skills) · [Stripe](https://github.com/stripe/ai) · [Figma](https://github.com/figma/mcp-server-guide) · [Flutter](https://github.com/flutter/agent-plugins) · [Hugging Face](https://github.com/huggingface/skills) · [WordPress](https://github.com/WordPress/agent-skills) · [Firebase](https://github.com/firebase/agent-skills) · [Sentry](https://github.com/getsentry/skills) · [Twilio](https://github.com/twilio/ai) · [HashiCorp](https://github.com/hashicorp/agent-skills) · [MongoDB](https://github.com/mongodb/agent-skills) · [ElevenLabs](https://github.com/elevenlabs/skills)

<sub>Names show who published the skills. They do not mean that these companies endorse AIO.</sub>

### Use one, or use many


- **Use several together.** Pick a design skill, a copywriting skill and a slides skill, then press **Use together**. Up to 10 at once.
- **Keep the good ones.** **Install** saves a skill to your own skills folder with the text files beside it. It works there without AIO. Images and other binary files are left out, and the panel tells you when that happens.

### Chosen, not dumped

We looked at 173,554 skill files and kept one in five. Exact copies, tests, templates, unfinished files and unsafe texts stayed out, so your search shows skills worth loading.

<img src="docs/images/funnel.svg" width="100%" alt="173,554 SKILL.md files found, 139,042 after removing exact copies, 34,707 in the library">

## Commands

| Type | What happens |
|---|---|
| `/aio <task>` | Finds skills, does the task, checks the result |
| `/aio plan <task>` | Makes a plan first and changes nothing |
| `/aio quick <task>` | Uses one skill, to save your limit |
| `/aio install <skill>` | Saves a library skill for good |
| `/aio continue` | Picks up the last piece of work |
| `/aio check` | Checks the last result and fixes it |
| `/aio menu` | Opens the side panel |

<details>
<summary><b>Everything in the side panel</b></summary>

| Tab | What it shows |
|---|---|
| **Home** | What Claude is doing, saver mode, your limits, when they reset, and the next step |
| **Tasks** | A task list that Claude can work through by itself, and ready-made prompts |
| **Skills** | Your installed skills and the whole library, with search and 44 categories |
| **Cost** | Your plan, the same use on Pro, Max and Ultra, and an estimate at API prices |
| **Stats** | Limit used per day, what fills the context, changed files |
| **Settings** | English or Indonesian, plan, notifications |

</details>

New to this? Read the [step-by-step tutorial](docs/tutorial-en.txt).

## Is it safe?

Every skill passes through the same gates before Claude reads it:

- **Pinned.** Each skill points to one exact version, so it cannot change after it was screened.
- **Screened twice.** All of them were checked for known unsafe patterns, and each is checked again when it is loaded. The last update turned away 291.
- **Disarmed on install.** An installed skill loses its own hooks, tool permissions and load-time commands. It never overwrites a skill you have.
- **You decide.** Claude is told to ask before it installs or runs anything that a skill brings. Automatic checks cannot catch everything, so read what it asks before you agree.

Found a bad skill? [Report it](https://github.com/rayrxn/aio/issues/new/choose).

## Privacy

**No server. No telemetry. No account.** Tasks and stats stay on your computer. To show your plan, the panel reads `.claude.json` and keeps only the plan name. The On/Off page reads your Claude Code `settings.json`, and changes only its plugin list when you press a button there. Loading or installing a library skill makes requests to GitHub.

## Questions

<details>
<summary><b>Do I need to know which skill to use?</b></summary>

No. Describe the result you want. Claude searches, chooses and tells you in one line which skills it used and where they come from.

</details>

<details>
<summary><b>Will 34,707 skills slow Claude down?</b></summary>

No. Only the index is on your computer, and it opens once per session in about 0.1 seconds. Claude sees a skill's text only after it is chosen.

</details>

<details>
<summary><b>Can I use my own skills too?</b></summary>

Yes. Claude looks at your installed skills first and uses the library for what is missing.

</details>

<details>
<summary><b>Which saver level should I choose?</b></summary>

Start with Balance. Use Low if you like explanations, and Strict when your limit is nearly used up. Switch at the start of a session, because a change midway makes Claude read the whole conversation again once.

</details>

<details>
<summary><b>Does it cost anything?</b></summary>

AIO is free and open source. You need Claude Code, and your tasks use your normal limit. The cost figures in the panel are estimates at API prices, not a bill.

</details>

<details>
<summary><b>Can it work through a list by itself?</b></summary>

Yes. Add tasks in the **Tasks** tab and start the queue. It stops at the limit percentage you choose, or when Claude has a question for you.

</details>

<details>
<summary><b>How do I remove it?</b></summary>

```bash
claude plugin uninstall skill-pilot@aio
```

Skills that you installed from the library stay in your own skills folder.

</details>

## Help it grow

If AIO saved you a search, a star helps other people find it. Know a skill that belongs here? [Suggest it](https://github.com/rayrxn/aio/issues/new/choose).

## Contributing

Suggestions for skills, bug reports and translations are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and license

AIO exists because of the authors of the 1,958 repositories in the library. See [all sources and their licenses](library/SOURCES.md). Of these, 129 state no license and are marked `none`; check with the author before you reuse or install those. Each skill keeps its own license; the code in this repository is under the [MIT License](LICENSE). Built with Claude Code. AIO is an independent project, not an Anthropic product.
