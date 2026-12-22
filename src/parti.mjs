// src/parti.mjs — i pezzi riusati dalle pagine.
import { SITO } from './config.mjs';

export const PRODUZIONE = process.env.PRODUZIONE === '1'
    || process.env.VERCEL_ENV === 'production'
    || process.env.CF_PAGES_BRANCH === 'main';

// Segnaposto: in produzione la build si ferma se ne trova uno.
export const daCompletare = (cosa) => `<mark class="da">[DA COMPLETARE: ${cosa}]</mark>`;
export const daVerificare = (cosa) => `<mark class="da">[DA VERIFICARE: ${cosa}]</mark>`;

export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const linkWa = (messaggio) => `https://wa.me/${SITO.whatsapp}?text=${encodeURIComponent(messaggio)}`;

export const bottoneWa = (messaggio, etichetta = 'Scrivimi su WhatsApp', classe = 'btn') =>
    `<a class="${classe}" href="${linkWa(messaggio)}" data-evento="whatsapp">${etichetta}</a>`;

// Contatto a fine sezione.
export const contatto = (messaggio, etichetta = 'Scrivimi su WhatsApp') =>
    `<p class="contatto">${bottoneWa(messaggio, etichetta, 'link-forte')}</p>`;

export const briciole = (voci) => `<nav class="briciole" aria-label="Percorso">
<ol>
${voci.map(([nome, url], i) => i === voci.length - 1
        ? `<li aria-current="page">${nome}</li>`
        : `<li><a href="${url}">${nome}</a></li>`).join('\n')}
</ol>
</nav>`;

export const testata = (voci, titolo, sotto = '') => `<header class="testata">
${briciole(voci)}
<h1>${titolo}</h1>
${sotto ? `<p class="sotto">${sotto}</p>` : ''}
</header>`;

export const sezione = (titolo, contenuto, classe = '') => `<section class="sez ${classe}">
<h2>${titolo}</h2>
<div class="corpo">
${contenuto}
</div>
</section>`;

// Spazio per foto e schermate: visibile solo in anteprima.
export const spazioFoto = (cosa, classe = '') =>
    PRODUZIONE ? '' : `<div class="slot ${classe}">Spazio foto: ${cosa}</div>`;

export const immagine = (nome, alt, w, h, prima = false) => `<picture>
<source type="image/avif" srcset="/img/${nome}.avif">
<img src="/img/${nome}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${prima ? 'fetchpriority="high"' : 'loading="lazy"'}>
</picture>`;

export const insegna = (l) => `<li class="insegna">
<a href="/lavori/${l.slug}">
<span class="insegna-nome">${l.nome}</span>
<span class="insegna-dati">${l.mestiere} · ${l.citta}</span>
</a>
</li>`;

export const faq = (voci) => `<div class="faq">
${voci.map(([d, r]) => `<details>
<summary>${d}</summary>
<p>${r}</p>
</details>`).join('\n')}
</div>`;

export const modulo = (messaggio) => `<form class="modulo" action="/api/contatti" method="post" data-modulo>
<p class="campo">
<label for="f-nome">Nome</label>
<input id="f-nome" name="nome" autocomplete="name" required minlength="2" maxlength="60">
</p>
<p class="campo">
<label for="f-attivita">Attività</label>
<input id="f-attivita" name="attivita" autocomplete="organization" required minlength="2" maxlength="80">
</p>
<p class="campo">
<label for="f-telefono">Telefono</label>
<input id="f-telefono" name="telefono" type="tel" autocomplete="tel" required pattern="\\+?[0-9 ]{6,20}">
</p>
<p class="campo">
<label for="f-messaggio">Messaggio <span>(facoltativo)</span></label>
<textarea id="f-messaggio" name="messaggio" rows="4" maxlength="1000"></textarea>
</p>
<p class="trappola" aria-hidden="true">
<label for="f-sito">Non compilare</label>
<input id="f-sito" name="sito_web" tabindex="-1" autocomplete="off">
</p>
<input type="hidden" name="inizio">
<p class="nota">${SITO.risposta} I tuoi dati servono solo a risponderti: <a href="/privacy">informativa privacy</a>.</p>
<button class="btn btn-linea" type="submit">Richiamami</button>
<p class="esito" role="status" aria-live="polite"></p>
<noscript><p>Il modulo richiede JavaScript. ${bottoneWa(messaggio, 'Scrivimi su WhatsApp', 'link-forte')}</p></noscript>
</form>`;
