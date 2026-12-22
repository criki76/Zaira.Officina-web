// build.mjs — genera il sito statico in dist/. Nessuna dipendenza.
import { mkdirSync, rmSync, writeFileSync, readFileSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { SITO } from './src/config.mjs';
import { PRODUZIONE } from './src/parti.mjs';
import { documento } from './src/layout.mjs';
import { REDIRECT } from './src/redirect.mjs';
import principali from './src/pagine/principali.mjs';
import altre from './src/pagine/altre.mjs';

const DIST = 'dist';
const pagine = [...principali, ...altre];
const scrivi = (file, testo) => {
    const dove = join(DIST, file);
    mkdirSync(dirname(dove), { recursive: true });
    writeFileSync(dove, testo);
};
const impronta = (t) => createHash('sha1').update(t).digest('hex').slice(0, 8);

rmSync(DIST, { recursive: true, force: true });
cpSync('static', DIST, { recursive: true });

// Un solo CSS minificato, nell'ordine dei nomi file.
const css = readdirSync('src/css').sort().map((f) => readFileSync(`src/css/${f}`, 'utf8')).join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ?([{};,>]) ?/g, '$1')
    .replace(/: /g, ':')
    .replace(/;}/g, '}')
    .trim();
const js = readFileSync('src/js/main.js', 'utf8');
scrivi('css/style.min.css', css);
scrivi('js/main.js', js);
const risorse = { css: `/css/style.min.css?v=${impronta(css)}`, js: `/js/main.js?v=${impronta(js)}` };

const problemi = [];
for (const p of pagine) {
    const html = documento(p, risorse);
    const n = (html.match(/\[DA (COMPLETARE|VERIFICARE)/g) || []).length;
    if (n) problemi.push(`${p.url}: ${n}`);
    scrivi(p.url === '/' ? 'index.html' : `${p.url.slice(1)}.html`, html);
}

// Sitemap: solo le pagine indicizzabili.
const indicizzabili = pagine.filter((p) => !p.robots);
scrivi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indicizzabili.map((p) => `<url><loc>${SITO.url}${p.url}</loc></url>`).join('\n')}
</urlset>
`);
scrivi('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITO.url}/sitemap.xml\n`);

// File equivalenti a vercel.json per Cloudflare Pages.
scrivi('_redirects', REDIRECT.map(([da, a]) => `${da} ${a} 301`).join('\n') + '\n');
scrivi('_headers', `https://:progetto.pages.dev/*
  X-Robots-Tag: noindex
https://:ramo.:progetto.pages.dev/*
  X-Robots-Tag: noindex
`);

console.log(`${pagine.length} pagine, ${PRODUZIONE ? 'PRODUZIONE' : 'anteprima (noindex)'}`);
if (problemi.length) {
    console.log(`Segnaposto ancora aperti:\n  ${problemi.join('\n  ')}`);
    if (PRODUZIONE) {
        console.error('BUILD FERMATA: in produzione non può andare nessun segnaposto.');
        process.exit(1);
    }
}
