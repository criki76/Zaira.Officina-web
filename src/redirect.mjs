// src/redirect.mjs — vecchie URL → nuove (301). Da ricontrollare con Search Console.
// Se cambi qui, aggiorna anche "redirects" in vercel.json (il controllo è in strumenti/controlla.mjs).
const coppie = [
    ['/pages/sito-attivo', '/listino'],
    ['/pages/analisi-economica', '/listino'],
    ['/pages/portfolio', '/lavori'],
    ['/pages/privacy', '/privacy'],
    ['/pages/sito-attivo-termini', '/termini-sito-attivo'],
    ['/pages/fornitura-termini', '/condizioni-fornitura'],
    ['/servizi/siti-web-forli', '/attivita'],
    ['/servizi/rifacimento-sito-web', '/attivita'],
    ['/servizi/google-business-profile', '/check-google'],
    ['/servizi/progetti-su-misura', '/studi']
];
export const REDIRECT = [
    ['/index.html', '/'],
    ...coppie.flatMap(([da, a]) => [[`${da}.html`, a], [da, a]])
];
