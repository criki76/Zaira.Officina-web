// functions/api/contatti.js — adattatore Cloudflare Pages.
import { gestisci } from '../../server/contatti.js';

export const onRequestPost = ({ request, env }) => gestisci(request, env);
