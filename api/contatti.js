// api/contatti.js — adattatore Vercel.
import { gestisci } from '../server/contatti.js';

export async function POST(richiesta) {
    return gestisci(richiesta, process.env);
}
