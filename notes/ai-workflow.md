# AI Workflow Notes

## Rethinking Claude Code Best Practices - Lydia Hallie

1. Trim your Claude.md, keep only what Claude can't figure out from the code.
   - /doctor prompt-audit -> Tells you which instructions are outdated / fighting each other.

2. Define what done looks like.
   - If you give Claude the same prompt three times it may do something different every time.
     For example, an Auth Migration 1. Old API is left in place still live with the new one. 2. Only new logins are moved to the old api 3. Everyone is logged out and moved to the old API
     All three sessions believe they have completed the task because you didn't specify what "done" is.

3. Use hooks to enforce you workflow. Lydia uses three.
   1. Linter for every edit.
   2. Tests for every task.
   3. All tests pass at the end.

   An exit code gotcha. If code exits with exit 1, Claude never goes back to fix a problem.

4. The writer doesn't grade the code.
   - A separate session grades the code that is written and creates bug reports, then other agents look into those bugs.
   - Humans step in based on risk of change.
     - Docs & Copy have 0 human review.
     - Normal changes have 1 human review.
     - Risky changes get 2 human reviews.

5. Run one coordinator session who you talk to.
   1. It takes your goal
   2. Splits it into tasks
   3. Starts a session for each task
   4. Tracks the results
   - It never writes code itself & manages context for you.
   - Add deny rules for things you can't undo like leaking a key or wiping uncommitted changes.

**Note**: this approach will be rather token heavy & so some things might need to be sacrificed for my setup.

## Current Approach & NeetCodes video

For the most part this is actually how I already work under Matt Pocock's skills, except maybe rule 1.

I watched a neetcode video that compared Lauren Tan(Poteto)'s pstack vs Matt Pocock's skills and it pointed out that there is kind of a spectrum of where the user is involved in the process whether its before code implementation in designing the features or after in testing / correcting them. While Matt Pocock is more focused on planning pstack is more focused on testing, fixing, and iterating.

Before ====> (Implement Code) ====> After
(Matt Pocock) ====> () ====> (Pstack)

Whatever the approach, the idea is to pursue a more deterministic outcome.

Pstack's approach is to do this retrospectively.

### Skill **Correct**

" Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct. "

    This is a great skill that will make outcomes more deterministic but it does require the user to recognize mistakes in the code.
    It is akin to doing a post-mortem on issues that would happen in production before AI. What can we do to make sure this never happens again.

### Skill **Build the Lever**

"Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagent follow) instead of working by hand. The tool is the artifact a reviewer can rerun."

    This is also a really interesting skill that makes reviews deterministic. Rather than doing a task that is repeatable by hand. Build the check in code. This also has the benefit of saving tokens.
