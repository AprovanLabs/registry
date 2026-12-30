#!/usr/bin/env bash
# Verification for cloud agents, local machines, and CI.
# Usage: bash scripts/ci-check.sh [all|build|typecheck|test|verify|claims|package]...
#
# SKIP_CI_INSTALL=1   skip `pnpm install --frozen-lockfile`
# INSTALL_LEAN=1     install Lean instead of skipping the claims phase
# CHECK_OUT=<dir>     where reports go (default .check/)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

PHASES=(build typecheck test verify claims package)
OUT="${CHECK_OUT:-$ROOT/.check}"

export CI="${CI:-true}"
export HUSKY=0
export TURBO_TELEMETRY_DISABLED=1

# Verification never spends money or touches production.
unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN AWS_PROFILE \
  NODE_AUTH_TOKEN NPM_TOKEN UTDK_DOCS_AGENT
export AWS_EC2_METADATA_DISABLED=true

selected=("${PHASES[@]}")
[[ "${1:-}" == -- ]] && shift
if [[ $# -gt 0 && "$1" != all ]]; then
  for arg in "$@"; do
    [[ " ${PHASES[*]} " == *" $arg "* ]] || {
      echo "Unknown phase: $arg (expected all|$(IFS='|'; echo "${PHASES[*]}"))" >&2
      exit 1
    }
  done
  selected=("$@")
fi

run_build() { pnpm build; }

run_typecheck() { pnpm exec turbo run typecheck --filter='!@utdk/clients'; }

run_test() { pnpm test; }

# Contract conformance already runs in registry-server's tests.
run_verify() {
  pnpm --filter @utdk/e2e verify --no-contracts --out "$OUT/verification.json"
}

# Lean laws judged against a local PostgreSQL and DynamoDB Local.
run_claims() {
  export PATH="$PATH:${ELAN_HOME:-$HOME/.elan}/bin"
  if ! java -version >/dev/null 2>&1; then
    skip claims "java not found"
    return 0
  fi
  if ! lean --version >/dev/null 2>&1; then
    if [[ "${INSTALL_LEAN:-}" != 1 ]]; then
      skip claims "lean not found; set INSTALL_LEAN=1"
      return 0
    fi
    bash scripts/install-lean.sh
  fi
  pnpm --filter @utdk/e2e claims
}

# build:types type-checks the client catalogue and emits its declarations.
run_package() {
  pnpm --filter @utdk/clients build:types
  node scripts/check-package.mjs \
    packages/protocol \
    packages/utdk \
    packages/utdk/common \
    packages/contracts/* \
    packages/mcp-core \
    packages/remote \
    packages/registry-server
  bash scripts/publish.sh npm --check-command
}

commit="$(git rev-parse HEAD)"
[[ -z "$(git status --porcelain)" ]] || commit="$commit (uncommitted changes)"
passed=""
skipped=""
count_skipped=0
current=""

summary() {
  local status=$?
  {
    echo "pnpm check on $commit"
    echo "passed:${passed:- none}"
    if [[ $status -ne 0 && -n "$current" ]]; then echo "failed: $current"; fi
    echo "skipped: ${skipped:-none}"
  } | tee "$OUT/summary.txt"
  exit $status
}

mkdir -p "$OUT"
trap summary EXIT

if [[ "${SKIP_CI_INSTALL:-}" != 1 ]]; then
  current=install
  pnpm install --frozen-lockfile
fi

skip() {
  skipped="${skipped:+$skipped, }$1 ($2)"
  count_skipped=$((count_skipped + 1))
}

for phase in "${selected[@]}"; do
  current="$phase"
  printf '\n== %s\n' "$phase"
  before=$count_skipped
  "run_$phase"
  if [[ $count_skipped == "$before" ]]; then passed="$passed $phase"; fi
done
current=""

for phase in "${PHASES[@]}"; do
  [[ " ${selected[*]} " == *" $phase "* ]] || skip "$phase" "not selected"
done
printf '\n== summary\n'
