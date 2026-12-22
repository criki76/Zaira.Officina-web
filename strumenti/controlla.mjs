// strumenti/controlla.mjs — controlli su dist/ (lanciare dopo la build).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { REDIRECT } from '../src/redirect.mjs';

const errori = [];
const file = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('google'));
const esiste = (u) => u === '/' || ['', '.html'].some((e) => existsSync(`dist${u}${e}`) && (e || /\.\w+$/.test(u)));
const titoli = new Map();

for (const f of file) {
    const h = readFileSync(`dist/${f}`, 'utf8');
    const uno = (re) => h.match(re)?.[1];
    const titolo = uno(/<title>(.*?)<\/title>/);
    const desc = uno(/name="description" content="(.*?)"/);
    if (titoli.has(titolo)) errori.push(`${f}: title doppio con ${titoli.get(titolo)}`);
    titoli.set(titolo, f);
    if (!titolo || titolo.length > 62) errori.push(`${f}: title ${titolo?.length}`);
    if (!desc || desc.length > 158) errori.push(`${f}: description ${desc?.length}`);
    if ((h.match(/<h1[ >]/g) || []).length !== 1) errori.push(`${f}: H1 non unico`);
    if (/ style=|<style/.test(h)) errori.push(`${f}: CSS inline`);
    try {
        JSON.parse(uno(/ld\+json">(.*?)<\/script>/s));
    } catch {
        errori.push(`${f}: JSON-LD non valido`);
    }
    for (const [, url] of h.matchAll(/(?:href|src|action)="(\/[^"#?]*)/g)) {
        if (url !== '/api/contatti' && !esiste(url)) errori.push(`${f}: link rotto ${url}`);
    }
    const aperti = [...h.matchAll(/<(\/?)(main|header|footer|section|article|nav|div|ul|ol|li|dl|p|a|form|table|tr|td|th|details|h1|h2|h3|span|mark)\b[^>]*>/g)];
    const pila = [];
    for (const [, chiude, tag] of aperti) {
        if (!chiude) pila.push(tag);
        else if (pila.pop() !== tag) { errori.push(`${f}: annidamento errato vicino a </${tag}>`); break; }
    }
}
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects;
if (JSON.stringify(vercel.map((r) => [r.source, r.destination])) !== JSON.stringify(REDIRECT)) errori.push('vercel.json: redirect non allineati');
for (const [, a] of REDIRECT) if (!esiste(a)) errori.push(`redirect verso pagina assente: ${a}`);

console.log(`${file.length} pagine controllate, ${errori.length} errori`);
errori.forEach((e) => console.log(`  ${e}`));
process.exit(errori.length ? 1 : 0);
