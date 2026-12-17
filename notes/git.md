Git notes - main and feature
Task	                                      Command
Start of day	                         git checkout main → git pull
New branch	                             git checkout -b feature/name
Save work	                             git add . → git commit -m "msg" → git push
First push of a new branch	             git push -u origin feature/name
Merge	                                 git checkout main → git merge feature/name
Conflict	                             edit file, remove markers → git add → git commit
Park unfinished work	                 git stash / git stash pop
Undo local commit	                     git reset --soft HEAD~1
Undo pushed commit	                     git revert <commit>
See history	                             git log --oneline




Key ideas to say in interviews:
pull = fetch + merge.
Fast-forward merge vs merge commit.
Conflicts happen when two branches change the same lines.
Use reset for local commits and revert for shared ones.
At work, changes go through feature branches and Pull Requests, never straight pushes to main