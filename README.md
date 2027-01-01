<div align="center">

<img src=".claude-plugin/icon.svg" width="72" alt="">

# AIO for Claude Code

**One command. 5,000 skills. Claude picks the right ones.**

[![check](https://github.com/rayrxn/aio/actions/workflows/check.yml/badge.svg)](https://github.com/rayrxn/aio/actions/workflows/check.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

English · [Bahasa Indonesia](README.id.md)

<img src="docs/images/overview.png" alt="The AIO panel: home, cost and skill library">

<sub>The panel drawn with sample data.</sub>

</div>

Good skills for Claude are spread across hundreds of GitHub repositories. Finding them, judging them and installing them one by one takes time, and having many installed fills Claude's context.

AIO gives you one command instead. Type what you want, and Claude searches a library of 5,000 skills, loads only the few that fit, does the task and checks the result.

```
/aio build a website for my coffee shop
```

## Install

In a terminal:

```bash
claude plugin marketplace add rayrxn/aio
claude plugin install skill-pilot@aio
```

Or inside Claude Code:

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

Then open a new session and type `/aio menu`. You need a recent version of Claude Code.

## How it works

```mermaid
flowchart LR
  A["/aio your task"] --> B["Search 5,000 skills<br/>on your computer"]
  B --> C["Fetch up to 3 from<br/>their own repositories"]
  C --> D["Check the text for<br/>unsafe patterns"]
  D --> E["Do the task"]
  E --> F["Check the result"]
```

The library is an index: names, short descriptions and links. A skill's text is fetched only when it is needed, so the other skills take no room in your context.

## Commands

| Type | What happens |
|---|---|
| `/aio <task>` | Finds skills, does the task, checks the result |
| `/aio plan <task>` | Makes a plan first and changes nothing |
| `/aio quick <task>` | Uses one skill, to save your limit |
| `/aio continue` | Picks up the last piece of work |
| `/aio check` | Checks the last result and fixes it |
| `/aio menu` | Opens the side panel |

## The side panel

| Tab | What it shows |
|---|---|
| **Home** | What Claude is doing, your limits, when they reset, and the next step |
| **Tasks** | A task list that Claude can work through by itself, and ready-made prompts |
| **Skills** | Your installed skills and the whole library, with search and 18 categories |
| **Cost** | Your plan, the same use on Pro, Max and Ultra, and an estimate at API prices |
| **Stats** | Limit used per day, what fills the context, changed files |
| **Settings** | English or Indonesian, plan, notifications |

New to this? Read the [step-by-step tutorial](docs/tutorial-en.txt).

## Is it safe?

The skills were written by many different people, so this matters.

- **Pinned.** Every skill points to one commit, so it cannot change after it was screened.
- **Screened twice.** An automatic check for known unsafe patterns ran on all of them, and runs on the text again when a skill is loaded.
- **Ask first.** Claude is told to ask you before it installs or runs anything a skill brings.
- **Not perfect.** Nobody has read all 5,000 by hand. Automatic screening lowers the risk and does not remove it, so read what Claude asks before you agree.

Found a bad skill? [Report it](https://github.com/rayrxn/aio/issues/new/choose).

## Privacy

There is no server and no telemetry. Tasks and stats stay on your computer. To show your plan, the panel reads `.claude.json` and keeps only the plan name. Loading a library skill makes a request to GitHub.

## Good to know

- Cost figures are estimates, not a bill.
- The automatic queue uses your limit. It stops at the percentage you choose, or when Claude has a question.
- AIO is a young project. Expect rough edges, and please report them.
- This is not an official Anthropic product.

## Contributing

Suggestions for skills, bug reports and translations are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and license

AIO exists because of the authors of the 285 repositories in the library. See [all sources and their licenses](library/SOURCES.md). Twenty of them state no license and are marked `none`; for those, check with the author before you reuse the text. Each skill keeps its own license; the code in this repository is under the [MIT License](LICENSE). Built with Claude Code.
