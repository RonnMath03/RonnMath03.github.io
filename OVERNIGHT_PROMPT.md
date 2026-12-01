You are running in OVERNIGHT MODE: started by ./overnight.sh while Ron sleeps. Nobody can answer questions.

1. Read CLAUDE.md (including the "Overnight mode" section, which overrides the interactive rules), SPEC.md, and PROGRESS.md if it exists.
2. Make sure you are on the branch `overnight-build` (create it from `main` if it doesn't exist). Never touch `main`.
3. Do Phase {{PHASE}} of SPEC.md §10, and only that phase. Earlier phases are already committed on this branch; read PROGRESS.md for their notes and any decisions made.
4. Hold the full quality bar from CLAUDE.md: look at your Playwright screenshots and fix what looks wrong before you finish.
5. Finish with the Verification steps, commit, and add the line `PHASE {{PHASE}}: DONE — <one-line summary>` (or `PHASE {{PHASE}}: INCOMPLETE — <reason>`) to PROGRESS.md, then commit again.
