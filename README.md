# zairaofficina.it — redesign 2027

    node build.mjs          # anteprima in dist/ (noindex, segnaposto visibili)
    PRODUZIONE=1 node build.mjs   # si ferma se resta un [DA ...]
    node strumenti/controlla.mjs  # controlli su dist/

- Contatti e riga "Disponibile": `src/config.mjs`
- Lavori: `src/lavori.mjs` (`bozza: true` non va in produzione)
- Testi: `src/pagine/`, stile: `src/css/`
- Modulo: variabili `RESEND_API_KEY`, `CONTACT_EMAIL` sull'hosting
