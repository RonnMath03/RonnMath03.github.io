#!/bin/bash
# Builds the portfolio phase by phase with Claude Code while Ron sleeps.
# Usage (from the repo root):  ./overnight.sh        or   ./overnight.sh 2 5   (only phases 2 to 5)
# Each phase runs in a fresh Claude Code session (clean context). Nothing is pushed or merged.

cd "$(dirname "$0")" || exit 1
FIRST=${1:-0}
LAST=${2:-5}
mkdir -p .overnight

# First run: put the permission rules where Claude Code looks for them.
if [ -f claude-settings.json ] && [ ! -f .claude/settings.json ]; then
  mkdir -p .claude && mv claude-settings.json .claude/settings.json
fi
LOG=".overnight/run-$(date +%Y%m%d-%H%M).log"

# Keep the Mac awake while this script runs (lid must stay open, charger plugged in).
caffeinate -ims -w $$ &

log() { echo "[$(date '+%H:%M')] $*" | tee -a "$LOG"; }

git checkout overnight-build 2>/dev/null || git checkout -b overnight-build || exit 1

# Permission rules, passed straight to Claude Code (one rule per line in each file).
ALLOWED=(); DENIED=()
while IFS= read -r line; do
  case "$line" in ''|'#'*) ;; *) ALLOWED+=("$line") ;; esac
done < overnight-allowed.txt
while IFS= read -r line; do
  case "$line" in ''|'#'*) ;; *) DENIED+=("$line") ;; esac
done < overnight-denied.txt

for PHASE in $(seq $FIRST $LAST); do
  if grep -q "PHASE $PHASE: DONE" PROGRESS.md 2>/dev/null; then
    log "Phase $PHASE already done, skipping."
    continue
  fi
  for ATTEMPT in 1 2 3 4 5 6; do
    log "Phase $PHASE, attempt $ATTEMPT: starting."
    # Clear an old INCOMPLETE marker for this phase so a retry is judged on its own result.
    [ -f PROGRESS.md ] && sed -i '' "/PHASE $PHASE: INCOMPLETE/d" PROGRESS.md
    PROMPT=$(sed "s/{{PHASE}}/$PHASE/g" OVERNIGHT_PROMPT.md)
    claude -p "$PROMPT" \
      --permission-mode acceptEdits \
      --allowedTools "${ALLOWED[@]}" \
      --disallowedTools "${DENIED[@]}" \
      --max-turns 250 >> "$LOG" 2>&1
    if grep -q "PHASE $PHASE: DONE" PROGRESS.md 2>/dev/null; then
      log "Phase $PHASE: done."
      break
    elif grep -q "PHASE $PHASE: INCOMPLETE" PROGRESS.md 2>/dev/null; then
      log "Phase $PHASE: marked incomplete by Claude. Moving on."
      break
    else
      # Usually a usage limit or a crash. Wait, then resume the same phase in a fresh session.
      log "Phase $PHASE: no result yet. Waiting 30 minutes before retrying."
      sleep 1800
    fi
  done
done

log "Overnight run finished. See PROGRESS.md and $LOG."
