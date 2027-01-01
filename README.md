# AIO for Claude Code

**One command. 5,000 skills. Claude picks the right ones.**

[Baca dalam Bahasa Indonesia](README.id.md)

Type `/aio` and what you want. Claude searches a library of 5,000 skills, loads only the ones that fit, does the task, and checks the result.

```
/aio build a website for my coffee shop
```

## Install

In a terminal, start `claude` and type:

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

Then open a new session and type `/aio menu`. You need a recent version of Claude Code.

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

- **Home**: what Claude is doing, your limits, when they reset, and the next step
- **Tasks**: a task list that Claude can work through by itself, and ready-made prompts
- **Skills**: your installed skills and the whole library, with search and 18 categories
- **Cost**: your plan, the same use on Pro, Max and Ultra, and an estimate at API prices
- **Stats**: limit per day, what fills the context, changed files
- **Settings**: English or Indonesian, plan, notifications

## The library

- 5,000 skills from 285 repositories, 1,656 of them from the companies that make the product, such as Anthropic, Google, Microsoft, Stripe and Vercel.
- It is an index, not a copy. A skill is fetched from its own repository when it is needed, so 5,000 skills do not fill your context. This needs an internet connection.
- Every skill is pinned to one commit, so it cannot change after it was screened.
- All were screened by an automatic check for known unsafe patterns, and the text is checked again when it is loaded. Nobody has read all 5,000 by hand. Claude is told to ask you before installing or running anything a skill brings.
- See [all sources and licenses](library/SOURCES.md).

## Privacy

The panel has no server and no telemetry. Tasks and stats stay on your computer. To show your plan, it reads `.claude.json` and keeps only the plan name. Loading a library skill makes a request to GitHub.

## Good to know

- Cost figures are estimates, not a bill.
- The automatic queue uses your limit. It stops at the percentage you choose, or when Claude has a question.
- This is not an official Anthropic product.

MIT License for this project. Each library skill keeps its own license.
