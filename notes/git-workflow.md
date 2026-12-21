# Notes on PRs in existing Repos

Looking at a recent Zustand PR https://github.com/pmndrs/zustand/pull/3615

1. User posts fix for discussion `#3612` with a new test to show the fix passing.
2. Pkg Bot posts a preview of the PR.
3. Reviewer critiques comment formatting.
4. User fixes comment to one-line.
5. Second reviewer approves the changes. Note: this reviewer isn't actually associated w/ the project.
6. All 30 tests pass.
7. Maintainer adds fix to milestone to probably be merged in a future update.

Looking at Drizzle-ORM PR https://github.com/drizzle-team/drizzle-orm/pull/6804

1. Drizzle employee Dan Kochetov fixes & merges an issue he describes w/ no linked issue number.
   - Uses Problem / Fix / Testing structure.

# Undo Cheat Sheet

1. I edited a file and want the older version back.
   - git restore <file> | This destroys uncommitted edits the the file that cannot be recovered.
2. I git add-ed the wrong file.
   - git restore --staged <file>
3. Typo in my last commit message (not pushed).
   - git commit --amend -m "change"
4. Forgot to include a file in my last commit (not pushed).
   - git add <file>, git commit --amend --no-edit
5. Need to switch branches but I'm mid-change.
   - git stash -u | -u means untracked files stay behind.
   - git switch other-branch
   - git switch back
   - git stash pop
6. Want to redo my last 2 local commits as one.
   - git reset --soft HEAD~2 => commit removed | changes kept, staged | files kept
   - git commit -m "Previously two commits, now one"

7. A bad commit is already on main / pushed.
   - git log --oneline => copy <sha>
   - git revert <sha> | Revert adds a new commit instead of rewriting history so teammates' copies stay in sync.
8. I ran reset --hard and lost commits.
   - git reflog
   - git reset --hard HEAD@{1}

   Pushed or shared? => Add to history w/ revert, Local Only? => rewrite history w/ amend and reset
