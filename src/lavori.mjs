// src/lavori.mjs — i lavori consegnati.
// bozza: true  = visibile solo in anteprima, mai in produzione.
// schermate    = { desktop: 'nome-desktop', mobile: 'nome-mobile' } (file .avif e .webp in static/img)
import { daCompletare as da, daVerificare as dv } from './parti.mjs';

export const LAVORI = [
    {
        slug: 'le-bolle',
        nome: 'Le Bolle',
        mestiere: 'Negozio sfuso',
        citta: 'Forlimpopoli',
        title: 'Le Bolle, negozio sfuso a Forlimpopoli | Zaira Officina',
        description: 'Il sito di Le Bolle: ricerca tra le fragranze sfuse e ordini su WhatsApp. Guarda com’è fatto e scrivimi.',
        problema: `Detersivi, cosmetici e profumi alla spina, senza una presenza online. Con oltre 200 fragranze, scegliere a voce richiede tempo. ${dv('problema di partenza')}`,
        fatto: 'Il sito da zero, la ricerca tra i profumi mentre scrivi, i filtri per categoria e l’ordine su WhatsApp.',
        live: null,
        schermate: null
    },
    {
        slug: 'asd-zenith',
        nome: 'ASD Zenith',
        mestiere: 'Pilates, yoga e functional',
        citta: 'Forlì',
        title: 'ASD Zenith, pilates e yoga a Forlì | Zaira Officina',
        description: 'Il sito di ASD Zenith: corsi, orari, istruttrici e contatto su WhatsApp. Guarda il lavoro consegnato.',
        problema: `Nessun sito dove vedere corsi e orari. ${dv('problema di partenza')}`,
        fatto: 'Pagine dei corsi, orario settimanale, istruttrici, domande frequenti e contatto su WhatsApp.',
        live: null,
        schermate: null
    },
    {
        slug: 'oasi-del-capello',
        nome: 'L’Oasi del Capello',
        mestiere: 'Parrucchiera',
        citta: 'Bertinoro',
        title: 'L’Oasi del Capello, Bertinoro | Zaira Officina',
        description: 'Il sito di una parrucchiera a Panighina di Bertinoro: lavori prima e dopo, servizi e contatto. Guardalo.',
        problema: da('problema di partenza'),
        fatto: `Ho riscritto l’apertura, messo in mostra i lavori prima e dopo e dato ai servizi una pagina loro. ${dv('cosa ho fatto')}`,
        live: null,
        schermate: null
    },
    {
        slug: 'spazio-sei-terapie',
        bozza: true,
        nome: 'Spazio Séi Terapie',
        mestiere: 'Studio di terapiste',
        citta: 'Forlì',
        title: 'Spazio Séi Terapie, studio a Forlì | Zaira Officina',
        description: 'Il sito di uno studio di terapiste a Forlì: chi sono, cosa fanno, come contattarle. Guarda il lavoro.',
        problema: da('problema di partenza'),
        fatto: da('cosa ho fatto'),
        live: null,
        schermate: null
    },
    {
        slug: 'meccanica-futura',
        bozza: true,
        nome: 'Meccanica Futura',
        mestiere: da('mestiere'),
        citta: 'Forlì',
        title: 'Meccanica Futura, Forlì | Zaira Officina',
        description: 'Il sito di Meccanica Futura, a Forlì. Guarda il lavoro consegnato.',
        problema: da('problema di partenza'),
        fatto: da('cosa ho fatto'),
        live: null,
        schermate: null
    },
    {
        slug: 'piz-stop',
        bozza: true,
        nome: 'Piz Stop',
        mestiere: da('mestiere'),
        citta: 'Forlì',
        title: 'Piz Stop, Forlì | Zaira Officina',
        description: 'Il sito di Piz Stop, a Forlì. Guarda il lavoro consegnato.',
        problema: da('problema di partenza'),
        fatto: da('cosa ho fatto'),
        live: null,
        schermate: null
    }
];
