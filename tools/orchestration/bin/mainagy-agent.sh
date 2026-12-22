#!/bin/sh
# Launcher for the research worker on the author's `mainagy` instance.
#
# `mainagy` is a shell alias, so it is started by path. It replaces HOME and the
# XDG directories with its own profile; ORCA_USER_DATA_PATH keeps the Orca CLI
# pointed at the real Orca data so the worker can report back.
#
# Usage: mainagy-agent.sh [mainagy args]
set -eu

launcher="${ORCA_HARNESS_MAINAGY:-$HOME/.local/opt/mainagy/launch}"
if [ ! -x "$launcher" ]; then
  echo "mainagy launcher not found: $launcher" >&2
  exit 69
fi

export ORCA_HARNESS_ACTIVE_ROLE=research
export ORCA_USER_DATA_PATH="${ORCA_USER_DATA_PATH:-${XDG_CONFIG_HOME:-$HOME/.config}/orca}"
exec "$launcher" "$@"
