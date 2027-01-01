# Contributing

Issues and pull requests are welcome, in English or Indonesian.

## Suggest or report a skill

Open an [issue](https://github.com/rayrxn/aio/issues/new/choose) with the link to its `SKILL.md`. A skill fits the library when it is public, has a license, is written in English, and helps people outside its own project. Authors can ask for their skill to be removed at any time.

## Change the code

| Path | What it is |
|---|---|
| `hooks/register.tsx` | The panel, the `/aio` command, and the library search |
| `hooks/register.test.tsx` | Tests |
| `skills/aio-task/SKILL.md` | What Claude follows when it runs a task |
| `library/index.json` | The index: repositories, then the first skills |
| `library/more-*.json` | The rest of the skills, in files small enough for one read |
| `library/measure.mjs` | Measures the numbers in the README |
| `library/SOURCES.md` | Every repository, its license and its pinned commit |

Before you open a pull request, run:

```bash
claude plugin validate .
claude plugin test .
node library/check.mjs
```

Text that people see is written twice, as `say('Indonesian', 'English')`. Please fill in both, or ask for help with one of them.
