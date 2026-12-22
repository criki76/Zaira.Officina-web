// src/pagine/principali.mjs — home, attività, studi, listino.
import { LAVORI } from '../lavori.mjs';
import {
    PRODUZIONE, daCompletare as da, daVerificare as dv, bottoneWa, contatto, testata, sezione,
    spazioFoto, insegna, faq, modulo
} from '../parti.mjs';

const visibili = LAVORI.filter((l) => !(PRODUZIONE && l.bozza));
const trova = (slug) => visibili.find((l) => l.slug === slug);
const insegne = (slugs) => `<ul class="insegne">
${slugs.map(trova).filter(Boolean).map(insegna).join('\n')}
</ul>`;

const WA_HOME = 'Ciao Cristian, ho visto il sito e vorrei parlarti della mia attività.';
const WA_ATT = 'Ciao Cristian, ho un’attività e vorrei informazioni per il sito.';
const WA_STUDI = 'Ciao Cristian, ho uno studio e vorrei informazioni...';
const WA_LIST = 'Ciao Cristian, ho guardato il listino e vorrei capire quale proposta fa per me.';

export const FAQ_HOME = [
    ['Quanto costa?', `Zaira One 149 € il primo anno. Sito Attivo 149 € di attivazione più 49 € al mese: 737 € il primo anno. Sito Studio: ${da('prezzo')}.`],
    ['Quanto ci vuole?', `Zaira One: online entro 3 giorni lavorativi da quando ho i materiali. Sito Attivo: di solito da 3 a 7 giorni lavorativi dai materiali. Sito Studio: ${da('tempi')}.`],
    ['Cosa devo darti?', 'Logo se ce l’hai, foto, orari, recapiti e le informazioni su quello che fai. Sui testi ci lavoriamo insieme.'],
    ['Cosa comprendono le modifiche?', 'In Sito Attivo fino a 2 ore al mese su testi, immagini, recapiti e orari già presenti. Pagine e funzioni nuove hanno un preventivo a parte.'],
    ['Di chi è il sito?', 'I testi, le foto e il logo che mi dai restano tuoi. Il dominio è intestato a te. Se vuoi, puoi riscattare il sito: 240 € dopo 12 mesi, 120 € dopo 24, 0 € dopo 36. È una tua scelta, non succede da solo, e il riscatto non include hosting né assistenza.'],
    ['Cosa succede se smetto di pagare?', 'Nei primi 12 mesi i canoni restano dovuti. Con 10 giorni di ritardo posso sospendere assistenza e modifiche, dopo 30 il sito può andare offline. Dopo il primo anno disdici con 30 giorni di preavviso e ricevi i file, un backup, la guida al trasloco e 30 minuti di aiuto.']
];

const bolle = trova('le-bolle');

const home = {
    url: '/',
    title: 'Siti web a Forlì e Forlimpopoli | Zaira Officina',
    description: 'Faccio siti e strumenti digitali per botteghe, locali e professionisti di Forlì-Cesena. Parli sempre con me. Scrivimi su WhatsApp.',
    wa: WA_HOME,
    faq: FAQ_HOME,
    corpo: `<section class="hero">
<h1 class="claim">
<span class="riga"><span>Ogni mestiere</span></span>
<span class="riga"><span>ha il suo</span></span>
<span class="riga"><span>digitale.</span></span>
</h1>
<p class="sotto">Siti e strumenti su misura per botteghe, locali e professionisti.</p>
<p class="azioni">
${bottoneWa(WA_HOME)}
<a class="link-forte" href="#lavori">Guarda i lavori</a>
</p>
</section>

<section class="sez" id="lavori">
<h2>Lavori veri. Attività vere.</h2>
<div class="corpo">
<p class="insegna-nome">${bolle.nome}</p>
<p class="etichetta">${bolle.mestiere} · ${bolle.citta}</p>
<dl class="caso">
<dt>Il problema</dt>
<dd>Centinaia di fragranze sfuse e nessun posto online dove cercarle. ${dv('problema di partenza')}</dd>
<dt>Cosa ho fatto</dt>
<dd>Un sito con la ricerca tra oltre 200 profumi, i filtri per categoria e l’ordine su WhatsApp.</dd>
</dl>
${spazioFoto('schermata di Le Bolle')}
<p><a class="link-forte" href="/lavori">Guarda tutti i lavori consegnati</a></p>
${contatto(WA_HOME, 'Ne parliamo su WhatsApp')}
</div>
</section>

<section class="sez porte-sez">
<h2>Qual è il tuo mestiere?</h2>
<div class="porte">
<a class="porta" href="/attivita">
<span class="porta-titolo">Hai un’attività?</span>
<span>Negozio, locale, bottega, officina. Chi ti cerca deve trovarti, capire cosa fai e scriverti.</span>
<span class="porta-vai">Per le attività</span>
</a>
<a class="porta" href="/studi">
<span class="porta-titolo">Sei un professionista o uno studio?</span>
<span>Servizi spiegati con chiarezza, profili, richiesta di appuntamento.</span>
<span class="porta-vai">Per gli studi</span>
</a>
</div>
</section>

${sezione('Gli strumenti che costruisco', `<dl class="listino-breve">
<dt>Zaira One</dt>
<dd>La tua pagina, con il QR da mettere sul banco. <span class="prezzo">149 € il primo anno, poi 99 €/anno</span></dd>
<dt>Sito Attivo</dt>
<dd>Il sito che seguo io, mese per mese. <span class="prezzo">149 € di attivazione + 49 €/mese, minimo 12 mesi</span></dd>
<dt>Sito Studio</dt>
<dd>Per chi deve spiegare bene cosa fa. <span class="prezzo">${da('prezzo')}</span></dd>
</dl>
<p><a class="link-forte" href="/listino">Guarda il listino completo</a></p>
${contatto(WA_LIST)}`)}

${sezione('Dal primo incontro al sito online', `<ol class="passi">
<li>
<h3>Ci sentiamo</h3>
<p>Mi racconti il lavoro che fai e cosa ti fa perdere tempo o clienti.</p>
</li>
<li>
<h3>Bozza in pochi giorni</h3>
<p>La guardi dal telefono e mi dici cosa cambiare.</p>
</li>
<li>
<h3>Online e seguito</h3>
<p>Pubblico il sito e resto io quello da chiamare.</p>
</li>
</ol>
<p class="nota">Contratto chiaro. Modelli per i documenti privacy, da far verificare al tuo consulente. Un solo referente.</p>
${contatto(WA_HOME, 'Iniziamo dal primo passo')}`)}

${sezione('Dietro Zaira ci sono io', `${spazioFoto('tu al lavoro', 'slot-ritratto')}
<p>Lavoro nella meccanica, dove ogni misura conta e ogni pezzo deve funzionare. Porto lo stesso metodo nel digitale: costruisco siti e strumenti per chi, come me, conosce il valore del lavoro fatto bene.</p>
<p>Mi chiamo Cristian e Zaira Officina è il mio laboratorio digitale, a Forlimpopoli. Quando mi affidi un progetto parli con me, dal primo incontro alla pubblicazione e per le modifiche che vengono dopo. Niente intermediari: una persona, un progetto, un rapporto diretto.</p>
<p><a class="link-forte" href="/chi-sono">Come lavoro</a></p>
${contatto(WA_HOME, 'Scrivimi')}`)}

${sezione('Quello che vuoi sapere', `${faq(FAQ_HOME)}
${contatto(WA_HOME, 'Hai un’altra domanda? Scrivimi')}`)}

${sezione('Parliamo della tua attività', `<p>${bottoneWa(WA_HOME)}</p>
<p>Oppure lasciami un recapito.</p>
${modulo(WA_HOME)}`)}`
};

const attivita = {
    url: '/attivita',
    title: 'Siti web per negozi e artigiani a Forlì | Zaira Officina',
    description: 'Fatti trovare su Google e ricevi richieste. Siti per negozi, locali e artigiani di Forlì-Cesena, con prezzi scritti. Scrivimi.',
    wa: WA_ATT,
    briciole: [['Home', '/'], ['Attività', '/attivita']],
    corpo: `${testata([['Home', '/'], ['Attività', '/attivita']], 'Chi ti cerca deve trovarti.', 'Per negozi, locali e artigiani di Forlimpopoli, Forlì, Cesena e dintorni.')}
${sezione('Quello che succede ogni giorno', `<p>Ti cercano su Google e trovano orari vecchi. Ti chiamano mentre hai le mani occupate. Ti chiedono cento volte la stessa cosa.</p>
<p>Parto da qui: cosa deve vedere chi ti cerca e cosa deve poter fare subito.</p>
<p><a class="link-forte" href="/check-google">Controlla cosa trova su Google chi ti cerca</a></p>
${contatto(WA_ATT)}`)}
${sezione('Zaira One', `<p>La tua pagina con foto, testi, orari e i pulsanti per chiamarti, scriverti su WhatsApp, trovarti su Maps e seguirti. In più il QR da stampare, in PNG e SVG.</p>
<p class="prezzo">149 € il primo anno, poi 99 € l’anno.</p>
<p>Online entro 3 giorni lavorativi da quando ho i materiali.</p>
<p><a class="link-forte" href="/listino">Limiti e rinnovo di Zaira One</a></p>
${contatto('Ciao Cristian, vorrei informazioni su Zaira One per la mia attività.')}`)}
${sezione('Sito Attivo', `<p>Fino a 5 pagine o sezioni, dominio, hosting, assistenza e 2 ore di modifiche al mese.</p>
<p class="prezzo">149 € di attivazione + 49 € al mese.</p>
<p>Minimo 12 mesi: 737 € il primo anno. Se vuoi, puoi riscattare il sito: dopo 36 mesi il riscatto costa 0 €. Non è automatico e non include hosting né assistenza.</p>
<p><a class="link-forte" href="/listino">Vedi cosa comprende Sito Attivo</a></p>
${contatto('Ciao Cristian, vorrei informazioni su Sito Attivo per la mia attività.')}`)}
${sezione('Lavori per attività come la tua', `${insegne(['le-bolle', 'oasi-del-capello', 'piz-stop', 'meccanica-futura'])}
${contatto(WA_ATT)}`)}`
};

const studi = {
    url: '/studi',
    classe: 'studi',
    title: 'Sito per studio medico Forlì-Cesena | Zaira Officina',
    description: 'Siti per studi, terapisti e professionisti: servizi, profili, richiesta di appuntamento e testi informativi. Parliamone.',
    wa: WA_STUDI,
    briciole: [['Home', '/'], ['Studi', '/studi']],
    corpo: `${testata([['Home', '/'], ['Studi', '/studi']], 'Chiarezza, prima di tutto.', 'Siti per studi, terapisti, professioni sanitarie e studi professionali di Forlì-Cesena.')}
${sezione('Chi arriva deve capire', `<p>Di cosa ti occupi, chi lo riceverà, dove sei e come chiedere un appuntamento.</p>
${contatto(WA_STUDI)}`)}
${sezione('Sito Studio', `<p>Tutto quello che c’è in Sito Attivo, più:</p>
<ul>
<li>pagine per servizi e specialità</li>
<li>profili dei professionisti</li>
<li>richiesta di appuntamento, senza agenda online</li>
<li>privacy curata con attenzione, con testi da far verificare al tuo consulente</li>
<li>testi informativi, non promozionali</li>
</ul>
<p class="prezzo">${da('prezzo Sito Studio')}</p>
${contatto(WA_STUDI)}`)}
${sezione('I contenuti', `<p>Imposto i testi per una comunicazione informativa, come richiesto alle professioni sanitarie. La verifica finale spetta a te o al tuo Ordine. ${dv('formula sui contenuti sanitari')}</p>`)}
${sezione('Lavori', `${insegne(['spazio-sei-terapie', 'asd-zenith'])}
${contatto(WA_STUDI)}`)}`
};

const riga = (voce, a, b, c) => `<tr>
<th scope="row">${voce}</th>
<td data-col="Zaira One">${a}</td>
<td data-col="Sito Attivo">${b}</td>
<td data-col="Sito Studio">${c}</td>
</tr>`;

// La sezione "Su misura" è separata: un domani diventa la pagina /su-misura.
export const suMisura = sezione('Su misura', `<p>Quando un sito non basta, costruisco lo strumento che ti manca. Il gestionale con scadenziario che uso per il mio lavoro l’ho fatto io. ${dv('gestionale e scadenziario')}</p>
${contatto('Ciao Cristian, c’è una cosa che mi fa perdere tempo e vorrei raccontartela.', 'Raccontami cosa ti fa perdere tempo')}`);

const listino = {
    url: '/listino',
    title: 'Listino siti web a Forlì e Cesena | Zaira Officina',
    description: 'Cosa costa, cosa comprende e cosa no: Zaira One, Sito Attivo e Sito Studio. Guarda il listino e scrivimi su WhatsApp.',
    wa: WA_LIST,
    briciole: [['Home', '/'], ['Listino', '/listino']],
    corpo: `${testata([['Home', '/'], ['Listino', '/listino']], 'Listino', 'Prezzi scritti, con quello che c’è e quello che non c’è. Regime forfettario: IVA non applicata.')}
<section class="sez sez-larga">
<h2>Le tre proposte</h2>
<table class="tabella">
<thead>
<tr>
<td></td>
<th scope="col">Zaira One</th>
<th scope="col">Sito Attivo</th>
<th scope="col">Sito Studio</th>
</tr>
</thead>
<tbody>
${riga('Prezzo', '149 € il primo anno, poi 99 €/anno', '149 € + 49 €/mese', `${da('attivazione')} € + ${da('canone')} €/mese`)}
${riga('Durata', '1 anno, rinnovabile', 'minimo 12 mesi', 'minimo 12 mesi')}
${riga('Pagine', 'una', 'fino a 5 pagine o sezioni', `pagine: ${da('numero')}, profili: ${da('numero')}`)}
${riga('Comprende', 'pagina da modello, foto, testi, orari, pulsanti (chiama, WhatsApp, Maps, social), QR in PNG e SVG', 'dominio .it, hosting, SSL, manutenzione, backup, assistenza su WhatsApp o email', 'tutto Sito Attivo, più servizi, profili e richiesta di appuntamento')}
${riga('Modifiche', 'dati aggiornati via WhatsApp entro 2 giorni lavorativi', '2 ore al mese', `${da('ore')} al mese, non cumulabili`)}
${riga('Non comprende', 'modifiche di layout', 'e-commerce e pagamenti, aree riservate, prenotazioni avanzate, gestionali e automazioni, integrazioni non concordate', 'gli stessi limiti di Sito Attivo, niente agenda online')}
</tbody>
</table>
${contatto(WA_LIST)}
</section>
${sezione('Se non rinnovi Zaira One', `<p>La pagina si disattiva. Per 30 giorni il QR porta al profilo Instagram della tua attività, poi smette di funzionare. Se il QR è sul banco, in vetrina o sui biglietti, tienine conto.</p>`)}
${sezione('I limiti di Sito Attivo', `<p>Le 2 ore coprono testi, immagini, recapiti e orari di contenuti già presenti. Nuove pagine, nuove funzioni e rifacimenti hanno un preventivo, da approvare per iscritto.</p>
<p>Dal 13° mese: un controllo SEO ogni tre mesi e precedenza sulle richieste.</p>
<p><a class="link-forte" href="/termini-sito-attivo">Leggi i termini di Sito Attivo</a></p>`)}
${sezione('Di chi è cosa', `<p>Contenuti: tuoi. Dominio: intestato a te, lo gestisco io. Hosting: incluso finché dura l’abbonamento. File del sito: li ricevi con il riscatto o con l’exit kit alla disdetta.</p>
<p>Il riscatto è un’opzione che scegli tu, non è automatico e <strong>non include hosting né assistenza</strong>.</p>
<dl class="riscatto">
<dt>Dopo 12 mesi</dt><dd>240 € (360 € meno 120 € di credito)</dd>
<dt>Dopo 24 mesi</dt><dd>120 €</dd>
<dt>Dopo 36 mesi</dt><dd>0 €</dd>
</dl>
<p>Con 36 mesi di Sito Attivo paghi in tutto 1.913 €.</p>
<p>Se interrompi nei primi 12 mesi, i canoni fino al dodicesimo restano dovuti. Con 10 giorni di ritardo posso sospendere l’assistenza, dopo 30 il sito può andare offline.</p>
${contatto(WA_LIST)}`)}
${suMisura}`
};

export default [home, attivita, studi, listino];
