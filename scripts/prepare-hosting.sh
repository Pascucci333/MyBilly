#!/usr/bin/env bash
set -euo pipefail

project_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ipa_source="$project_root/artifacts/MyBilly.ipa"
ipa_destination="$project_root/public/downloads/ios/MyBilly.ipa"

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

mkdir -p "$(dirname "$ipa_destination")"
cp "$ipa_source" "$ipa_destination"
echo "IPA validato e copiato in $ipa_destination"
