// Après `ng build` : crée une copie de index.html pour chaque route de
// l'application (realisations/, realisations/<slug>/, autorisation-enseigne/) ainsi qu'un 404.html.
// L'hébergement Hostinger sert des fichiers statiques et régénère son propre
// .htaccess à chaque déploiement : sans ces copies, un lien direct ou un
// rafraîchissement sur /realisations/... renvoie une erreur 404.
import { copyFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const outDir = 'dist';
const index = join(outDir, 'index.html');
if (!existsSync(index)) {
  console.error(`spa-routes : ${index} introuvable, lancez d'abord ng build.`);
  process.exit(1);
}

const data = readFileSync('src/app/components/portfolio/portfolio-data.ts', 'utf8');
const slugs = [...data.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
if (slugs.length === 0) {
  console.error('spa-routes : aucun slug trouvé dans portfolio-data.ts.');
  process.exit(1);
}

const routes = ['realisations', 'autorisation-enseigne', ...slugs.map(s => `realisations/${s}`)];
for (const route of routes) {
  const dir = join(outDir, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, join(dir, 'index.html'));
}
copyFileSync(index, join(outDir, '404.html'));
console.log(`spa-routes : ${routes.length} routes + 404.html générés.`);
