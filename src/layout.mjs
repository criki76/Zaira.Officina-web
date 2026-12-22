// src/layout.mjs — struttura comune: head, header, footer, barra mobile, dati strutturati.
import { SITO } from './config.mjs';
import { PRODUZIONE, esc, linkWa } from './parti.mjs';

const MENU = [
    ['Attività', '/attivita'],
    ['Studi', '/studi'],
    ['Listino', '/listino'],
    ['Lavori', '/lavori'],
    ['Chi sono', '/chi-sono'],
    ['Contatti', '/contatti']
];

const voci = (url) => MENU.map(([n, u]) =>
    `<li><a href="${u}"${url === u || url.startsWith(`${u}/`) ? ' aria-current="page"' : ''}>${n}</a></li>`).join('\n');

const ID = `${SITO.url}/#attivita`;
const PERSONA = `${SITO.url}/#cristian`;

function datiStrutturati(p) {
    const grafo = [{
        '@type': 'ProfessionalService',
        '@id': ID,
        name: SITO.nome,
        url: `${SITO.url}/`,
        telephone: SITO.telefonoLink,
        email: SITO.email,
        address: {
            '@type': 'PostalAddress',
            addressLocality: SITO.comune,
            addressRegion: SITO.provincia,
            postalCode: SITO.cap,
            addressCountry: 'IT'
        },
        areaServed: SITO.zone,
        sameAs: [SITO.instagram],
        logo: `${SITO.url}/img/icona-512.png`,
        image: `${SITO.url}/img/og.jpg`,
        founder: { '@id': PERSONA }
    }, {
        '@type': 'Person',
        '@id': PERSONA,
        name: SITO.persona,
        worksFor: { '@id': ID }
    }];
    if (p.url === '/listino') {
        for (const [name, price] of [['Zaira One', '149'], ['Sito Attivo', '149'], ['Sito Studio', null]]) {
            grafo.push({
                '@type': 'Service',
                name,
                provider: { '@id': ID },
                areaServed: SITO.zone,
                url: `${SITO.url}/listino`,
                ...(price && name === 'Zaira One' ? { offers: { '@type': 'Offer', price, priceCurrency: 'EUR', description: '149 € il primo anno, poi 99 € l’anno' } } : {}),
                ...(name === 'Sito Attivo' ? { offers: { '@type': 'Offer', price, priceCurrency: 'EUR', description: '149 € di attivazione più 49 € al mese, minimo 12 mesi' } } : {})
            });
        }
    }
    if (p.briciole) {
        grafo.push({
            '@type': 'BreadcrumbList',
            itemListElement: p.briciole.map(([name, url], i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name,
                item: `${SITO.url}${url}`
            }))
        });
    }
    if (p.faq) {
        grafo.push({
            '@type': 'FAQPage',
            mainEntity: p.faq.map(([d, r]) => ({
                '@type': 'Question',
                name: d,
                acceptedAnswer: { '@type': 'Answer', text: r.replace(/<[^>]+>/g, '') }
            }))
        });
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c');
}

export function documento(p, risorse) {
    const canonica = `${SITO.url}${p.url}`;
    const robots = PRODUZIONE ? p.robots : 'noindex, nofollow';
    return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${robots ? `<meta name="robots" content="${robots}">` : ''}
${p.url === '/404' ? '' : `<link rel="canonical" href="${canonica}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="${SITO.nome}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonica}">
<meta property="og:image" content="${SITO.url}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#111008">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/icona-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/img/icona-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/font/barlow-condensed-900.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${risorse.css}">
<script src="${risorse.js}" defer></script>
<script type="application/ld+json">${datiStrutturati(p)}</script>
</head>
<body class="${p.classe || ''}">
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header class="barra-alta">
<a class="marchio" href="/">Zaira Officina</a>
<nav class="menu-largo" aria-label="Principale">
<ul>
${voci(p.url)}
</ul>
</nav>
<button class="menu-apri" type="button" popovertarget="menu">Menu</button>
<nav class="menu-stretto" id="menu" popover aria-label="Principale">
<button type="button" popovertarget="menu" popovertargetaction="hide">Chiudi</button>
<ul>
${voci(p.url)}
</ul>
</nav>
<p class="disponibile">${SITO.disponibilita}</p>
</header>
<main id="contenuto">
${p.corpo}
</main>
<footer class="piede">
<p class="marchio">Zaira Officina</p>
<p>di ${SITO.persona} · ${SITO.comune} (${SITO.provincia}) · P.IVA ${SITO.piva}</p>
<ul>
<li><a href="tel:${SITO.telefonoLink}" data-evento="telefono">${SITO.telefono}</a></li>
<li><a href="mailto:${SITO.email}">${SITO.email}</a></li>
<li><a href="${SITO.instagram}" rel="noopener">Instagram ${SITO.instagramNome}</a></li>
</ul>
<ul>
<li><a href="/check-google">Check gratuito su Google</a></li>
<li><a href="/privacy">Privacy</a></li>
<li><a href="/cookie">Cookie</a></li>
<li><a href="/termini-sito-attivo">Termini Sito Attivo</a></li>
</ul>
</footer>
<a class="barra-wa" href="${linkWa(p.wa)}" data-evento="whatsapp">Scrivimi su WhatsApp</a>
</body>
</html>
`;
}
