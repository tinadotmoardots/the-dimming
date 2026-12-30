/* Builds a single-file copy of the game: node tools/build-standalone.cjs [output.html] */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const swap=(html,tag,replacement)=>{if(!html.includes(tag))throw new Error('Missing '+tag);return html.replace(tag,()=>replacement);};
let html=read('index.html');
html=swap(html,'<link rel="stylesheet" href="styles.css">','<style>\n'+read('styles.css')+'\n</style>');
html=swap(html,'<script defer src="src/game.js"></script>','');
html=swap(html,'<script defer src="src/scenes.js"></script>','');
html=swap(html,'<script defer src="src/ui.js"></script>','');
html=swap(html,'</body>','<script>\n'+read('src/game.js')+'\n</script>\n<script>\n'+read('src/scenes.js')+'\n</script>\n<script>\n'+read('src/ui.js')+'\n</script>\n</body>');
const out=process.argv[2]||path.join(root,'the-dimming-play.html');
fs.writeFileSync(out,html);console.log('Wrote '+out);
