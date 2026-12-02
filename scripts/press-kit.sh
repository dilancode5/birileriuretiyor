#!/bin/sh
# Basın kiti ZIP'ini yeniden üretir: logolar (apps/site/public/press) + oyun ekran görüntüleri.
# Kullanım: npm run press-kit   (yeni ekran görüntüsü ya da logo eklendiğinde çalıştırın)
set -eu
ROOT=$(cd "$(dirname "$0")/.." && pwd)
PRESS="$ROOT/apps/site/public/press"
SHOTS="$ROOT/apps/site/src/assets/games"
TMP=$(mktemp -d)
trap 'rm -r "$TMP"' EXIT

KIT="$TMP/BU-basin-kiti"
mkdir -p "$KIT/logo"
cp "$PRESS"/bu-*.png "$PRESS"/bu-*.svg "$KIT/logo/"
for f in "$ROOT"/apps/site/src/content/games/*.json; do
  slug=$(basename "$f" .json)
  mkdir -p "$KIT/oyunlar/$slug"
  cp "$SHOTS/$slug"*.jpg "$KIT/oyunlar/$slug/" 2>/dev/null || true
done
cat > "$KIT/BENIOKU.txt" <<TXT
BU (birileriuretiyor) basın kiti / press kit
${SITE_URL:-https://birileriuretiyor.com}/basin/  ·  info@birileriuretiyor.com

logo/     Logo: renkli (açık zemin), koyu zemin, beyaz, siyah; SVG ve PNG. Uygulama ikonu 1024 px.
oyunlar/  Oyunların ekran görüntüleri.

Logoyu yeniden çizmeyin, renklerini değiştirmeyin, esnetmeyin. Çevresinde logo yüksekliğinin yarısı kadar boşluk bırakın.
Do not redraw, recolour or stretch the logo. Leave clear space of half the logo height around it.
TXT
rm -f "$PRESS/bu-basin-kiti.zip"
(cd "$TMP" && zip -qr -X "$PRESS/bu-basin-kiti.zip" BU-basin-kiti)
echo "Hazır: apps/site/public/press/bu-basin-kiti.zip ($(du -h "$PRESS/bu-basin-kiti.zip" | cut -f1))"
