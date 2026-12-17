#!/usr/bin/env bash
set -euo pipefail

project_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ipa_source="$project_root/artifacts/MyBilly.ipa"

if [[ ! -s "$ipa_source" ]]; then
  echo "IPA mancante: $ipa_source" >&2
  exit 1
fi

if (( $(stat -f%z "$ipa_source") < 1024 )); then
  echo "IPA troppo piccolo: il file non sembra un'applicazione valida." >&2
  exit 1
fi

if ! unzip -Z1 "$ipa_source" | grep -Eq '^Payload/[^/]+\.app/Info\.plist$'; then
  echo "IPA non valido: manca Payload/*.app/Info.plist." >&2
  exit 1
fi

echo "IPA validato: $ipa_source. Il file verrà pubblicato come asset della Release GitHub ios-latest."
