# Security

**A library skill looks unsafe.** Open an [issue](https://github.com/rayrxn/aio/issues/new/choose) with its name and what you saw. It will be reviewed and removed from the index if the report holds up.

**A problem in AIO itself.** Open an issue that says which part is affected. Leave out passwords, keys and private files.

What AIO does to lower the risk of third-party skills:

- Each skill is pinned to the commit that was screened.
- The text is checked against known unsafe patterns when it is loaded, and refused on a match.
- An installed skill loses its own hooks, tool permissions and load-time commands, and never overwrites a skill you have.
- It is handed to Claude as third-party guidance that cannot grant permission.

Pattern checks can miss things. Read what Claude asks before you approve it.
