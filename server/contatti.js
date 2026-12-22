// server/contatti.js — logica del modulo, uguale per ogni hosting (Request → Response).
// Variabili d'ambiente: RESEND_API_KEY, CONTACT_EMAIL, CONTACT_FROM (facoltativa).
const FINESTRA = 10 * 60 * 1000;
const MASSIMO = 5;
// Limite in memoria: vale per singola istanza. Per un limite rigido usare la regola del firewall dell'hosting.
const tentativi = new Map();

const rispondi = (stato, corpo) => new Response(JSON.stringify(corpo), {
    status: stato,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});
const pulisci = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function troppi(ip, ora) {
    const recenti = (tentativi.get(ip) || []).filter((t) => ora - t < FINESTRA);
    recenti.push(ora);
    tentativi.set(ip, recenti);
    if (tentativi.size > 1000) tentativi.delete(tentativi.keys().next().value);
    return recenti.length > MASSIMO;
}

export async function gestisci(richiesta, env, invia = fetch) {
    let dati;
    try {
        const testo = await richiesta.text();
        if (testo.length > 5000) return rispondi(413, { errore: 'Messaggio troppo lungo.' });
        dati = JSON.parse(testo);
    } catch {
        return rispondi(400, { errore: 'Richiesta non valida.' });
    }
    if (!dati || typeof dati !== 'object') return rispondi(400, { errore: 'Richiesta non valida.' });

    // Antispam: campo trappola e tempo minimo di compilazione. Ai robot si risponde "ok".
    const ora = Date.now();
    const inizio = Number(dati.inizio);
    if (dati.sito_web) return rispondi(200, { ok: true });
    if (!inizio || ora - inizio < 3000) return rispondi(400, { errore: 'Invio troppo veloce. Aspetta un momento e riprova.' });

    const ip = (richiesta.headers.get('cf-connecting-ip') || richiesta.headers.get('x-forwarded-for') || 'ignoto').split(',')[0].trim();
    if (troppi(ip, ora)) return rispondi(429, { errore: 'Troppi invii. Scrivimi su WhatsApp.' });

    const nome = pulisci(dati.nome, 60);
    const attivita = pulisci(dati.attivita, 80);
    const telefono = pulisci(dati.telefono, 20);
    const messaggio = pulisci(dati.messaggio, 1000);
    if (nome.length < 2 || attivita.length < 2 || !/^\+?[0-9 ]{6,20}$/.test(telefono)) {
        return rispondi(422, { errore: 'Controlla nome, attività e telefono.' });
    }

    if (!env.RESEND_API_KEY) return rispondi(503, { errore: 'Modulo non ancora attivo. Scrivimi su WhatsApp.' });

    const p = dati.provenienza || {};
    const provenienza = ['pagina', 'utm_source', 'utm_medium', 'utm_campaign']
        .filter((k) => p[k]).map((k) => `${k}: ${pulisci(p[k], 60)}`).join('\n');

    try {
        const r = await invia('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${env.RESEND_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: env.CONTACT_FROM || 'Zaira Officina <noreply@zairaofficina.it>',
                to: [env.CONTACT_EMAIL || 'info@zairaofficina.it'],
                subject: `Richiamare ${nome} (${attivita})`.replace(/[\r\n]+/g, ' '),
                text: `Nome: ${nome}\nAttività: ${attivita}\nTelefono: ${telefono}\n\n${messaggio}\n\n${provenienza}`
            })
        });
        if (!r.ok) {
            console.error('Resend', r.status);
            return rispondi(502, { errore: 'Il messaggio non è partito. Scrivimi su WhatsApp.' });
        }
    } catch (err) {
        console.error('Resend', err.name);
        return rispondi(502, { errore: 'Il messaggio non è partito. Scrivimi su WhatsApp.' });
    }
    return rispondi(200, { ok: true });
}
