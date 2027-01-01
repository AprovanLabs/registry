#!/usr/bin/env bash
# Publishes a Registry target from an agent, a local machine, or CI.
# Without --yes this reports what would be published and changes nothing.
# Usage: bash scripts/publish.sh <web|npm> [--yes] [--skip-verify]
#        bash scripts/publish.sh npm --check-command
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

TARGET="${1:-}"
shift || true
[[ "$TARGET" == web || "$TARGET" == npm ]] || { echo "Usage: $0 <web|npm> [--yes] [--skip-verify]" >&2; exit 1; }

CONFIRM=0
SKIP_VERIFY=0
CHECK_COMMAND=0
for arg in "$@"; do
  case "$arg" in
    --check-command) CHECK_COMMAND=1 ;;
    --yes) CONFIRM=1 ;;
    --skip-verify) SKIP_VERIFY=1 ;;
    --) ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

if [[ "$CONFIRM" == 1 ]]; then
  # GitHub Actions checks out main as a detached or named ref.
  BRANCH="$(git rev-parse --abbrev-ref HEAD)"
  [[ "${GITHUB_ACTIONS:-}" == true ]] && BRANCH="${GITHUB_REF_NAME:-}"
  [[ "$BRANCH" == main ]] || { echo "Publish from main." >&2; exit 1; }
  [[ -z "$(git status --porcelain)" ]] || { echo "Commit or stash changes before publishing." >&2; exit 1; }
fi

if [[ "$SKIP_VERIFY" == 0 && "$CHECK_COMMAND" == 0 ]]; then
  bash scripts/ci-check.sh all
fi

dry_run_done() {
  echo
  echo "Dry run complete. Nothing was published."
  echo "Re-run with --yes from main to publish."
  exit 0
}

publish_web() {
  if [[ "$CONFIRM" == 0 ]]; then
    # Same mode and URL layout as scripts/deploy-web.sh, without touching AWS.
    PUBLIC_BASE_PATH="/registry" \
    PUBLIC_SESSION_MODE="catalog" \
      pnpm exec turbo build --filter='./apps/registry'
    [[ -f apps/registry/dist/index.html ]] || { echo "The web build produced no index.html." >&2; exit 1; }
    echo "Would deploy apps/registry/dist at $(git rev-parse --short HEAD) with scripts/deploy-web.sh"
    dry_run_done
  fi
  exec bash scripts/deploy-web.sh
}

PACKAGES=(
  packages/protocol
  packages/utdk/common
  packages/contracts/sql packages/contracts/llm packages/contracts/sandbox
  packages/contracts/vcs packages/contracts/agent packages/contracts/keyvalue
  packages/contracts/events packages/contracts/vfs packages/contracts/stt
  packages/contracts/telemetry packages/contracts/rules
  packages/mcp-core
  packages/utdk
  packages/remote
  packages/registry-server
)

field() { node -p "require('./$1/package.json').$2"; }

# True when the version is on npm. Any error other than "not found" stops the
# run, so a network failure is never mistaken for a new version.
published() {
  local out
  if out="$(npm view "$1" version 2>&1)"; then
    [[ -n "$out" ]]
    return
  fi
  [[ "$out" == *E404* ]] && return 1
  echo "$out" >&2
  exit 1
}

# pnpm 9 passes `--dir` on to npm, which rejects it, so run inside the directory.
publish_one() {
  local dir="$1"
  shift
  (cd "$dir" && pnpm publish --no-git-checks --access public --ignore-scripts "$@")
}

# Exercise the real publish command without publishing, so a broken
# invocation fails before a release.
check_publish() {
  local out
  out="$(publish_one "$1" --dry-run 2>&1)" || { echo "$out" >&2; exit 1; }
}

publish_npm() {
  if [[ "$CHECK_COMMAND" == 1 ]]; then
    check_publish "${PACKAGES[0]}"
    echo "The npm publish command works."
    return 0
  fi
  local pending=() dir id
  for dir in "${PACKAGES[@]}"; do
    id="$(field "$dir" name)@$(field "$dir" version)"
    if published "$id"; then
      echo "$id already published, skipping"
    else
      echo "New: $id"
      pending+=("$dir")
    fi
  done

  if [[ ${#pending[@]} == 0 ]]; then
    echo "Every package version is already on npm."
    [[ "$CONFIRM" == 1 ]] || dry_run_done
    return 0
  fi
  if [[ "$CONFIRM" == 0 ]]; then
    check_publish "${pending[0]}"
    dry_run_done
  fi

  local failed=""
  for dir in "${pending[@]}"; do
    id="$(field "$dir" name)@$(field "$dir" version)"
    # The default @utdk/clients build emits no declarations.
    if [[ "$dir" == packages/utdk ]]; then
      pnpm --filter @utdk/clients build:types
    fi
    if node scripts/check-package.mjs "$dir"; then
      echo "Publishing $id"
      publish_one "$dir" || failed="$failed $id"
    else
      failed="$failed $id"
    fi
  done
  if [[ -n "$failed" ]]; then
    echo "Failed to publish:$failed" >&2
    exit 1
  fi
}

"publish_$TARGET"
