// strumenti/server.mjs — anteprima locale di dist/ con URL pulite, redirect e modulo (invio finto).
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { gestisci } from '../server/contatti.js';
import { REDIRECT } from '../src/redirect.mjs';

const TIPI = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml',
    '.txt': 'text/plain', '.webmanifest': 'application/manifest+json'
};
const finto = async () => new Response('{}', { status: 200 });

createServer(async (req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (pathname === '/api/contatti' && req.method === 'POST') {
        let corpo = '';
        for await (const pezzo of req) corpo += pezzo;
        const r = await gestisci(new Request('http://localhost/api/contatti', { method: 'POST', body: corpo }), { RESEND_API_KEY: 'finta' }, finto);
        res.writeHead(r.status, { 'Content-Type': 'application/json' });
        return res.end(await r.text());
    }
    const salto = REDIRECT.find(([da]) => da === pathname);
    if (salto) {
        res.writeHead(301, { Location: salto[1] });
        return res.end();
    }
    const base = join('dist', normalize(pathname));
    const file = [base, `${base}.html`, join(base, 'index.html')].find((f) => existsSync(f) && statSync(f).isFile());
    const scelto = file || 'dist/404.html';
    res.writeHead(file ? 200 : 404, { 'Content-Type': TIPI[extname(scelto)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(readFileSync(scelto));
}).listen(Number(process.env.PORT) || 4327);
