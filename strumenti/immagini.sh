#!/bin/sh
# strumenti/immagini.sh — rigenera icone e immagine social con Chrome (solo macOS).
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP=$(mktemp -d)
scatta() { "$CHROME" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --screenshot="$1" --window-size="$2" "file://$3" >/dev/null 2>&1; }
cat > "$TMP/og.html" <<HTML
<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: T; src: url('file://$PWD/static/font/barlow-condensed-900.woff2'); }
@font-face { font-family: M; src: url('file://$PWD/static/font/courier-prime-regular.woff2'); }
body { margin: 0; width: 1200px; height: 630px; background: #111008; color: #f3ead8; position: relative; }
h1 { position: absolute; left: 72px; top: 60px; margin: 0; font: 140px/0.94 T; text-transform: uppercase; }
p { position: absolute; left: 72px; bottom: 48px; margin: 0; font: 30px M; color: #b8ad97; }
i { position: absolute; left: 72px; bottom: 112px; width: 160px; height: 6px; background: #e8a227; }
</style><h1>Ogni mestiere<br>ha il suo<br>digitale.</h1><i></i><p>Zaira Officina · Forlimpopoli (FC)</p>
HTML
scatta "$TMP/og.png" 1200,630 "$TMP/og.html"
sips -s format jpeg -s formatOptions 85 "$TMP/og.png" --out static/img/og.jpg >/dev/null
printf '<!doctype html><style>body{margin:0}img{width:512px;height:512px;display:block}</style><img src="file://%s/static/favicon.svg">' "$PWD" > "$TMP/i.html"
scatta "$TMP/i.png" 512,512 "$TMP/i.html"
for n in 512 192 180 32; do sips -z $n $n "$TMP/i.png" --out static/img/icona-$n.png >/dev/null; done
rm -rf "$TMP"
