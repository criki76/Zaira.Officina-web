/* src/js/main.js — header, barra mobile, misurazione, modulo. Nessuna libreria. */
(() => {
    const alta = document.querySelector('.barra-alta');
    const barraWa = document.querySelector('.barra-wa');
    const scorri = () => {
        alta.classList.toggle('piena', scrollY > 8);
        barraWa.classList.toggle('visibile', scrollY > 240);
    };
    addEventListener('scroll', scorri, { passive: true });
    scorri();

    // ── Misurazione ────────────────────────────────────────────────────────
    const provenienza = () => {
        const q = new URLSearchParams(location.search);
        const utm = {};
        for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
            if (q.has(k)) utm[k] = q.get(k).slice(0, 60);
        }
        try {
            if (Object.keys(utm).length) sessionStorage.setItem('utm', JSON.stringify(utm));
            return { pagina: location.pathname, ...JSON.parse(sessionStorage.getItem('utm') || '{}') };
        } catch {
            return { pagina: location.pathname, ...utm };
        }
    };
    provenienza();

    const traccia = (evento) => {
        const dati = provenienza();
        // PUNTO DI INTEGRAZIONE STATISTICHE (senza cookie di profilazione).
        // Scelto il servizio, inviare qui `evento` e `dati`.
        dispatchEvent(new CustomEvent('zaira:evento', { detail: { evento, ...dati } }));
    };
    document.addEventListener('click', (e) => {
        const link = e.target.closest('[data-evento]');
        if (link) traccia(link.dataset.evento);
    });

    // ── Modulo contatti ────────────────────────────────────────────────────
    const modulo = document.querySelector('[data-modulo]');
    if (!modulo) return;
    modulo.elements.inizio.value = Date.now();
    const esito = modulo.querySelector('.esito');
    const bottone = modulo.querySelector('[type="submit"]');
    const errore = 'Il messaggio non è partito. Riprova, oppure scrivimi su WhatsApp.';

    modulo.addEventListener('submit', async (e) => {
        e.preventDefault();
        bottone.disabled = true;
        esito.textContent = 'Invio in corso…';
        try {
            const risposta = await fetch(modulo.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...Object.fromEntries(new FormData(modulo)), provenienza: provenienza() }),
                signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
            });
            const dati = await risposta.json();
            if (!risposta.ok) throw new Error(dati.errore || errore);
            traccia('form');
            modulo.reset();
            modulo.elements.inizio.value = Date.now();
            esito.textContent = 'Ricevuto. Ti richiamo entro 24 ore lavorative.';
        } catch (err) {
            esito.textContent = err.message && err.name === 'Error' ? err.message : errore;
        }
        bottone.disabled = false;
        esito.scrollIntoView({ block: 'nearest' });
    });
})();
