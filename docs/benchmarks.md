# How we measured

Every number in the README comes from one of the runs below, on one Windows PC with a home connection, on 1 January 2027. Yours will differ. Tokens are estimated at four characters each; this is not Claude's own count.

## Repeat it

```bash
node library/measure.mjs
```

It needs Node 23 or later. It opens the index, runs 20 searches five times each with the panel's own search code, and fetches the first three results of each search from GitHub.

| What | Result |
|---|---|
| Open the index, once per session | 123 ms |
| One search, median of 100 | 31 ms |
| One search answer with 8 skills, median | 522 tokens |
| Fetch 3 skills at once, median of 20, first time | 361 ms (slowest 5%: over 1 s) |
| The text of one skill, median of 60 | 2,004 tokens |
| Names and descriptions of all 34,707 skills | 1,640,882 tokens |

A second run fetches faster, because GitHub's cache then holds the files.

## Fixed context: 781 tokens

We sent one message from Claude Code 2.1.358 to a local stand-in for the API, with and without the plugin, and compared the size of the two requests. The plugin added 3,125 characters, or about 781 tokens: its tools, one skill description and one short instruction. Saver mode was off. It adds up to about 250 tokens of its own rules.

The comparison with 1.64 million tokens is arithmetic. Nobody can install 34,707 skills that way, and Claude Code shortens a skill list that grows too long.

## A task with three skills: about 8,500 tokens

781 fixed, about 1,100 for the AIO instructions, 522 for one search and 3 x 2,004 for the skills.

## The library

| Step | Count |
|---|---|
| Repositories read | 2,559 |
| `SKILL.md` files found in them | 173,554 |
| After removing exact copies | 139,042 |
| New texts read, after skipping tests, templates, translations and large collections past a cap | 38,649 |
| Refused for an unsafe pattern | 291 |
| Left out as near copies, not in English, too short or without a description | 8,651 |
| Added to the 5,000 of version 1.1 | 29,707 |
| **In the library** | **34,707** |

## Saver mode

The saver ranges are estimates. The top of Balance is the average output saving that [Ponytail](https://github.com/DietrichGebert/ponytail) publishes for its own, similar rules (45%); the other limits are set around it. The tokens shown for hidden connectors are counted from the tool names in your own session.
