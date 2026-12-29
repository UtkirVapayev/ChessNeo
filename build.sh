#!/usr/bin/env bash
# APK yig‘ish. Ubuntu 24.04:
#   sudo apt install aapt zipalign apksigner dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
# Imzo kaliti: KEYSTORE va KEYSTORE_PASS o‘zgaruvchilari (kalitni repositoryga qo‘shmang).
set -euo pipefail
cd "$(dirname "$0")"
: "${KEYSTORE:?KEYSTORE yo‘lini bering}" "${KEYSTORE_PASS:?KEYSTORE_PASS bering}"
JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
rm -rf build && mkdir -p build/cls build/gen dist
aapt package -f -m -J build/gen -M app/AndroidManifest.xml -S app/res -A app/assets -I "$JAR" -0 arsc -F build/a.apk
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d build/cls $(find app/src build/gen -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output=build/classes.dex build/cls
(cd build && aapt add -k a.apk classes.dex >/dev/null)
zipalign -f 4 build/a.apk build/b.apk
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYSTORE_PASS --out dist/ChessNeo-1.0.apk build/b.apk
rm -f dist/*.idsig
apksigner verify --verbose dist/ChessNeo-1.0.apk | head -5
ls -l dist
