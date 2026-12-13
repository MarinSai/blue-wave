import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { LANGUES } from './src/textes.js';
const langue = process.env.VITE_LANGUE || 'fr';
// titre et langue du document, propres à chaque version
const entete = () => ({
  name: 'entete',
  transformIndexHtml: (html) => html.replace('<html lang="fr">', `<html lang="${langue}">`).replace('%TITRE%', LANGUES[langue].titre)
});
export default defineConfig({
  plugins: [svelte(), viteSingleFile(), entete()],
  build: { outDir: 'dist-' + langue, target: 'es2019', cssCodeSplit: false, assetsInlineLimit: 100000000 }
});
