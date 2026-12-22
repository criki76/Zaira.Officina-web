// src/pagine/altre.mjs — lavori, chi sono, contatti, check Google, Instagram, legali, 404.
import { readFileSync } from 'node:fs';
import { SITO } from '../config.mjs';
import { LAVORI } from '../lavori.mjs';
import {
    PRODUZIONE, daCompletare as da, daVerificare as dv, bottoneWa, contatto, testata, sezione,
    spazioFoto, immagine, insegna, faq, modulo
} from '../parti.mjs';

const visibili = LAVORI.filter((l) => !(PRODUZIONE && l.bozza));
const WA_CHI = 'Ciao Cristian, vorrei fissare un momento per parlare.';
const WA_CHECK = 'Ciao Cristian, vorrei il check gratuito su Google per la mia attività: ';
const WA_IG = 'Ciao Cristian, vengo da Instagram, vorrei il check gratuito per la mia attività: ';

const elenco = {
    url: '/lavori',
    title: 'Siti web consegnati in Romagna | Zaira Officina',
    description: 'Negozi, studi e attività di Forlì-Cesena per cui ho costruito il sito. Guarda i lavori veri, poi scrivimi per il tuo.',
    wa: 'Ciao Cristian, ho visto i lavori e vorrei qualcosa per la mia attività.',
    briciole: [['Home', '/'], ['Lavori', '/lavori']],
    corpo: `${testata([['Home', '/'], ['Lavori', '/lavori']], 'Lavori consegnati', 'Ognuno è un’attività vera, con un problema da risolvere.')}
<section class="sez sez-larga">
<ul class="insegne insegne-grandi">
${visibili.map(insegna).join('\n')}
</ul>
${contatto('Ciao Cristian, ho visto i lavori e vorrei qualcosa per la mia attività.', 'Il prossimo può essere il tuo')}
</section>`
};

const singoli = visibili.map((l) => {
    const percorso = [['Home', '/'], ['Lavori', '/lavori'], [l.nome, `/lavori/${l.slug}`]];
    const wa = `Ciao Cristian, ho visto il lavoro per ${l.nome} e vorrei qualcosa per la mia attività.`;
    const schermate = l.schermate
        ? `<div class="schermate">
${immagine(l.schermate.desktop, `Il sito di ${l.nome} su computer`, 1440, 900, true)}
${immagine(l.schermate.mobile, `Il sito di ${l.nome} su telefono`, 390, 844)}
</div>`
        : spazioFoto(`schermate desktop e mobile di ${l.nome}`);
    return {
        url: `/lavori/${l.slug}`,
        title: l.title,
        description: l.description,
        wa,
        briciole: percorso,
        corpo: `${testata(percorso, l.nome, `${l.mestiere} · ${l.citta}`)}
${sezione('Il problema', `<p>${l.problema}</p>`)}
${sezione('Cosa ho fatto', `<p>${l.fatto}</p>
${l.live ? `<p><a class="link-forte" href="${l.live}" rel="noopener">Apri il sito di ${l.nome}</a></p>` : (PRODUZIONE ? '' : `<p>${da('indirizzo del sito live')}</p>`)}
${schermate}
${contatto(wa)}`)}`
    };
});

const chiSono = {
    url: '/chi-sono',
    title: 'Web designer a Forlimpopoli: chi sono | Zaira Officina',
    description: 'Sono Cristian Vitali. Lavoro nella meccanica e costruisco siti con lo stesso metodo. Ti seguo io, dall’inizio in poi.',
    wa: WA_CHI,
    briciole: [['Home', '/'], ['Chi sono', '/chi-sono']],
    corpo: `${testata([['Home', '/'], ['Chi sono', '/chi-sono']], 'Una persona, non un’agenzia.')}
${sezione('Mi chiamo Cristian', `${spazioFoto('tu al lavoro', 'slot-ritratto')}
<p>Lavoro nella meccanica, dove ogni misura conta e ogni pezzo deve funzionare. Porto lo stesso metodo nel digitale: costruisco siti e strumenti per chi, come me, conosce il valore del lavoro fatto bene.</p>
<p>Zaira Officina è il mio laboratorio digitale, a Forlimpopoli. Quando mi affidi un progetto parli con me, dal primo incontro alla pubblicazione e per le modifiche che vengono dopo. Niente intermediari: una persona, un progetto, un rapporto diretto.</p>
${contatto(WA_CHI, 'Scrivimi')}`)}
${sezione('Come lavoro', `<p>Prima ascolto: che mestiere fai, chi ti cerca, dove perdi tempo. Poi costruisco solo quello che serve e te lo faccio provare sul telefono. Il prezzo e i limiti li leggi prima di cominciare.</p>
<p><a class="link-forte" href="/listino">Leggi prezzi e limiti</a></p>`)}
${sezione('Dove', `<p>Sono a Forlimpopoli. Ricevo su appuntamento, oppure passo da te.</p>
${contatto(WA_CHI, 'Passa a trovarmi: scrivimi')}`)}`
};

const contatti = {
    url: '/contatti',
    title: 'Contatti: sito web a Forlimpopoli | Zaira Officina',
    description: 'Scrivimi su WhatsApp, chiama o lascia un recapito: ti richiamo entro 24 ore lavorative. A Forlimpopoli o da te.',
    wa: WA_CHI,
    briciole: [['Home', '/'], ['Contatti', '/contatti']],
    corpo: `${testata([['Home', '/'], ['Contatti', '/contatti']], 'Passa a trovarmi, o ti chiamo io.')}
${sezione('Scrivimi o chiama', `<p>${bottoneWa(WA_CHI)}</p>
<dl class="recapiti">
<dt>Telefono</dt><dd><a href="tel:${SITO.telefonoLink}" data-evento="telefono">${SITO.telefono}</a></dd>
<dt>Email</dt><dd><a href="mailto:${SITO.email}">${SITO.email}</a></dd>
<dt>Instagram</dt><dd><a href="${SITO.instagram}" rel="noopener">${SITO.instagramNome}</a></dd>
<dt>Dove</dt><dd>${SITO.comune} (${SITO.provincia}), su appuntamento</dd>
</dl>`)}
${sezione('Lasciami un recapito', modulo(WA_CHI))}`
};

const check = {
    url: '/check-google',
    title: 'Google Business Profile a Forlì: check gratuito | Zaira',
    description: 'Ti dico gratis cosa vede un cliente quando ti cerca su Google a Forlì e dintorni. Scrivimi su WhatsApp.',
    wa: WA_CHECK,
    briciole: [['Home', '/'], ['Check su Google', '/check-google']],
    corpo: `${testata([['Home', '/'], ['Check su Google', '/check-google']], 'Cosa vede chi ti cerca su Google?', 'Te lo dico gratis. Cerco la tua attività come farebbe un cliente e ti scrivo cosa ho trovato.')}
${sezione('Cosa guardo', `<p>Se compari, se orari e telefono sono giusti, che foto si vedono, cosa dicono le recensioni del tuo profilo Google Business e dove porta il collegamento al sito.</p>`)}
${sezione('Cosa ricevi', `<p>Poche righe su WhatsApp: cosa va, cosa no e da dove partire. ${da('entro quanti giorni')}</p>
<p>Il posizionamento su Google non lo può promettere nessuno. Qui controlli cosa trova il cliente.</p>
<p>${bottoneWa(WA_CHECK, 'Chiedi il check su WhatsApp')}</p>`)}`
};

const bolle = visibili.find((l) => l.slug === 'le-bolle');
const ig = {
    url: '/ig',
    robots: 'noindex, follow',
    title: 'Check gratuito su Google | Zaira Officina',
    description: 'Ti dico gratis cosa vede un cliente quando ti cerca su Google. Scrivimi su WhatsApp.',
    wa: WA_IG,
    corpo: `<section class="hero">
<h1 class="claim">
<span class="riga"><span>Ogni mestiere</span></span>
<span class="riga"><span>ha il suo</span></span>
<span class="riga"><span>digitale.</span></span>
</h1>
<p class="sotto">Ti dico gratis cosa vede un cliente quando ti cerca su Google.</p>
<p class="azioni">${bottoneWa(WA_IG, 'Chiedi il check su WhatsApp')}</p>
</section>
${sezione('Un lavoro vero', `<p class="insegna-nome">${bolle.nome}</p>
<p class="etichetta">${bolle.mestiere} · ${bolle.citta}</p>
<p>Ricerca tra oltre 200 profumi, filtri per categoria e ordine su WhatsApp.</p>
<p><a class="link-forte" href="/lavori/le-bolle">Guarda il lavoro per Le Bolle</a></p>`)}
${sezione('Cosa offro', `<dl class="listino-breve">
<dt>Zaira One</dt><dd class="prezzo">149 € il primo anno, poi 99 €/anno</dd>
<dt>Sito Attivo</dt><dd class="prezzo">149 € + 49 €/mese, minimo 12 mesi</dd>
<dt>Sito Studio</dt><dd class="prezzo">${da('prezzo')}</dd>
</dl>
<p><a class="link-forte" href="/listino">Guarda cosa comprende il listino</a></p>`)}
${sezione('Tre domande', `${faq([
        ['Quanto costa?', `Zaira One 149 € il primo anno. Sito Attivo 149 € più 49 € al mese. Sito Studio: ${da('prezzo')}.`],
        ['Quanto ci vuole?', 'Zaira One entro 3 giorni lavorativi, Sito Attivo di solito da 3 a 7, contati da quando ho i materiali.'],
        ['Di chi è il sito?', 'Contenuti e dominio sono tuoi. Puoi scegliere di riscattare il sito: è un’opzione, non include hosting né assistenza.']
    ])}
<p>${bottoneWa(WA_IG, 'Chiedi il check su WhatsApp')}</p>`)}`
};

const legale = (url, titolo, title, description, corpo, etichetta = titolo) => ({
    url,
    robots: 'noindex, follow',
    title,
    description,
    wa: 'Ciao Cristian, ho una domanda sui documenti del sito.',
    briciole: [['Home', '/'], [etichetta, url]],
    corpo: `${testata([['Home', '/'], [etichetta, url]], titolo)}
<article class="testo-legale">
${corpo}
</article>`
});

const leggi = (nome) => readFileSync(new URL(`../legal/${nome}.html`, import.meta.url), 'utf8');

const privacy = legale('/privacy', 'Privacy', 'Informativa privacy | Zaira Officina',
    'Come vengono trattati i dati di chi visita il sito o mi contatta.', leggi('privacy').replace('<!--VERIFICA-->', dv('testo dell’informativa')));
const cookie = legale('/cookie', 'Cookie', 'Cookie e memoria del browser | Zaira Officina',
    'Cosa salva il sito nel tuo browser.', leggi('cookie').replace('<!--VERIFICA-->', dv('testo sui cookie')));
const termini = legale('/termini-sito-attivo', 'Termini Sito Attivo', 'Termini e condizioni Sito Attivo | Zaira Officina',
    'Termini e condizioni del servizio Sito Attivo.', leggi('termini-sito-attivo'));
const fornitura = legale('/condizioni-fornitura', 'Condizioni di fornitura', 'Condizioni di fornitura | Zaira Officina',
    'Condizioni per i siti a pagamento unico già venduti.', leggi('condizioni-fornitura'));

const nonTrovata = {
    url: '/404',
    robots: 'noindex, follow',
    title: 'Pagina non trovata | Zaira Officina',
    description: 'La pagina non esiste o è stata spostata.',
    wa: 'Ciao Cristian, cercavo una pagina sul tuo sito e non l’ho trovata.',
    corpo: `<header class="testata">
<h1>Questa porta non c’è.</h1>
<p class="sotto">La pagina è stata spostata o l’indirizzo è sbagliato.</p>
<ul class="vie">
<li><a class="link-forte" href="/">Torna alla home</a></li>
<li><a class="link-forte" href="/lavori">Guarda i lavori</a></li>
<li><a class="link-forte" href="/listino">Leggi il listino</a></li>
</ul>
<p>${bottoneWa('Ciao Cristian, cercavo una pagina sul tuo sito e non l’ho trovata.')}</p>
</header>`
};

export default [elenco, ...singoli, chiSono, contatti, check, ig, privacy, cookie, termini, fornitura, nonTrovata];
