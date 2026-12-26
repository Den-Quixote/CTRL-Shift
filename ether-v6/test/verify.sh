#!/usr/bin/env bash
# Run the copy of this script from the independently pinned checkout.
set -euo pipefail
trusted="$(cd "$(dirname "$0")/.." && pwd -P)"
candidate="$(cd "${1:-$trusted}" && pwd -P)"
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
(
    cd "$trusted/reference"
    printf '%s  SHA256SUMS\n' d0ecfe5cd85ef40f1d24c58ee5365779030fe49939e50f1e87f130c5e06b08fd | sha256sum -c -
    sha256sum -c SHA256SUMS
    node qa.cjs
)
if [ "$candidate" != "$trusted" ]; then
    for path in reference test tools AGENTS.md; do
        diff -qr --no-dereference "$trusted/$path" "$candidate/$path"
    done
fi
node "$trusted/test/host.cjs" "$candidate"
(cd "$candidate" && node tools/build.cjs)
node "$trusted/test/client.cjs" "$candidate"
node "$trusted/test/negative.cjs" "$candidate" "$tmp"
src="$candidate/android/src/main/java/app/ctrlshift/ether"
mkdir -p "$tmp/classes"
java -m jdk.compiler/com.sun.tools.javac.Main -d "$tmp/classes" \
    "$src/Epoch.java" "$src/Vault.java" "$trusted/test/DeviceTest.java"
java -cp "$tmp/classes" app.ctrlshift.ether.DeviceTest
echo "PASS local gate. Android build, rendering and device acceptance are separate checks."
