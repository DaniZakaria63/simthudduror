#!/bin/sh
# Private OpenCode launcher for the Orca principal and implementation worker.
#
# OpenCode restores the last model variant from its state directory, and that
# choice wins over OPENCODE_CONFIG_CONTENT. This process therefore gets its own
# state directory with the requested variant. The user's saved choice, global
# configuration, credentials and session data stay unchanged.
#
# Usage: opencode-agent.sh --role principal|implementation --effort low|high [opencode args]
set -eu

role=principal
effort=high
while [ $# -gt 0 ]; do
  case "$1" in
    --role) role="$2"; shift 2 ;;
    --effort) effort="$2"; shift 2 ;;
    *) break ;;
  esac
done
case "$role" in principal|implementation) ;; *) echo "Unknown role: $role" >&2; exit 64 ;; esac
case "$effort" in low|high) ;; *) echo "Unknown effort: $effort" >&2; exit 64 ;; esac

state_home="${XDG_STATE_HOME:-$HOME/.local/state}/orca-harness/opencode-$effort"
OPENCODE_CONFIG_CONTENT="$(node "$(dirname "$0")/opencode-agent-config.mjs" "$effort" "$state_home")"

export OPENCODE_CONFIG_CONTENT
export XDG_STATE_HOME="$state_home"
export ORCA_HARNESS_ACTIVE_ROLE="$role"
export OPENCODE_DISABLE_AUTOUPDATE=true

if command -v opencode2 >/dev/null 2>&1; then
  exec opencode2 --standalone "$@"
fi
exec opencode --standalone "$@"
