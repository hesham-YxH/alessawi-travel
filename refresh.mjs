// Puts the words that are published right now into the site's files: the page title and description that Google and WhatsApp read,
// and the copy of the content that the page falls back on when the database cannot be reached. Runs on every publish and once a day.
import { readFileSync, writeFileSync } from 'node:fs';
const { api, key } = JSON.parse(readFileSync('site.json', 'utf8')), esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
let data = null; for (let i = 0; i < 4 && !data; i++) { try { const r = await fetch(`${api}/rest/v1/site_content?select=data&id=eq.1`, { headers: { apikey: key }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error('HTTP ' + r.status); data = (await r.json())[0]?.data ?? null; } catch (err) { console.log('try', i + 1, String(err)); await new Promise((r) => setTimeout(r, 8000)); } }
if (!data?.meta || !data.apply?.steps?.length) { console.log('::warning::The database did not answer, so the saved copy of the words stays as it was.'); process.exit(process.env.GITHUB_EVENT_NAME === 'schedule' ? 1 : 0); } // on the daily run this sends an email: the database may be paused
writeFileSync('public/content.json', JSON.stringify(data));
let page = readFileSync('public/index.html', 'utf8'); const title = esc(data.meta.title), about = esc(data.meta.description), put = (re, v) => { if (!re.test(page)) throw new Error('not found: ' + re); page = page.replace(re, (_, a, z) => a + v + z); };
if (title) { put(/(<title>)[^<]*(<\/title>)/, title); put(/(<meta property="og:title" content=")[^"]*(">)/, title); } if (about) { put(/(<meta name="description" content=")[^"]*(">)/, about); put(/(<meta property="og:description" content=")[^"]*(">)/, about); }
writeFileSync('public/index.html', page); console.log('refreshed:', data.meta.title);
