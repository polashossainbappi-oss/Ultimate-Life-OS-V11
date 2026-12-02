#!/usr/bin/env sh
set -eu

APP_HOME="$(cd "$(dirname "$0")" && pwd)"
GRADLE_VERSION="${GRADLE_VERSION:-8.7}"
DIST_DIR="$HOME/.gradle/wrapper/dists/gradle-${GRADLE_VERSION}-bin"
ZIP_PATH="/tmp/gradle-${GRADLE_VERSION}-bin.zip"

if ! ls "$DIST_DIR"/*/bin/gradle >/dev/null 2>&1; then
  mkdir -p "$DIST_DIR" /tmp
  curl -fsSL "https://services.gradle.org/distributions/gradle-${GRADLE_VERSION}-bin.zip" -o "$ZIP_PATH"
  UNPACK_DIR="$DIST_DIR/unpacked"
  mkdir -p "$UNPACK_DIR"
  unzip -qo "$ZIP_PATH" -d "$UNPACK_DIR"
  chmod +x "$UNPACK_DIR"/*/bin/gradle
  exec "$UNPACK_DIR"/*/bin/gradle -p "$APP_HOME" "$@"
fi

GRADLE_BIN="$(ls "$DIST_DIR"/*/bin/gradle | head -n 1)"
chmod +x "$GRADLE_BIN"
exec "$GRADLE_BIN" -p "$APP_HOME" "$@"
