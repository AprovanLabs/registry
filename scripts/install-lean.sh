#!/usr/bin/env bash
# Installs the Lean toolchain that checks operation claims.
set -euo pipefail
VERSION=4.36.0
export PATH="$HOME/.elan/bin:$PATH"
if ! command -v elan >/dev/null; then
  curl -sSfL https://raw.githubusercontent.com/leanprover/elan/master/elan-init.sh |
    sh -s -- -y --no-modify-path --default-toolchain none
fi
elan default "leanprover/lean4:v$VERSION"
lean --version
