// Bundles the Firebase SDK into fb.js, which the game loads only when you go online.
import {build} from 'esbuild';
await build({entryPoints: ['scripts/fb-entry.js'], bundle: true, minify: true, format: 'iife', target: 'es2019', outfile: 'fb.js', legalComments: 'none'});
console.log('fb.js built');
