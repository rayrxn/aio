# Changelog

## 1.3.0 (2027-01-01)

- Strict used 81% fewer tokens than off on a measured four-step task, Balance 46%. The panel and README now show measured figures
- Strict loads seldom used tools, skills and connector instructions only when they are needed
- New On/Off page: turn plugins and skills off one by one or all at once. Token savers and AIO stay on
- `find_skills` also finds installed skills

## 1.2.2 (2027-01-01)

- Strict now cuts the context itself: a session starts at 47,000 tokens instead of 73,700 on the computer it was measured on
- Balance and Strict shorten skill and agent descriptions and long command output, and drop the instructions of hidden connectors
- Fix: hidden connectors could come back after the app restarted
- The panel shows how much was cut in this session, and suggests `/clear` past 150,000 tokens

## 1.2.1 (2027-01-01)

- Saver mode card: one button for each level, more space, and savings on their own lines

## 1.2.0 (2027-01-01)

- Library grows from 5,000 to 34,707 skills, from 1,958 repositories. Ids from 1.1 stay the same
- 44 categories instead of 18, with slides, spreadsheets, PDF, UI/UX, branding, images, writing, finance, legal and more
- Use several library skills together: pick them in the panel, or let Claude load up to 10 in one call
- Install a library skill for good, with the text files beside it. Its hooks, tool permissions and load-time commands are removed
- Saver mode: Low, Balance and Strict, each with its estimated saving and what it costs you. Hides second copies of connectors and ones you do not use

## 1.1.0 (2027-01-01)

First public release.

- `/aio` finds fitting skills, does the task and checks the result
- Library of 5,000 skills from 285 repositories, each pinned to one commit
- Side panel with limits, tasks, skills, cost, stats and settings
- English and Indonesian
