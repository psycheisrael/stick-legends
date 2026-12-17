// Builds the Android app's web folder (www/) from index.html.
// The app copy loads its font from inside the app so it works offline,
// and adds the Android back button, haptics and background pausing.
import {readFileSync, writeFileSync, mkdirSync, copyFileSync} from 'node:fs';

let html = readFileSync('index.html', 'utf8');
const before = html.length;
html = html.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?/g, '');
if (html.length === before) throw new Error('Google Fonts link not found in index.html');

const font = `<style>@font-face{font-family:'Press Start 2P';font-style:normal;font-weight:400;font-display:block;src:url(fonts/press-start-2p.woff2) format('woff2')}</style>\n`;
html = html.replace('<style>', font + '<style>');

const glue = `<script>
(function(){
 var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
 var App=C.Plugins.App;
 var fs=document.getElementById('fs');if(fs)fs.style.display='none';
 function key(code){dispatchEvent(new KeyboardEvent('keydown',{code:code,key:code}));setTimeout(function(){dispatchEvent(new KeyboardEvent('keyup',{code:code,key:code}))},80)}
 App.addListener('backButton',function(){
  if(scene===Title){App.exitApp();return}
  key('Escape');
 });
 App.addListener('pause',function(){
  try{if(scene&&scene.f&&scene.state==='fight'&&!scene.paused)scene.paused=true}catch(e){}
  try{if(typeof AC!=='undefined'&&AC)AC.suspend()}catch(e){}
 });
 App.addListener('resume',function(){try{if(typeof AC!=='undefined'&&AC)AC.resume()}catch(e){}});
})();
</script>
`;
html = html.replace('</body>', glue + '</body>');

mkdirSync('www/fonts', {recursive: true});
copyFileSync('node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2', 'www/fonts/press-start-2p.woff2');
writeFileSync('www/index.html', html);
copyFileSync('fb.js', 'www/fb.js');
console.log('www/ built');
