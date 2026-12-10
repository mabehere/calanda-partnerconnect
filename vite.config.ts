import {existsSync} from 'node:fs';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Der Prototyp ist eine eigene Seite (public/prototype/index.html) und wird nicht verändert.
// Fehlt die Datei beim Build, bleiben die Knöpfe «Prototyp öffnen» deaktiviert.
const hasPrototype = existsSync('public/prototype/index.html');

export default defineConfig({
  plugins: [react()],
  define: {__HAS_PROTOTYPE__: JSON.stringify(hasPrototype)},
  server: {port: 5173, strictPort: true},
});
