/* Writes the base picture of every scene, to attach to ChatGPT with its prompt in docs/image-prompts.md.
   node tools/export-scene-bases.cjs          writes docs/scene-bases/<file>-day-base.svg (no dependencies)
   node tools/export-scene-bases.cjs --png    also writes 1536 x 1024 PNG files; needs Playwright with Chromium installed
   A base shows a new game: the fixed place and the things the player starts with, with no labels, people or plants. */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const G=require(path.join(root,'src/game.js')),S=require(path.join(root,'src/scenes.js'));
const out=path.join(root,'docs/scene-bases');fs.mkdirSync(out,{recursive:true});
const state=G.initialState(0),files={};
for(const scene of S.list(G)){const file=S.fileOf(scene);if(files[file])continue;files[file]=S.svg(G,{...state,location:scene.startsWith('home-')?'home':scene},scene,{mode:'base'});fs.writeFileSync(path.join(out,file+'-day-base.svg'),files[file]);}
console.log(`Wrote ${Object.keys(files).length} SVG files to docs/scene-bases`);
if(process.argv.includes('--png'))(async()=>{
  const {chromium}=require('playwright'),browser=await chromium.launch(),page=await browser.newPage({viewport:{width:1536,height:1024}});
  for(const [file,svg] of Object.entries(files)){await page.setContent(`<body style="margin:0">${svg}</body>`);await page.screenshot({path:path.join(out,file+'-day-base.png')});}
  await browser.close();console.log(`Wrote ${Object.keys(files).length} PNG files`);
})();
