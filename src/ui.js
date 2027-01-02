/* Browser presentation and persistence. All gameplay mutations go through apply(). */
(() => {
  'use strict';
  const warning=document.getElementById('startup-warning');
  try {
  const G=window.Dimming, KEY='the-dimming.save.v1', $=id=>document.getElementById(id);
  const S=window.DimmingScenes;
  if(!G||!S)throw new Error('Game rules did not load. Keep the project files together.');
  const newSeed=()=>Math.floor(Math.random()*4294967296);
  let state=G.initialState(newSeed()), storageWarning='';
  function showSave(message, error=false){$('save-status').textContent=message;$('save-status').classList.toggle('error',error);}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageWarning='';showSave('Saved');}catch(e){storageWarning='Local saving unavailable — export your save';showSave(storageWarning,true);}}
  function feedback(message,error=false){for(const id of ['feedback','modal-feedback']){const n=$(id);if(!n)continue;n.textContent=message;n.classList.toggle('error',error);}}
  function dispatch(action){const result=G.apply(state,action);if(!result.ok){feedback(result.message,true);return;}state=result.state;persist();render();feedback(result.message);}
  function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function button(text,cls,action,detail){const b=element('button',cls);b.type='button';b.append(element('span','',text));if(detail)b.append(element('span','cost',detail));b.addEventListener('click',()=>dispatch(action));return b;}
  function travelButton(to,label,cls='secondary'){const b=button(label,cls,{type:'travel',to});b.addEventListener('click',()=>{if(bookOpen||mapOpen){bookOpen=false;mapOpen=false;render();}});return b;}
  let selectedPlot=0, selectedPlant=Object.keys(G.PLANTS)[0];
  // Scenes (0.9). The room being looked at is a view, not a rule: it decides which of the cottage's things are on screen.
  let room='main';const pictures={};
  // A painted picture is optional. If pictures/<scene>-day.png (or -night.png) sits beside the game it is shown; otherwise the diagram is.
  function pictureFor(scene,night){const base='pictures/'+S.fileOf(scene);for(const name of night?[base+'-night.png',base+'-day.png']:[base+'-day.png']){if(pictures[name]===undefined){pictures[name]=false;const img=new Image();img.onload=()=>{pictures[name]=true;renderScene();};img.onerror=()=>{};img.src=name;}if(pictures[name])return name;}return '';}
  function plotClick(index){const plot=state.garden.plots[index],status=G.plotStatus(state,plot);selectedPlot=index;if(!plot)dispatch({type:'plant',plot:index,plant:selectedPlant});else if(status==='Ready')dispatch({type:'harvest',plot:index});else{renderGarden();$('garden-panel').scrollIntoView({block:'nearest',behavior:'smooth'});}}
  function hotspot(kind,arg){
    if(kind==='exit')dispatch({type:'travel',to:arg});
    else if(kind==='room'){room=arg;render();}
    else if(kind==='activity')dispatch({type:'activity',id:arg});
    else if(kind==='talk'&&arg===G.SELL.buyer){modal={kind:'dell'};renderModal();}
    else if(kind==='talk')dispatch({type:'talk',person:arg});
    else if(kind==='do')dispatch({type:arg});
    else if(kind==='pet')dispatch({type:'pet',animal:arg});
    else if(kind==='say')feedback(arg);
    else if(kind==='bed')goToBed();
    else if(kind==='orders'||kind==='rack'||kind==='mortar'||kind==='mailbox'){modal={kind};renderModal();}
    else if(kind==='order'){modal={kind,id:Number(arg)};renderModal();}
    else if(kind==='fish'){modal={kind,spot:Number(arg)};renderModal();}
    else if(kind==='plot')plotClick(Number(arg));
    else if(kind==='book'||kind==='cookbook'){bookKind=kind==='book'?'family':'cook';bookOpen=true;mapOpen=false;render();}
    else if(kind==='cook'){modal={kind,tool:arg};renderModal();}
    else if(kind==='board'){modal={kind,item:null};renderModal();}
    else if(kind==='panel'){const p=$(arg);if(p&&!p.hidden){p.scrollIntoView({block:'nearest',behavior:'smooth'});p.classList.remove('flash');void p.offsetWidth;p.classList.add('flash');}}
  }
  // Pop ups (creator, after 0.9): the order box, a request pinned on the hearth, the drying rack, the mortar, and the bed's question.
  let modal=null;
  // Which book the book page shows (0.12): the family recipe book or the cookbook.
  let bookKind='family';
  function closeModal(){modal=null;renderModal();}
  function goToBed(){const why=G.available(state,{type:'sleep'});if(why){feedback(why,true);return;}if(G.tasksLeft(state).length){modal={kind:'bed'};renderModal();}else dispatch({type:'sleep'});}
  // Each item is a small shape (creator, after 0.9). From 0.10 the shape and the colour come from the item's record; only the outlines live here.
  const ITEM_IDS=Object.keys(G.ITEMS);
  const SHAPES={seed:'M16 8 a8 8 0 1 0 0.01 0 z',leaf:'M16 29 C3 21 5 6 16 3 C27 6 29 21 16 29 Z',root:'M9 5 h14 l-7 24 z',mushroom:'M3 17 a13 11 0 0 1 26 0 z M13 17 h6 v11 h-6 z',potion:'M13 3 h6 v8 l7 12 a3 3 0 0 1 -3 5 h-14 a3 3 0 0 1 -3 -5 l7 -12 z',dust:'M16 4 l10 6 v12 l-10 6 l-10 -6 v-12 z',cutting:'M15 29 v-12 l-8 -10 M16 17 l9 -11 M15 22 l8 -4',ground:'M3 27 Q16 2 29 27 Z',
    egg:'M16 3 C23 3 27 13 27 19 a11 10 0 0 1 -22 0 C5 13 9 3 16 3 Z',jug:'M8 5 h12 v5 q4 2 4 6 v10 a3 3 0 0 1 -3 3 h-12 a3 3 0 0 1 -3 -3 v-10 q0 -4 2 -6 z M24 14 h4 v9 h-4',wedge:'M3 25 L26 7 L29 25 Z',pot:'M10 5 h12 v5 q6 4 6 10 q0 8 -12 8 q-12 0 -12 -8 q0 -6 6 -10 z',
    sack:'M11 3 h10 l-2 6 q9 5 8 13 q-1 7 -11 7 q-10 0 -11 -7 q-1 -8 8 -13 z',bulb:'M16 30 q-11 0 -11 -9 q0 -8 9 -11 q1 -4 -2 -7 h8 q-3 3 -2 7 q9 3 9 11 q0 9 -11 9 z',meat:'M4 13 q0 -9 12 -9 q12 0 12 9 q0 8 -8 10 l-4 7 l-4 -7 q-8 -2 -8 -10 z',spice:'M16 3 l11 13 l-11 13 l-11 -13 z',
    blade:'M5 27 L22 4 q5 6 3 12 L13 29 z M5 27 l-3 3',cask:'M9 4 h14 q5 12 0 24 h-14 q-5 -12 0 -24 z M6 12 h20 M6 20 h20',rod:'M4 29 L27 3 l2 2 L7 30 z',hook:'M19 3 v15 a7 7 0 1 1 -12 -4 l3 3 a3 3 0 1 0 5 1 v-15 z',tool:'M14 12 h4 v18 h-4 z M6 4 h20 v8 h-20 z',candle:'M12 12 h8 v17 h-8 z M16 3 q4 4 0 8 q-4 -4 0 -8 z',
    fish:'M3 16 q9 -10 19 0 l7 -6 v12 l-7 -6 q-10 10 -19 0 z',flower:'M16 12 a4 4 0 1 1 0.01 0 z M22 16 a4 4 0 1 1 0.01 0 z M16 22 a4 4 0 1 1 0.01 0 z M10 16 a4 4 0 1 1 0.01 0 z M16 22 v8',worm:'M5 22 q4 -12 9 -4 q4 7 8 -2 q2 -6 6 -5 l1 3 q-3 0 -4 4 q-5 12 -12 2 q-3 -5 -5 3 z'};
  function itemIcon(id){const it=G.ITEMS[id],open=it.shape==='cutting',root=svg('svg',{viewBox:'0 0 32 32',class:'item-icon','aria-hidden':'true'});svg('path',{d:SHAPES[it.shape],fill:open?'none':it.color,stroke:open?it.color:'#1d2027','stroke-width':open?3:1.5,'stroke-linecap':'round','stroke-dasharray':it.tags.includes('dried')?'3 2':'none'},root);return root;}
  function itemTile(id,usable,action,note){const name=G.ITEMS[id].name+(note?' · '+note:''),b=element('button','item-tile'+(usable?' usable':''));b.type='button';b.title=name;b.setAttribute('aria-label',`${name}, ${state.inventory[id]} held${usable?', can be used here':''}`);b.append(itemIcon(id),element('span','item-count',String(state.inventory[id])));if(usable)b.addEventListener('click',()=>dispatch(action));else b.setAttribute('aria-disabled','true');return b;}
  function orderCard(o){
    const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.CUSTOMERS[o.customer].name),element('span','',G.isLove(o)?'Whatever it costs':coins(o.reward)));
    box.append(line,element('span','',`${o.quantity} × ${lower(o.item)}`));const note=G.orderNote(o);if(note)box.append(element('span','muted',note));box.append(element('span','muted',`${state.inventory[o.item]} held`));const gain=G.CUSTOMERS[o.customer].people?` · +${G.orderFriendship(o)} friendship`:'';
    if(o.status==='open')box.append(checkedButton('Accept',{type:'acceptOrder',id:o.id},'Pin it on the hearth'));
    else{const action={type:'fulfillOrder',id:o.id},why=G.available(state,action);box.append(checkedButton('Fulfill',action,why||`+${coins(o.reward)}${gain}`));}
    box.append(checkedButton('Decline',{type:'declineOrder',id:o.id}));return box;
  }
  // Selling to Dell (creator, after 0.9): what the player carries, as shapes; what he will buy is highlighted. His receipt and the coins come the next morning.
  let sellAll=false;
  function receiptCard(title,lines){const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',title),element('span','',coins(lines.reduce((sum,l)=>sum+l.coins,0))));box.append(line);for(const l of lines)box.append(element('span','muted',`${l.quantity} × ${lower(l.item)} · ${coins(l.coins)}`));return box;}
  function dellBox(box){
    const who=G.SELL.buyer,held=ITEM_IDS.filter(id=>state.inventory[id]>0);
    box.append(element('p','muted',`Pays half the listed price · receipt and coins by post tomorrow`));
    const mode=element('button','secondary',sellAll?'Selling all of a kind':'Selling one at a time');mode.type='button';mode.setAttribute('aria-pressed',String(sellAll));mode.addEventListener('click',()=>{sellAll=!sellAll;renderModal();});box.append(mode);
    if(!held.length)box.append(element('p','muted','You are not carrying anything.'));
    const grid=element('div','item-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Inventory');
    for(const id of held){const quantity=sellAll?state.inventory[id]:1,action={type:'sell',item:id,quantity},sold=state.sales.find(l=>l.item===id),gain=G.ITEMS[id].value?G.dellPays(id,(sold?sold.quantity:0)+quantity)-(sold?sold.coins:0):0;grid.append(itemTile(id,!G.available(state,action),action,G.ITEMS[id].value?`${coins(gain)} for ${quantity}`:'not wanted'));}
    box.append(grid);
    if(state.sales.length)box.append(receiptCard('Sold today',state.sales));
    const talk={type:'talk',person:who};box.append(checkedButton(`Talk with ${G.PEOPLE[who].name}`,talk,G.available(state,talk)||`Friendship ${state.relationships[who]}`));
  }
  function renderModal(){
    const wrap=$('modal'),box=$('modal-box');
    if(modal&&(state.party||(modal.kind==='dell'?!G.dellHere(state):state.location!==(modal.kind==='mailbox'?'town':modal.kind==='fish'?'river':'home'))))modal=null;
    if(modal&&modal.kind==='fish'&&!G.fishLeft(state).some(f=>f.spot===modal.spot))modal=null;
    if(modal&&modal.kind==='order'&&!G.pendingOrders(state).some(o=>o.id===modal.id&&o.status==='accepted'))modal=null;
    wrap.hidden=!modal;box.replaceChildren();if(!modal)return;
    const title={dell:G.PEOPLE[G.SELL.buyer].name,mailbox:'Mailbox',orders:'Order box',order:'Request on the hearth',rack:'Drying rack',mortar:'Mortar and pestle',bed:'Go to bed now?',fish:'Cast a line',board:'Cutting board',cook:modal.kind==='cook'?G.KITCHEN.tools[modal.tool].name:''}[modal.kind],heading=element('div','section-heading'),h=element('h2','',title),close=element('button','secondary',modal.kind==='bed'?'Stay up':'Close');h.id='modal-title';close.type='button';close.addEventListener('click',closeModal);heading.append(h,close);box.append(heading);
    if(modal.kind==='mailbox')box.append(mailboxBox());
    else if(modal.kind==='dell')dellBox(box);
    else if(modal.kind==='orders'){const open=G.pendingOrders(state).filter(o=>o.status==='open'),pinned=G.pendingOrders(state).length-open.length;box.append(element('p','muted',`${G.boxCount(state)} / ${G.ORDERS.capacity} requests · ${pinned} on the hearth`));if(!open.length)box.append(element('p','muted','The box is empty.'));const grid=element('div','workbench');for(const o of open)grid.append(orderCard(o));if(state.receipt)grid.append(receiptCard(`${G.PEOPLE[G.SELL.buyer].name}’s receipt · ${dayLabel(state.receipt.day)}`,state.receipt.lines));box.append(grid);}
    else if(modal.kind==='fish'){const f=G.fishLeft(state).find(x=>x.spot===modal.spot),F=G.FISHING;
      box.append(element('p','',`A ${f.size} fish holds in the current.`),element('p','muted',`Each cast uses one bait · −${F.cost} energy`));
      const missing=[F.rod,F.hook].filter(id=>!state.inventory[id]).map(id=>G.ITEMS[id].name.toLowerCase());if(missing.length)box.append(element('p','muted',`You need ${missing.join(' and ')}.`));
      for(const id of Object.keys(F.bait))box.append(checkedButton(`Bait with ${G.ITEMS[id].name.toLowerCase()}`,{type:'fish',spot:modal.spot,bait:id},`${state.inventory[id]} held`));}
    else if(modal.kind==='cook'){const list=Object.keys(G.COOKBOOK).filter(id=>G.COOKBOOK[id].tool===modal.tool);box.append(element('p','muted',`−${G.KITCHEN.cookCost} energy · each dish makes ${G.KITCHEN.serves} meals`));for(const id of list)box.append(recipeRow(id));}
    else if(modal.kind==='board')boardBox(box);
    else if(modal.kind==='order')box.append(orderCard(G.pendingOrders(state).find(o=>o.id===modal.id)));
    else if(modal.kind==='bed'){box.append(element('p','','The rest of the day will be skipped. Still to do today:'));const list=element('ul','task-list');for(const t of G.tasksLeft(state))list.append(element('li','',t));box.append(list);const go=element('button','primary');go.type='button';go.append(element('span','','Go to bed'),element('span','cost','Next day'));go.addEventListener('click',()=>{modal=null;dispatch({type:'sleep'});});box.append(go);}
    else{
      const pid=modal.kind==='rack'?'dry':'grind',p=G.PROCESSES[pid],held=ITEM_IDS.filter(id=>state.inventory[id]>0);
      box.append(element('p','muted',p.overnight?`${Object.values(state.rack).reduce((a,b)=>a+b,0)} / ${p.capacity} drying · ready after a night · −${p.cost} energy each`:`−${p.cost} energy each`));
      if(!held.length)box.append(element('p','muted','You are not carrying anything.'));
      const grid=element('div','item-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Inventory');
      for(const id of held)grid.append(itemTile(id,Object.prototype.hasOwnProperty.call(p.outputs,id),{type:'process',process:pid,item:id}));box.append(grid);
      box.append(element('p','muted',`Highlighted items can be ${p.overnight?'hung to dry':'ground'}. Click one to ${p.overnight?'hang':'grind'} it.`));
    }
    const note=element('p','feedback');note.id='modal-feedback';note.setAttribute('role','status');box.append(note);
    if(!box.contains(document.activeElement))close.focus();
  }
  // Cooking (0.12). A recipe's row is the same in the cookbook and at the tool: what it needs, what is missing, and the button.
  function recipeRow(id){
    const r=G.COOKBOOK[id],tool=G.KITCHEN.tools[r.tool],missing=r.needs.filter(n=>!state.inventory[n]).map(lower),row=element('div','book-recipe'),text=element('p','book-row'),action={type:'cook',recipe:id},why=G.available(state,action);
    text.append(element('strong','',r.name),element('small','muted',`${r.title} · ${tool.name.toLowerCase()}`),element('span','',r.needs.map((n,i)=>i?lower(n):G.ITEMS[n].name).join(', ')),element('small',missing.length?'muted':'ready',missing.length?`Need ${missing.join(', ')}`:'Have the ingredients'));
    row.append(text,checkedButton(tool.verb[0].toUpperCase()+tool.verb.slice(1),action,why||`−${G.KITCHEN.cookCost} energy · ${G.KITCHEN.serves} meals`));return row;
  }
  // The cutting board (creator D-107): choose what goes on the board, see it up close, and click the knife to cut it.
  function boardBox(box){
    const K=G.KITCHEN,held=Object.keys(G.CUTS).filter(id=>state.inventory[id]>0);
    if(modal.item&&!state.inventory[modal.item])modal.item=null;
    const missing=[K.board,K.knife].filter(id=>!state.inventory[id]).map(lower);if(missing.length)box.append(element('p','muted',`You need a ${missing.join(' and a ')}.`));
    if(!modal.item){
      box.append(element('p','muted',held.length?'Choose what to put on the board.':'You hold nothing that is cut on the board.'));
      const grid=element('div','item-grid');for(const id of held){const b=element('button','item-tile usable');b.type='button';b.title=G.ITEMS[id].name;b.setAttribute('aria-label',`${G.ITEMS[id].name}, ${state.inventory[id]} held. Put on the board`);b.append(itemIcon(id),element('span','item-count',String(state.inventory[id])));b.addEventListener('click',()=>{modal.item=id;renderModal();});grid.append(b);}
      if(held.length)box.append(grid);
    }else{
      const id=modal.item,it=G.ITEMS[id],out=G.CUTS[id].item,action={type:'cut',item:id},why=G.available(state,action),view=svg('svg',{viewBox:'0 0 360 210',class:'board-view',role:'group','aria-label':`${it.name} on the cutting board`});
      svg('rect',{x:20,y:30,width:250,height:160,rx:10,fill:'#a8845a',stroke:'#78542a','stroke-width':3},view);for(const y of [70,110,150])svg('path',{d:`M34 ${y} q110 -10 222 0`,fill:'none',stroke:'#8f6c44','stroke-width':1.5},view);
      svg('path',{d:SHAPES[it.shape],fill:it.color,stroke:'#1d2027','stroke-width':.5,transform:'translate(81 46) scale(4)'},view);
      const knife=svg('g',{class:'hot knife'+(why?' off':''),tabindex:0,role:'button','aria-label':why?`Knife. ${why}`:`Knife: cut the ${lower(id)}`},view);svg('title',{},knife,why||'Cut');
      svg('rect',{x:280,y:20,width:70,height:180,fill:'transparent',class:'hit'},knife);svg('path',{d:'M306 30 q22 40 14 96 h-14 z',fill:'#aab0bb',stroke:'#e6e3dc','stroke-width':1.5},knife);svg('rect',{x:304,y:126,width:18,height:62,rx:5,fill:'#6b5a3a',stroke:'#8c7a58'},knife);
      const cut=()=>{if(!why)dispatch(action);else feedback(why,true);};knife.addEventListener('click',cut);knife.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cut();}});
      box.append(view,element('p','muted',`${it.name} · ${state.inventory[id]} held · ${G.ITEMS[out].name.toLowerCase()} ${state.inventory[out]} · click the knife to cut · −${K.cutCost} energy`));
      const off=element('button','secondary','Take it off the board');off.type='button';off.addEventListener('click',()=>{modal.item=null;renderModal();});box.append(off);
    }
    for(const id of Object.keys(G.COOKBOOK).filter(id=>G.COOKBOOK[id].tool==='board'))box.append(recipeRow(id));
  }
  function renderScene(){
    if(state.party&&state.location==='home')room='main';
    const scene=S.sceneOf(state,room),night=state.phase===4,art=$('scene-art'),loc=G.locationInfo(state.location);
    art.innerHTML=S.svg(G,state,scene,{night,picture:pictureFor(scene,night)});art.classList.toggle('locked',!!state.party);
    for(const node of art.querySelectorAll('.hot')){const at=node.dataset.hot.indexOf(':'),kind=at<0?node.dataset.hot:node.dataset.hot.slice(0,at),arg=at<0?'':node.dataset.hot.slice(at+1),go=()=>hotspot(kind,arg);node.addEventListener('click',go);node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});}
    $('scene-title').textContent=S.title(G,scene);$('scene-description').textContent=night?loc.night:loc.day;
  }
  function saveSceneBase(){
    const scene=S.sceneOf(state,room),name=S.fileOf(scene)+'-day-base',source=S.svg(G,state,scene,{mode:'base'});
    const save=(blob,ext)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);feedback(`Saved ${name}${ext}.`);};
    const asSvg=()=>save(new Blob([source],{type:'image/svg+xml'}),'.svg'),img=new Image(),url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}));
    img.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=1024;canvas.getContext('2d').drawImage(img,0,0,1536,1024);canvas.toBlob(blob=>blob?save(blob,'.png'):asSvg(),'image/png');}catch(e){asSvg();}URL.revokeObjectURL(url);};
    img.onerror=()=>{URL.revokeObjectURL(url);asSvg();};img.src=url;
  }
  function checkedButton(text,action,detail){const b=button(text,'activity',action,detail),why=G.available(state,action);b.disabled=!!why;if(why)b.title=why;return b;}
  function renderGarden(){
    const panel=$('garden-panel');panel.hidden=state.location!=='garden';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Garden beds'),element('span','muted',`${state.garden.plots.filter(Boolean).length} / ${state.garden.plots.length} occupied`));panel.append(heading);
    const reserve=element('div','garden-reserve'),line=element('div','garden-line');line.append(element('strong','','Dust reserve'),element('span','',`${state.garden.dust} / ${G.GARDEN.dustDays} days`));const meter=element('progress');meter.max=G.GARDEN.dustDays;meter.value=state.garden.dust;meter.setAttribute('aria-label','Dust reserve');reserve.append(line,meter,checkedButton('Replenish Dust',{type:'replenishDust'},'1 Dust · −5 energy'));if(state.inventory.growthTonic||state.garden.tonic)reserve.append(checkedButton('Pour growth tonic',{type:'usePotion',item:'growthTonic'},state.garden.tonic?'Applied today':`${state.inventory.growthTonic} held`));{const ready=G.readyPlots(state).length;reserve.append(checkedButton('Harvest all ready plants',{type:'harvestAll'},ready?`${ready} ready · −${G.GARDEN.harvestCost} energy each`:'None ready'));}reserve.append(element('span','muted',state.weather==='rain'?'Watered by rain':state.completed.includes('water')?'Watered today':'Needs water'));if(state.greenhouse==='built')reserve.append(element('span','muted','Greenhouse · plants are safe from storms'));else if(state.weather==='storm')reserve.append(element('span','muted',`Storm tonight · each plant has a ${Math.round(G.WEATHER.stormDamage*100)}% chance of being destroyed`));panel.append(reserve);
    const seeds=element('div','seed-row');seeds.setAttribute('role','group');seeds.setAttribute('aria-label','Seeds');
    // Only the seeds being carried are offered, so the row stays short now that there are many plants.
    const sown=Object.keys(G.PLANTS).filter(id=>state.inventory[G.PLANTS[id].seed]>0);if(sown.length&&!sown.includes(selectedPlant))selectedPlant=sown[0];if(!sown.length)seeds.append(element('span','muted','You have no seeds. Petra sells them.'));
    for(const [id,p] of Object.entries(G.PLANTS)){if(!sown.includes(id))continue;const b=element('button','activity');b.type='button';b.setAttribute('aria-pressed',String(selectedPlant===id));b.append(element('span','',`${p.name} seeds`),element('span','cost',`${state.inventory[p.seed]} held · ${p.seasons.join(', ')}`));b.addEventListener('click',()=>{selectedPlant=id;renderGarden();});seeds.append(b);}
    panel.append(seeds);
    const beds=element('div','garden-beds');for(let i=0;i<G.GARDEN.beds;i++){
      const bed=element('section','garden-bed');bed.append(element('h3','',`Bed ${i+1}`));const spaces=element('div','garden-spaces');
      for(let j=0;j<G.GARDEN.spacesPerBed;j++){const index=i*G.GARDEN.spacesPerBed+j,plot=state.garden.plots[index],status=G.plotStatus(state,plot);const b=element('button',`plot ${status.toLowerCase().replaceAll(' ','-')}`);b.type='button';b.setAttribute('aria-pressed',String(selectedPlot===index));const does=!plot?`plant ${G.PLANTS[selectedPlant].name.toLowerCase()}`:status==='Ready'?'harvest':'show details';b.setAttribute('aria-label',`Bed ${i+1}, space ${j+1}: ${plot?G.PLANTS[plot.plant].name:'Empty'}, ${status}. Click to ${does}`);b.title=does[0].toUpperCase()+does.slice(1);b.append(element('span','plot-number',String(j+1)),element('span','plot-name',plot?G.PLANTS[plot.plant].name:'Empty'),element('span','plot-status',plot&&status==='Growing'?`${plot.progress}/${G.PLANTS[plot.plant].days} days`:status));b.addEventListener('click',()=>{selectedPlot=index;if(!plot)dispatch({type:'plant',plot:index,plant:selectedPlant});else if(status==='Ready')dispatch({type:'harvest',plot:index});else renderGarden();});spaces.append(b);}
      bed.append(spaces);beds.append(bed);
    }panel.append(beds);
    const plot=state.garden.plots[selectedPlot];if(!plot)return;
    const detail=element('div','plot-detail');detail.append(element('h3','',`Bed ${Math.floor(selectedPlot/G.GARDEN.spacesPerBed)+1} · Space ${selectedPlot%G.GARDEN.spacesPerBed+1}`));
    {const p=G.PLANTS[plot.plant];detail.append(element('p','',`${p.name} · ${G.plotStatus(state,plot)}`),element('p','muted',`Growth ${plot.progress}/${p.days} · ${p.seasons.join(', ')} · ${p.harvest.part}${p.harvest.regrow?' (regrows)':' (whole plant)'}`));if(plot.neglect&&!plot.dead)detail.append(element('p','muted',`Neglect: ${plot.neglect}/${G.GARDEN.neglectLimit} days`));if(!plot.dead){const action={type:'harvest',plot:selectedPlot};detail.append(checkedButton(`Harvest ${p.harvest.part}`,action,G.available(state,action)||`−${G.GARDEN.harvestCost} energy`));}const remove={type:'removePlant',plot:selectedPlot};const clear=checkedButton(plot.dead?'Clear dead plant':'Remove plant',remove,`−${G.GARDEN.removeCost} energy`);if(!plot.dead){const confirmButton=element('button','secondary','Remove plant');confirmButton.type='button';confirmButton.disabled=!!G.available(state,remove);confirmButton.addEventListener('click',()=>{confirmButton.replaceWith(clear);clear.querySelector('span').textContent='Confirm removal';});detail.append(confirmButton);}else detail.append(clear);}
    panel.append(detail);
  }
  const lower=id=>G.ITEMS[id].name.toLowerCase();
  let brewPick=['','',''];
  function pairNote(...ids){const key=G.pairKey(...ids);if(state.recipes.includes(key))return `Makes ${lower(G.brewResult(...ids).potion)}`;if(state.failures.includes(key))return 'Known to fail. '+G.hintText(...ids);return 'Untried';}
  function renderWorkbench(){
    const panel=$('workbench-panel');panel.hidden=state.location!=='home';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','',room==='main'?'Hearth':'Workbench'));panel.append(heading);
    const grid=element('div','workbench');
    // Only the equipment in the room being looked at is offered.
    for(const [pid,p] of Object.entries(G.PROCESSES)){
      if(G.roomOf(p.equipment)!==room)continue;
      const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.EQUIPMENT[p.equipment].name));
      if(p.overnight){const hung=Object.values(state.rack).reduce((a,b)=>a+b,0);line.append(element('span','',`${hung} / ${p.capacity} drying`));}
      box.append(line);
      if(!state.equipment.includes(p.equipment))box.append(element('p','muted','Not owned'));
      else{const can=Object.keys(p.outputs).filter(id=>state.inventory[id]>0);if(!can.length)box.append(element('p','muted',p.overnight?'Nothing held to dry':'Nothing held to grind'));for(const id of can){const action={type:'process',process:pid,item:id},why=G.available(state,action);box.append(checkedButton(`${p.name} ${lower(id)}`,action,why||`${state.inventory[id]} held · −${p.cost} energy`));}}
      if(p.overnight)box.append(element('span','muted','Ready after a night'));
      grid.append(box);
    }
    if(G.roomOf(G.BREW.equipment)!==room){panel.append(grid);panel.hidden=!grid.children.length;return;}
    const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.EQUIPMENT[G.BREW.equipment].name));box.append(line);
    const held=Object.keys(G.INGREDIENTS).filter(id=>state.inventory[id]>0);
    if(!state.equipment.includes(G.BREW.equipment))box.append(element('p','muted','Not owned'));
    else if(held.length<G.BREW_SIZE){const b=element('button','activity');b.type='button';b.disabled=true;b.append(element('span','','Brew'),element('span','cost','Needs three different dried or ground ingredients'));box.append(b);}
    else{
      // Three pickers. Each offers what is held and not chosen in another, so the three always differ.
      for(let i=0;i<G.BREW_SIZE;i++)if(!held.includes(brewPick[i])||brewPick.indexOf(brewPick[i])!==i)brewPick[i]=held.find(id=>!brewPick.includes(id));
      const pick=(i,label)=>{const select=element('select','seed-select');select.setAttribute('aria-label',label);for(const id of held){if(brewPick.includes(id)&&brewPick[i]!==id)continue;const opt=element('option','',`${G.ITEMS[id].name} (${state.inventory[id]})`);opt.value=id;select.append(opt);}select.value=brewPick[i];select.addEventListener('change',()=>{brewPick[i]=select.value;renderWorkbench();});return select;};
      box.append(pick(0,'First ingredient'),pick(1,'Second ingredient'),pick(2,'Third ingredient'),element('span','muted',pairNote(...brewPick)));
      const action={type:'brew',ingredients:[...brewPick]},why=G.available(state,action);box.append(checkedButton('Brew',action,why||`−${G.BREW.cost} energy`));
    }
    grid.append(box);panel.append(grid);
  }
  const coins=n=>`${n} coin${n===1?'':'s'}`;
  // 0.9.1 (creator): the order box is a pop up and accepted requests are pinned on the hearth, so the text section is gone.
  function renderOrders(){$('orders-panel').hidden=true;$('orders-panel').replaceChildren();}
  // Town map. Geometry lives here; names and details come from G.PLACES.
  const NS='http://www.w3.org/2000/svg';
  function svg(tag,attrs,parent,text){const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs||{}))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;}
  let selectedPlace='cottage',mapOpen=false;
  const HERE=new Proxy({},{get:(_,location)=>G.placeOf(location)});
  function renderMap(){
    const panel=$('map-page');panel.hidden=!mapOpen;panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Map'));const close=element('button','secondary','Close');close.type='button';close.addEventListener('click',()=>{mapOpen=false;render();});heading.append(close);panel.append(heading);
    const root=svg('svg',{viewBox:'0 0 900 620',class:'town-map',role:'group','aria-label':'Town map'});
    const place=id=>{const route=G.placeRoute(id),here=HERE[state.location]===id;const g=svg('g',{class:'place'+(selectedPlace===id?' selected':'')+(here?' here':'')+(route?'':' closed'),tabindex:'0',role:'button','aria-label':G.PLACES[id].name+(here?', you are here':route&&route!==state.location?`, go to ${G.locationInfo(route).name}`:''),'aria-pressed':String(selectedPlace===id)},root);const pick=()=>{selectedPlace=id;if(route&&route!==state.location){const why=G.available(state,{type:'travel',to:route});if(why){renderMap();feedback(why,true);return;}mapOpen=false;dispatch({type:'travel',to:route});return;}renderMap();const again=$('map-page').querySelector(`[data-place="${id}"]`);if(again)again.focus();};g.dataset.place=id;g.addEventListener('click',pick);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}});svg('title',{},g,G.PLACES[id].name);return g;};
    const label=(g,x,y,text,anchor='middle',cls='map-label')=>svg('text',{x,y,'text-anchor':anchor,class:cls},g,text);
    const building=(id,x,y,w,h,text,cls='building',lx,ly,anchor)=>{const g=place(id);svg('rect',{x,y,width:w,height:h,rx:3,class:cls},g);if(text)label(g,lx===undefined?x+w/2:lx,ly===undefined?y+h+13:ly,text,anchor);return g;};
    // Woods
    let g=place('woods');for(const [x,y,r] of [[40,355,22],[78,345,20],[118,352,22],[158,348,20],[30,395,22],[70,388,24],[112,392,22],[152,390,22],[190,372,18],[48,432,22],[90,430,22],[132,432,22],[172,425,20],[300,160,11],[322,150,10],[205,160,10]])svg('circle',{cx:x,cy:y,r,class:'tree'},g);label(g,100,398,'Woods');
    // Mountains, mine and hot springs
    g=place('mountains');for(const pts of ['10,152 62,48 118,152','70,152 150,18 232,152','168,152 212,82 258,152'])svg('polygon',{points:pts,class:'mountain'},g);for(const pts of ['50,72 62,48 75,74 62,68','134,45 150,18 167,46 150,38'])svg('polygon',{points:pts,class:'snow'},g);label(g,62,172,'Mountains');
    g=place('mine');svg('path',{d:'M96 150 v-14 a10 10 0 0 1 20 0 v14 z',class:'mine'},g);label(g,106,128,'Mining area','middle','map-label small');
    g=place('springs');for(const [x,y,rx] of [[58,232,15],[84,243,11],[66,254,9]])svg('ellipse',{cx:x,cy:y,rx,ry:rx*0.6,class:'spring'},g);label(g,72,278,'Hot springs');
    // Farm
    g=place('farm');for(const [x,y,w,h] of [[28,482,84,50],[28,540,92,66],[126,548,100,58]]){svg('rect',{x,y,width:w,height:h,class:'field'},g);for(let i=1;i<5;i++)svg('line',{x1:x+4,y1:y+h*i/5,x2:x+w-4,y2:y+h*i/5,class:'furrow'},g);}svg('rect',{x:172,y:498,width:40,height:30,rx:3,class:'building home'},g);svg('rect',{x:124,y:504,width:34,height:26,rx:3,class:'building'},g);label(g,128,496,'Asher and Fran’s farm');
    // Roads
    for(const dd of ['M0 300 H900','M430 360 V620','M215 300 C215 262 232 244 262 232','M215 300 C200 250 150 200 108 152','M150 208 C120 215 100 225 88 236','M640 300 C680 262 722 222 760 186','M790 300 C792 360 794 420 795 470','M240 300 V350 C240 400 258 430 272 456','M242 430 C222 465 214 488 204 500'])svg('path',{d:dd,class:'road'},root);
    svg('path',{d:'M258 462 C200 440 130 425 60 380',class:'footpath'},root);
    for(const [id,x,y,text,anchor] of [['roadWest',8,290,'← West road','start'],['roadEast',892,290,'East road →','end'],['roadSouth',440,610,'South road ↓','start']]){g=place(id);label(g,x,y,text,anchor);}
    // Water: mountain stream, mill pond, river
    g=place('stream');svg('path',{d:'M150 95 C172 128 192 152 236 184',class:'stream'},g);label(g,205,138,'Stream','start','map-label water');
    g=place('river');svg('path',{d:'M258 198 C330 205 380 150 470 150 C560 150 600 210 604 300 C608 380 600 440 650 520 C670 560 690 590 700 620',class:'river'},g);label(g,470,136,'River','middle','map-label water');
    for(const [x,y,rot] of [[186,144,48],[372,172,-28],[588,222,68],[606,400,92],[662,540,62]])svg('path',{d:'M-6 -4 L4 0 L-6 4',transform:`translate(${x} ${y}) rotate(${rot})`,class:'flow'},root);
    g=place('mill');svg('ellipse',{cx:246,cy:192,rx:17,ry:10,class:'pond'},g);svg('rect',{x:252,y:204,width:36,height:26,rx:3,class:'building'},g);svg('circle',{cx:252,cy:206,r:8,class:'wheel'},g);label(g,300,222,'Dust mill','start');
    g=place('bridge');svg('rect',{x:586,y:290,width:36,height:20,rx:3,class:'bridge'},g);label(g,604,326,'Bridge','middle','map-label small');
    // Town centre
    g=place('market');svg('rect',{x:350,y:240,width:160,height:120,rx:5,class:'square'},g);for(const [x,y] of [[358,248],[378,248],[472,248],[492,248],[358,342],[378,342],[472,342],[492,342],[358,292],[492,292]])svg('rect',{x,y,width:11,height:9,class:'stall'},g);label(g,430,352,'Market square');
    building('inn',372,268,50,40,'Inn','building',397,292);building('tavern',438,268,50,40,'Tavern','building',463,292);
    building('supplies',286,252,50,32,'Supplies',undefined,311,246);building('storefront',288,316,48,30,'Empty storefront',undefined,312,360);building('eatery',528,322,46,30,'Bakehouse');
    building('parents',296,384,38,30,'Parents’ home','building home');building('workshop',792,206,48,30,'Workshop');
    building('houseA',118,262,34,28,'House','building home');building('houseB',462,400,36,30,'House','building home');building('houseC',500,188,34,28,'House','building home');building('houseD',700,338,36,30,'House','building home');
    [[712,78],[772,78],[712,132],[772,132]].forEach(([x,y],i)=>building('house'+(i+1),x,y,42,34,null,'building home'));label(root,763,186,'Four houses');
    g=place('cemetery');svg('rect',{x:742,y:470,width:108,height:78,rx:4,class:'cemetery'},g);for(const [x,y] of [[758,488],[782,488],[806,488],[830,488],[758,514],[782,514],[806,514],[830,514]])svg('path',{d:`M${x-4} ${y+8} v-8 a4 4 0 0 1 8 0 v8 z`,class:'grave'},g);label(g,796,564,'Cemetery');
    g=place('cottage');svg('rect',{x:256,y:456,width:44,height:34,rx:3,class:'building you'},g);label(g,262,506,'Herbalist’s cottage');
    g=place('gardenPlot');svg('rect',{x:304,y:455,width:56,height:32,rx:3,class:'garden-hit'},g);for(let i=0;i<6;i++)svg('rect',{x:308+(i%3)*17,y:460+Math.floor(i/3)*14,width:14,height:10,class:'bed'},g);if(state.greenhouse==='built')svg('rect',{x:305,y:456,width:54,height:30,rx:4,class:'greenhouse'},g);label(g,372,476,'Garden','start','map-label small');
    g=place('wilderness');svg('rect',{x:740,y:584,width:160,height:34,class:'garden-hit'},g);label(g,820,606,'Wilderness','middle','map-label faint');
    g=svg('g',{class:'compass',transform:'translate(866 44)'},root);svg('path',{d:'M0 -20 L6 6 L0 0 L-6 6 Z'},g);label(g,0,-25,'N','middle','map-label small');
    panel.append(root);
    const p=G.PLACES[selectedPlace],detail=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',p.name),element('span','',p.kind));detail.append(line,element('span','muted',p.detail));
    const who=G.peopleAt(selectedPlace).map(id=>{const person=G.PEOPLE[id];return `${person.name} (${person.role.toLowerCase()}, ${person.home===selectedPlace?(person.work===selectedPlace?'lives and works here':'lives here'):'works here'})`;});if(selectedPlace==='parents')who.push('Your parents');if(who.length)detail.append(element('span','',who.join(' · ')));
    const route=G.placeRoute(selectedPlace);detail.append(element('span','muted',!route?'Cannot be reached yet.':route===state.location?'You are here.':G.available(state,{type:'travel',to:route})||`Click to go to ${G.locationInfo(route).name}.`));panel.append(detail);
  }
  let talkOpen=false;
  // 0.9.1 (creator): every person has a figure in the scene, so the Talk with a neighbor text is gone. Clicking the figure talks.
  function renderTalk(){}
  function renderShop(){
    const here=state.location,stock=G.stockAt(here),panel=$('shop-panel');panel.hidden=here!=='supplies'&&!stock.length;panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','',here==='supplies'?'Supplies':'For sale'),element('span','muted',coins(state.money)));panel.append(heading);
    const list=element('div','activities');
    if(here==='supplies')for(const [id,g] of Object.entries(G.SHOP))list.append(checkedButton(`Buy ${g.name.toLowerCase()}`,{type:'buy',item:id},coins(g.price)));
    for(const g of stock){const action={type:'buy',item:g.item},why=G.available(state,action),b=checkedButton(`Buy ${G.unitName(g.item)}`,action,G.inStock(g,state.absoluteDay)?`${coins(G.ITEMS[g.item].value)} · ${G.PEOPLE[g.seller].name} · ${state.inventory[g.item]} held`:`${G.PEOPLE[g.seller].name} · ${g.seasons.join(', ')}`);b.prepend(itemIcon(g.item));list.append(b);}
    panel.append(list);
  }
  // Meals with company (0.8): the mailbox in the market square, planned meals, tavern reservations and the table itself.
  let inviteGuests=[],inviteDay=1,inviteMeal=2,invitePlace='home',gift='';
  const dayLabel=day=>{const c=G.calendar(day);return day===state.absoluteDay?'Today':day===state.absoluteDay+1?`Tomorrow, ${c.weekday}`:`${c.weekday}, ${c.season} ${c.day}`;};
  function chooser(label,options,value,set){const select=element('select','seed-select');select.setAttribute('aria-label',label);for(const [v,text] of options){const opt=element('option','',text);opt.value=String(v);select.append(opt);}select.value=String(value);select.addEventListener('change',()=>{set(select.value);renderParty();renderModal();});return select;}
  function renderParty(){
    const panel=$('party-panel');panel.replaceChildren();
    if(state.party){
      panel.hidden=false;const p=state.parties.find(x=>x.id===state.party.id),heading=element('div','section-heading');heading.append(element('h2','',`${G.PHASES[p.meal].meal} with company`),element('span','muted',`${state.party.talked.length} / ${p.guests.length} guests talked to`));panel.append(heading);
      const grid=element('div','workbench');
      for(const id of p.guests){const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.PEOPLE[id].name),element('span','',`Friendship ${state.relationships[id]}`));box.append(line);
        if(state.party.talked.includes(id))box.append(element('span','muted',`You have talked · +${G.PARTY.full} when the meal ends`));
        else{G.PARTY_QUESTIONS.forEach((q,i)=>box.append(checkedButton(q.label,{type:'partyTalk',person:id,question:i})));box.append(element('span','muted',`+${G.PARTY.half} if you do not talk`));}
        grid.append(box);}
      const end=checkedButton('End the meal',{type:'endParty'},'Energy restored');end.style.marginTop='12px';panel.append(grid,end);return;
    }
    const here=state.location,plans=state.parties;panel.hidden=!(here==='home'&&room==='main'||here==='tavern'||plans.some(p=>p.place===here));if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Meals with company'),element('span','muted',`Your table seats ${G.homeSeats(state)}, counting you`));panel.append(heading);
    if(!plans.length)panel.append(element('p','muted','Nothing planned.'));
    const grid=element('div','workbench');
    for(const p of plans){
      const mine=p.host==='player',box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',`${G.PHASES[p.meal].meal} · ${dayLabel(p.day)}`),element('span','',mine?'You are hosting':'You are invited'));
      box.append(line,element('span','',`${mine?(p.place==='home'?'Your cottage':'The tavern'):G.PLACES[p.place].name} · with ${G.nameList(p.guests)}`));
      if(mine){
        if(p.place==='tavern'){box.append(element('span','muted',p.reserved?'Table reserved and paid for':`Needs a reservation before the day · ${coins(G.tavernCost(p))}`));if(here==='tavern'&&!p.reserved){const a={type:'reserve',id:p.id};box.append(checkedButton('Reserve a table',a,G.available(state,a)||coins(G.tavernCost(p))));}}
        else box.append(element('span','muted',`Needs ${p.guests.length+1} meals · ${state.pantry} in the pantry, ${G.dishCount(state)} cooked`));
        if(p.day===state.absoluteDay&&here===p.place){const a={type:'startParty',id:p.id};box.append(checkedButton('Sit down to the meal',a,G.available(state,a)||'The day waits while you eat'));}
      }else{
        box.append(element('span','muted',`A gift gives +${G.PARTY.full} friendship with each · without one +${G.PARTY.half}`));
        if(p.day===state.absoluteDay&&here===p.place){const held=Object.keys(G.ITEMS).filter(id=>state.inventory[id]>0);if(!held.includes(gift))gift='';
          box.append(chooser('Gift',[['','No gift'],...held.map(id=>[id,`${G.ITEMS[id].name} (${state.inventory[id]})`])],gift,v=>{gift=v;}));const a=gift?{type:'attendParty',id:p.id,gift}:{type:'attendParty',id:p.id};box.append(checkedButton('Join the meal',a,G.available(state,a)||'Full energy'));}
      }
      grid.append(box);
    }
    if(plans.length)panel.append(grid);
  }
  // 0.9.1 (creator): the mailbox opens as a pop up from the scene, and its text section is gone.
  function mailboxBox(){
    const box=element('div','plot-detail');box.append(element('span','muted',`Friendship ${G.PARTY.friendship} to invite · your table seats ${G.homeSeats(state)}, counting you`));
    const able=Object.keys(G.PEOPLE).filter(id=>G.canInvite(state,id));inviteGuests=inviteGuests.filter(id=>able.includes(id));
    if(!able.length)box.append(element('span','muted','You do not know anyone well enough to invite yet.'));
    else{
      const row=element('div','seed-row');row.setAttribute('role','group');row.setAttribute('aria-label','Guests');
      for(const id of able){const b=element('button','activity');b.type='button';b.setAttribute('aria-pressed',String(inviteGuests.includes(id)));b.append(element('span','',G.PEOPLE[id].name),element('span','cost',`Friendship ${state.relationships[id]}`));b.addEventListener('click',()=>{inviteGuests=inviteGuests.includes(id)?inviteGuests.filter(x=>x!==id):[...inviteGuests,id];renderModal();});row.append(b);}
      box.append(row);
      box.append(chooser('Day',Array.from({length:7},(_,i)=>[i+1,dayLabel(state.absoluteDay+i+1)]),inviteDay,v=>{inviteDay=Number(v);}),chooser('Meal',[0,1,2].map(i=>[i,G.PHASES[i].meal]),inviteMeal,v=>{inviteMeal=Number(v);}),
        chooser('Place',[['home',`Your cottage · seats ${G.homeSeats(state)}`],['tavern',`The tavern · ${coins(G.PARTY.tavernMeal)} a head and ${coins(G.PARTY.tavernFee)}`]],invitePlace,v=>{invitePlace=v;}));
      const action={type:'invite',guests:[...inviteGuests],day:state.absoluteDay+inviteDay,meal:inviteMeal,place:invitePlace},why=G.available(state,action),send=element('button','activity');send.type='button';send.append(element('span','','Send the invitation'),element('span','cost',why||`${inviteGuests.length} guest${inviteGuests.length===1?'':'s'}`));send.disabled=!!why;if(why)send.title=why;send.addEventListener('click',()=>{inviteGuests=[];dispatch(action);});box.append(send);
    }
    return box;
  }
  let bookOpen=false;const bookSections={recipes:true,ingredients:false,failures:false,'cook-pot':true,'cook-pan':true,'cook-gridiron':true,'cook-board':true};
  function bookSection(id,title){const d=element('details');d.open=bookSections[id];d.append(element('summary','',title));d.addEventListener('toggle',()=>{bookSections[id]=d.open;});return d;}
  function renderBook(){
    const page=$('book-page');page.hidden=!bookOpen;page.replaceChildren();$('main').classList.toggle('book-open',bookOpen||mapOpen);
    $('book-toggle').setAttribute('aria-pressed',String(bookOpen&&bookKind==='family'));$('cookbook-toggle').setAttribute('aria-pressed',String(bookOpen&&bookKind==='cook'));page.setAttribute('aria-label',bookKind==='cook'?'Cookbook':'Family recipe book');
    if(!bookOpen)return;
    if(bookKind==='cook'){
      const heading=element('div','section-heading');heading.append(element('h2','','Cookbook'));const close=element('button','secondary','Close');close.type='button';close.addEventListener('click',()=>{bookOpen=false;render();});heading.append(close);page.append(heading);
      for(const [tool,t] of Object.entries(G.KITCHEN.tools)){const list=Object.keys(G.COOKBOOK).filter(id=>G.COOKBOOK[id].tool===tool),section=bookSection('cook-'+tool,`${t.name} (${list.length})`);for(const id of list)section.append(recipeRow(id));page.append(section);}
      return;
    }
    const heading=element('div','section-heading');heading.append(element('h2','','Family recipe book'));const close=element('button','secondary','Close');close.type='button';close.addEventListener('click',()=>{bookOpen=false;render();});heading.append(close);page.append(heading);
    // Every recipe is in the book (creator 2027-01-02), whether or not it has been brewed.
    const byPotion={};for(const key of Object.keys(G.RECIPES)){const ids=key.split('+'),potion=G.brewResult(...ids).potion;(byPotion[potion]=byPotion[potion]||[]).push(ids);}
    const recipes=bookSection('recipes',`Recipes (${Object.keys(G.RECIPES).length})`);
    for(const [potion,pairs] of Object.entries(byPotion)){
      const entry=element('div','book-entry');entry.append(element('strong','',G.ITEMS[potion].name),element('p','muted',G.POTIONS[potion].description));
      for(const ids of pairs){const ready=ids.every(id=>state.inventory[id]>0),missing=ids.filter(id=>!state.inventory[id]).map(lower);const row=element('div','book-recipe'),text=element('p','book-row');text.append(element('span','',`${G.ITEMS[ids[0]].name} + ${ids.slice(1).map(lower).join(' + ')}`),element('small',ready?'ready':'muted',ready?'Have the ingredients':`Need ${missing.join(' and ')}`));const action={type:'brew',ingredients:ids},why=G.available(state,action);row.append(text,checkedButton('Brew',action,why||`−${G.BREW.cost} energy`));entry.append(row);}
      recipes.append(entry);
    }
    page.append(recipes);
    const ingredients=bookSection('ingredients',`Ingredients (${Object.keys(G.INGREDIENTS).length})`),known=G.knownProperties(state);
    for(const id of Object.keys(G.INGREDIENTS)){const row=element('p','book-row');row.append(element('span','',`${G.ITEMS[id].name} (${state.inventory[id]} held)`),element('small','muted',known[id].length?known[id].map(p=>G.PROPERTIES[p].name).join(', '):'Unknown'));ingredients.append(row);}
    page.append(ingredients);
    if(state.failures.length){const failures=bookSection('failures',`Failed brews (${state.failures.length})`);for(const key of state.failures){const ids=key.split('+');const row=element('p','book-row muted');row.append(element('span','',`${G.ITEMS[ids[0]].name} + ${ids.slice(1).map(lower).join(' + ')}`),element('small','muted',G.hintText(...ids)));failures.append(row);}page.append(failures);}
  }
  function render(){
    const c=G.calendar(state.absoluteDay), p=G.PHASES[state.phase], loc=G.locationInfo(state.location);
    $('date').textContent=`${c.season} ${c.day}, Year ${c.year}`;$('weekday').textContent=c.weekday;$('time').textContent=p.time;$('phase').textContent=p.name;
    $('energy').textContent=`${state.energy} / ${G.MAX_ENERGY}`;$('energy-meter').value=state.energy;$('energy-meter').classList.toggle('low',state.energy<=25);
    $('health').textContent=`${state.health} / ${G.MAX_HEALTH}`;$('health-meter').max=G.MAX_HEALTH;$('health-meter').value=state.health;
    const moon=G.moonPhase(state.absoluteDay);$('weather').textContent=G.WEATHERS[state.weather].name;$('moon').textContent=`${moon.name} · day ${moon.day+1} of ${G.MOON.cycle}`;
    $('pantry').textContent=state.pantry;$('money').textContent=state.money;
    const inventory=$('inventory');inventory.replaceChildren();
    for(const [id,item] of Object.entries(G.ITEMS)){if(!state.inventory[id])continue;const row=element('div','pantry'),label=element('span','item-name');label.append(itemIcon(id),element('span','',item.name));row.title=`${G.ITEM_TYPES[item.type]} · ${item.value?coins(item.value):'no price'}${item.lore||item.does?' · '+(item.lore||item.does):''}`;row.append(label,element('strong','',state.inventory[id]));inventory.append(row);}
    const places=$('places');places.replaceChildren();
    {const here=element('div','pantry');here.append(element('span','','You are at'),element('strong','',G.locationInfo(state.location).name));const b=element('button','place','Map');b.type='button';b.id='map-toggle';b.setAttribute('aria-pressed',String(mapOpen));b.addEventListener('click',()=>{mapOpen=!mapOpen;if(mapOpen){bookOpen=false;selectedPlace=HERE[state.location];}render();});places.append(here,b);}
    const rhythm=$('rhythm');rhythm.replaceChildren();
    for(let i=0;i<G.PHASES.length;i++){const step=G.PHASES[i];const li=element('li',i<state.phase?'past':i===state.phase?'current':'');if(i===state.phase)li.setAttribute('aria-current','step');li.append(element('span','marker',i<state.phase?'✓':i===state.phase?'●':'○'));const d=element('div','',step.name);d.append(element('small','',i===0?'5 AM · Wake':i===1?'7 AM · After breakfast':i===2?'Noon · After lunch':i===3?'6 PM · After dinner':'After the rocking chair'));li.append(d);rhythm.append(li);}
    $('scene').classList.toggle('night',state.phase===4);renderScene();
    const activities=$('activities');activities.replaceChildren();
    for(const [id,a] of Object.entries(G.ACTIVITIES)){if(a.location!==state.location||a.retired||a.room&&a.room!==room)continue;const action={type:'activity',id},why=G.available(state,action);const b=button(a.label,'activity',action,why?(state.completed.includes(id)?(id==='water'&&state.weather==='rain'?'Watered by rain':'Done today'):'Too tired'):a.cost?`−${a.cost} energy`+(id==='tidy'?` · ${G.messWord(state)}`:'')+(id==='venture'?` · ${Math.round(G.WILD.chance*100)}% chance of a bush`:'')+(id==='forage'&&state.weather==='rain'?` · ${G.WEATHER.rainForage} herbs`:'')+(id==='forage'&&moon.full?(state.phase===4?` · ${Math.round(G.MOON.mushroomChance*100)}% rare mushroom`:' · rare mushrooms tonight'):''):'No energy cost');b.disabled=!!why;if(why)b.title=why;activities.append(b);}
    for(const [id,potion] of Object.entries(G.POTIONS)){if(!state.inventory[id]||!['energy','sense','hint','scout'].includes(potion.use))continue;const action={type:'usePotion',item:id},why=G.available(state,action);const b=button(`Drink ${lower(id)}`,'activity',action,why||(potion.use==='energy'?`+${potion.energy} energy`:potion.use==='sense'?'Lasts until you sleep':potion.use==='scout'?'Listen for animals':'Reveals a property'));b.disabled=!!why;if(why)b.title=why;activities.append(b);}
    if(state.location==='wilderness'&&state.bush){
      const plain={type:'harvestBush'},careful={type:'harvestBush',care:true};
      activities.append(checkedButton('Harvest the bush',plain,G.available(state,plain)||`−${G.WILD.harvestCost} energy · ${G.WILD.leaves} leaves`),checkedButton('Harvest with care',careful,G.available(state,careful)||`−${G.WILD.careCost} energy · ${G.WILD.leaves} leaves and a cutting`));
    }
    if(state.location==='farm'&&state.quests.mitzie===3){const action={type:'giveCutting'};activities.append(checkedButton('Give Asher a cutting',action,G.available(state,action)||`${state.inventory.bushCutting} held`));}
    if(state.location==='workshop'&&state.greenhouse==='offered'){const action={type:'buildGreenhouse'},why=G.available(state,action);const b=button(`Have ${G.PEOPLE[G.GREENHOUSE.builder].name} build a greenhouse`,'activity',action,why||`${G.GREENHOUSE.price} coins`);b.disabled=!!why;if(why)b.title=why;activities.append(b);}
    if(state.location==='workshop'){const t={type:'buyFurniture',item:'table'},c={type:'buyFurniture',item:'chair'};activities.append(checkedButton('Order a big table',t,G.available(state,t)||`${coins(G.PARTY.bigTable)} · seats ${G.PARTY.bigSeats}`),checkedButton('Order a chair',c,G.available(state,c)||`${coins(G.PARTY.chair)} · ${state.chairs} owned`));}
    renderTalk(activities);if(!activities.children.length)activities.append(element('p','muted',state.location==='river'&&G.fishLeft(state).length?'Fish are showing in the pools.':'Nothing to do here.'));renderGarden();renderOrders();renderMap();$('map-page').classList.toggle('map-open',mapOpen);renderShop();renderWorkbench();renderBook();renderParty();renderModal();
    if(state.party){activities.replaceChildren(element('p','muted','You are at the table.'));for(const id of ['garden-panel','orders-panel','shop-panel','workbench-panel'])$(id).hidden=true;}
    const next=$('next-actions');next.replaceChildren();
    if(state.party)next.append(element('p','muted','The day waits until the meal ends.'));
    else if(state.phase<3){const meal=p.meal;
      if(state.location==='home'&&state.pantry>0)next.append(button(`Eat ${meal.toLowerCase()} at home`,'primary',{type:'meal',source:'pantry'},'Full energy'));
      if(state.location==='home')for(const id of G.DISHES)if(state.inventory[id])next.append(button(`Eat ${lower(id)} for ${meal.toLowerCase()}`,'primary',{type:'meal',source:'dish',item:id},`Full energy · ${state.inventory[id]} held`));
      if(state.location==='parents')next.append(button(`Share ${meal.toLowerCase()} with your parents`,'primary',{type:'meal',source:'parents'},'Full energy'));
      if(state.location!=='parents')next.append(travelButton('parents',`Visit your parents for ${meal.toLowerCase()}`,state.pantry===0||state.location!=='home'?'primary':'secondary'));
      if(state.location!=='home'&&state.pantry>0)next.append(travelButton('home','Return home to eat'));
    }else if(state.phase===3){next.append(state.location==='home'?button('Sit in the rocking chair','primary',{type:'nightfall'},'Begin night'):travelButton('home','Return to your rocking chair','primary'));
    }else{next.append(state.location==='home'?button('Sleep in your bed','primary',{type:'sleep'},'Next day'):travelButton('home','Return home to sleep','primary'));}
    if(!state.party&&state.phase<4&&state.location==='home'){const early=element('button','secondary','Go to bed early');early.type='button';early.addEventListener('click',goToBed);next.append(early);}
    const journal=$('journal');journal.replaceChildren();for(const entry of [...state.log].reverse()){const ec=G.calendar(entry.day),li=element('li');li.append(element('time','',`${ec.season} ${ec.day} · ${G.PHASES[entry.phase].time}`),element('div','',entry.text));journal.append(li);}journal.scrollTop=journal.scrollHeight;
  }
  try{const raw=localStorage.getItem(KEY);if(raw){const parsed=G.loadState(JSON.parse(raw));if(!parsed)throw new Error('Invalid save');state=parsed;showSave('Save loaded');}else persist();}catch(e){storageWarning='Save could not be loaded — new session';showSave(storageWarning,true);}
  $('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='the-dimming-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);feedback('Save exported. Keep this file to restore your progress.');});
  $('import').addEventListener('click',()=>$('import-file').click());
  $('scene-base').addEventListener('click',saveSceneBase);
  $('import-file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>1000000)throw new Error('File too large');const data=G.loadState(JSON.parse(await f.text()));if(!data)throw new Error('Invalid or unsupported save');if(!confirm('Replace your current game with this save?'))return;state=data;persist();render();feedback('Imported your saved game.');}catch(err){feedback('Could not import this save. Your current progress is unchanged.',true);}});
  let resetPending=false;
  $('reset').addEventListener('click',()=>{if(!resetPending){resetPending=true;$('reset').textContent='Confirm new game';feedback('This replaces the current game. Click Confirm new game again to proceed, or continue playing to cancel. Export first to keep a backup.');return;}resetPending=false;$('reset').textContent='New game';state=G.initialState(newSeed());persist();render();feedback('A new chapter begins.');});
  document.addEventListener('click',e=>{if(resetPending&&e.target!==$('reset')){resetPending=false;$('reset').textContent='New game';}});
  $('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)closeModal();});
  for(const [id,kind] of [['book-toggle','family'],['cookbook-toggle','cook']])$(id).addEventListener('click',()=>{bookOpen=!(bookOpen&&bookKind===kind);bookKind=kind;if(bookOpen)mapOpen=false;render();if(bookOpen)$('book-page').scrollIntoView({block:'nearest'});});
  render();if(storageWarning)feedback(storageWarning,true);
  for(const id of ['export','import','scene-base','reset'])$(id).disabled=false;
  warning.hidden=true;
  } catch(e) {
    warning.hidden=false;warning.textContent='Game startup failed: '+e.message+' — open this file in a desktop browser and make sure all project files are present.';
    const status=document.getElementById('save-status');status.textContent='Startup error';status.classList.add('error');
    console.error(e);
  }
})();
