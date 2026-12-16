# Commit Message Standard

Not universal rules but good practice.

- Imperative mood. "Add login button". Fill in the blank of the sentence "If applied, this commit will \_\_\_."
- Short subject line no period.
- If a body is needed, blank line inbetween.
- One logical change per commit. "Fix typo and refactor auth and add tests" should be three commits.
- Be specific.

## Conventional Commits (Not standard, just popular)

- feat: a new feature
- fix: a bug fix
- docs: documentation only
- test: adding or fixing tests
- refactor: code change with no behavior change
- chore: setup, config, dependencies
- ci: CI and workflow changes
- style or perf: formatting, performance

Some company standards may include ticket number, "ABC-123: fix login redirect"
Can setup auto format w/ tools.
PR titles are often the final commit message so they get more polish.
