// Kopiuje web-appkę (nauka.html i jej pliki) z katalogu strony do android-app/www.
// Uruchom: npm run web   (albo npm run sync, które od razu kopiuje też do projektu Androida)
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(app, '..');
const www = join(app, 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });

const files = [
  'nauka.html', 'nauka-config.js', 'nauka-wiedza.js',
  'nauka-questions.json', 'nauka-training.json', 'nauka-levels.json', 'nauka-clues.json',
  'regulamin.html', 'prywatnosc.html', 'style.css',
];
for (const f of files) cpSync(join(site, f), join(www, f));
cpSync(join(site, 'nauka'), join(www, 'nauka'), { recursive: true });
// Lokalne biblioteki i czcionki strony (jeśli są), np. vendor/supabase-js-*.js i fonts/.
for (const d of ['vendor', 'fonts']) if (existsSync(join(site, d))) cpSync(join(site, d), join(www, d), { recursive: true });
mkdirSync(join(www, 'img'), { recursive: true });
for (const f of ['logo.png', 'favicon.png', 'hero.png']) cpSync(join(site, 'img', f), join(www, 'img', f));
if (existsSync(join(site, 'img', 'q'))) cpSync(join(site, 'img', 'q'), join(www, 'img', 'q'), { recursive: true });

// Biblioteka Supabase lokalnie zamiast z CDN, żeby aplikacja startowała bez internetu.
cpSync(join(app, 'node_modules/@supabase/supabase-js/dist/umd/supabase.js'), join(www, 'supabase.min.js'));
let html = readFileSync(join(www, 'nauka.html'), 'utf8');
html = html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@[^"]+"><\/script>/, '<script src="supabase.min.js"></script>');
if (!html.includes('src="supabase.min.js"') && !/src="vendor\/supabase-js[^"]*"/.test(html)) throw new Error('Nie znaleziono skryptu Supabase w nauka.html');
writeFileSync(join(www, 'nauka.html'), html);
writeFileSync(join(www, 'index.html'), html); // Capacitor startuje od index.html
console.log('Skopiowano web-appkę do', www);
