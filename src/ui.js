/* Browser presentation and persistence. All gameplay mutations go through apply(). */
(() => {
  'use strict';
  const warning=document.getElementById('startup-warning');
  try {
  const G=window.Dimming, KEY='the-dimming.save.v1', $=id=>document.getElementById(id);
  if(!G)throw new Error('Game rules did not load. Keep the project files together.');
  const newSeed=()=>Math.floor(Math.random()*4294967296);
  let state=G.initialState(newSeed()), storageWarning='';
  function showSave(message, error=false){$('save-status').textContent=message;$('save-status').classList.toggle('error',error);}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageWarning='';showSave('Saved');}catch(e){storageWarning='Local saving unavailable — export your save';showSave(storageWarning,true);}}
  function feedback(message,error=false){$('feedback').textContent=message;$('feedback').classList.toggle('error',error);}
  function dispatch(action){const result=G.apply(state,action);if(!result.ok){feedback(result.message,true);return;}state=result.state;persist();render();feedback(result.message);}
  function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function button(text,cls,action,detail){const b=element('button',cls);b.type='button';b.append(element('span','',text));if(detail)b.append(element('span','cost',detail));b.addEventListener('click',()=>dispatch(action));return b;}
  function travelButton(to,label,cls='secondary'){return button(label,cls,{type:'travel',to});}
  let selectedPlot=0, selectedPlant=Object.keys(G.PLANTS)[0];
  function checkedButton(text,action,detail){const b=button(text,'activity',action,detail),why=G.available(state,action);b.disabled=!!why;if(why)b.title=why;return b;}
  function renderGarden(){
    const panel=$('garden-panel');panel.hidden=state.location!=='garden';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Garden beds'),element('span','muted',`${state.garden.plots.filter(Boolean).length} / ${state.garden.plots.length} occupied`));panel.append(heading);
    const reserve=element('div','garden-reserve'),line=element('div','garden-line');line.append(element('strong','','Dust reserve'),element('span','',`${state.garden.dust} / ${G.GARDEN.dustDays} days`));const meter=element('progress');meter.max=G.GARDEN.dustDays;meter.value=state.garden.dust;meter.setAttribute('aria-label','Dust reserve');reserve.append(line,meter,checkedButton('Replenish Dust',{type:'replenishDust'},'1 Dust · −5 energy'));if(state.inventory.growthTonic||state.garden.tonic)reserve.append(checkedButton('Pour growth tonic',{type:'usePotion',item:'growthTonic'},state.garden.tonic?'Applied today':`${state.inventory.growthTonic} held`));reserve.append(element('span','muted',state.weather==='rain'?'Watered by rain':state.completed.includes('water')?'Watered today':'Needs water'));if(state.weather==='storm')reserve.append(element('span','muted',`Storm tonight · each plant has a ${Math.round(G.WEATHER.stormDamage*100)}% chance of being destroyed`));panel.append(reserve);
    const beds=element('div','garden-beds');for(let i=0;i<G.GARDEN.beds;i++){
      const bed=element('section','garden-bed');bed.append(element('h3','',`Bed ${i+1}`));const spaces=element('div','garden-spaces');
      for(let j=0;j<G.GARDEN.spacesPerBed;j++){const index=i*G.GARDEN.spacesPerBed+j,plot=state.garden.plots[index],status=G.plotStatus(state,plot);const b=element('button',`plot ${status.toLowerCase().replaceAll(' ','-')}`);b.type='button';b.setAttribute('aria-pressed',String(selectedPlot===index));b.setAttribute('aria-label',`Bed ${i+1}, space ${j+1}: ${plot?G.PLANTS[plot.plant].name:'Empty'}, ${status}`);b.append(element('span','plot-number',String(j+1)),element('span','plot-name',plot?G.PLANTS[plot.plant].name:'Empty'),element('span','plot-status',plot&&status==='Growing'?`${plot.progress}/${G.PLANTS[plot.plant].days} days`:status));b.addEventListener('click',()=>{selectedPlot=index;renderGarden();});spaces.append(b);}
      bed.append(spaces);beds.append(bed);
    }panel.append(beds);
    const detail=element('div','plot-detail'),plot=state.garden.plots[selectedPlot];detail.append(element('h3','',`Bed ${Math.floor(selectedPlot/G.GARDEN.spacesPerBed)+1} · Space ${selectedPlot%G.GARDEN.spacesPerBed+1}`));
    if(!plot){const select=element('select','seed-select');select.setAttribute('aria-label','Choose seeds');for(const [id,p] of Object.entries(G.PLANTS)){const opt=element('option','',`${p.name} (${state.inventory[p.seed]}) · ${p.seasons.join(', ')}`);opt.value=id;select.append(opt);}select.value=selectedPlant;select.addEventListener('change',()=>{selectedPlant=select.value;renderGarden();});detail.append(select);const action={type:'plant',plot:selectedPlot,plant:selectedPlant},why=G.available(state,action);detail.append(checkedButton('Plant',{...action},why||`−${G.GARDEN.plantCost} energy`));}
    else{const p=G.PLANTS[plot.plant];detail.append(element('p','',`${p.name} · ${G.plotStatus(state,plot)}`),element('p','muted',`Growth ${plot.progress}/${p.days} · ${p.seasons.join(', ')} · ${p.harvest.part}${p.harvest.regrow?' (regrows)':' (whole plant)'}`));if(plot.neglect&&!plot.dead)detail.append(element('p','muted',`Neglect: ${plot.neglect}/${G.GARDEN.neglectLimit} days`));if(!plot.dead){const action={type:'harvest',plot:selectedPlot};detail.append(checkedButton(`Harvest ${p.harvest.part}`,action,G.available(state,action)||`−${G.GARDEN.harvestCost} energy`));}const remove={type:'removePlant',plot:selectedPlot};const clear=checkedButton(plot.dead?'Clear dead plant':'Remove plant',remove,`−${G.GARDEN.removeCost} energy`);if(!plot.dead){const confirmButton=element('button','secondary','Remove plant');confirmButton.type='button';confirmButton.disabled=!!G.available(state,remove);confirmButton.addEventListener('click',()=>{confirmButton.replaceWith(clear);clear.querySelector('span').textContent='Confirm removal';});detail.append(confirmButton);}else detail.append(clear);}
    panel.append(detail);
  }
  const lower=id=>G.ITEMS[id].name.toLowerCase();
  let brewA='',brewB='';
  function pairNote(a,b){const key=G.pairKey(a,b);if(state.recipes.includes(key))return `Makes ${lower(G.brewResult(a,b).potion)}`;if(state.failures.includes(key))return 'Known to fail';return 'Untried';}
  function renderWorkbench(){
    const panel=$('workbench-panel');panel.hidden=state.location!=='home';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Workbench'));panel.append(heading);
    const grid=element('div','workbench');
    for(const [pid,p] of Object.entries(G.PROCESSES)){
      const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.EQUIPMENT[p.equipment].name));
      if(p.overnight){const hung=Object.values(state.rack).reduce((a,b)=>a+b,0);line.append(element('span','',`${hung} / ${p.capacity} drying`));}
      box.append(line);
      if(!state.equipment.includes(p.equipment))box.append(element('p','muted','Not owned'));
      else for(const id of Object.keys(p.outputs)){const action={type:'process',process:pid,item:id},why=G.available(state,action);box.append(checkedButton(`${p.name} ${lower(id)}`,action,why&&state.inventory[id]?why:`${state.inventory[id]} held · −${p.cost} energy`));}
      if(p.overnight)box.append(element('span','muted','Ready after a night'));
      grid.append(box);
    }
    const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.EQUIPMENT[G.BREW.equipment].name));box.append(line);
    const held=Object.keys(G.INGREDIENTS).filter(id=>state.inventory[id]>0);
    if(!state.equipment.includes(G.BREW.equipment))box.append(element('p','muted','Not owned'));
    else if(held.length<2)box.append(element('p','muted','Brewing needs two different ingredients.'));
    else{
      if(!held.includes(brewA))brewA=held[0];if(!held.includes(brewB)||brewB===brewA)brewB=held.find(id=>id!==brewA);
      const pick=(value,other,label,set)=>{const select=element('select','seed-select');select.setAttribute('aria-label',label);for(const id of held){if(id===other)continue;const opt=element('option','',`${G.ITEMS[id].name} (${state.inventory[id]})`);opt.value=id;select.append(opt);}select.value=value;select.addEventListener('change',()=>{set(select.value);renderWorkbench();});return select;};
      box.append(pick(brewA,brewB,'First ingredient',v=>{brewA=v;}),pick(brewB,brewA,'Second ingredient',v=>{brewB=v;}),element('span','muted',pairNote(brewA,brewB)));
      const action={type:'brew',ingredients:[brewA,brewB]},why=G.available(state,action);box.append(checkedButton('Brew',action,why||`−${G.BREW.cost} energy`));
    }
    grid.append(box);panel.append(grid);
  }
  const coins=n=>`${n} coin${n===1?'':'s'}`;
  function renderOrders(){
    const panel=$('orders-panel');panel.hidden=state.location!=='home';panel.replaceChildren();if(panel.hidden)return;
    const pending=G.pendingOrders(state),heading=element('div','section-heading');heading.append(element('h2','','Order box'),element('span','muted',`${pending.length} / ${G.ORDERS.capacity} requests`));panel.append(heading);
    if(!pending.length){panel.append(element('p','muted','The box is empty.'));return;}
    const grid=element('div','workbench');
    for(const o of pending){
      const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',G.CUSTOMERS[o.customer].name),element('span','',coins(o.reward)));
      box.append(line,element('span','',`${o.quantity} × ${lower(o.item)}`));const note=G.REQUEST_NOTES[`${o.customer}:${o.item}`];if(note)box.append(element('span','muted',note));box.append(element('span','muted',`${state.inventory[o.item]} held`));const gain=G.CUSTOMERS[o.customer].people?` · +${G.FRIENDSHIP.order} friendship`:'';
      if(o.status==='open')box.append(checkedButton('Accept',{type:'acceptOrder',id:o.id}));
      else{const action={type:'fulfillOrder',id:o.id},why=G.available(state,action);box.append(checkedButton('Fulfill',action,why||`+${coins(o.reward)}${gain}`));}
      box.append(checkedButton('Decline',{type:'declineOrder',id:o.id}));
      grid.append(box);
    }
    panel.append(grid);
  }
  function renderPeople(){
    const panel=$('people-panel');panel.hidden=state.location!=='town';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','People'));panel.append(heading);
    const grid=element('div','workbench');
    for(const [id,p] of Object.entries(G.PEOPLE)){
      const box=element('div','plot-detail'),line=element('div','garden-line');line.append(element('strong','',p.name),element('span','',`Friendship ${state.relationships[id]}`));
      box.append(line,element('span','muted',p.role),checkedButton(`Talk with ${p.name}`,{type:'talk',person:id},state.talked.includes(id)?'Talked today':`+${G.FRIENDSHIP.talk} friendship`));
      grid.append(box);
    }
    panel.append(grid);
  }
  function renderShop(){
    const panel=$('shop-panel');panel.hidden=state.location!=='town';panel.replaceChildren();if(panel.hidden)return;
    const heading=element('div','section-heading');heading.append(element('h2','','Supplies'),element('span','muted',coins(state.money)));panel.append(heading);
    const list=element('div','activities');
    for(const [id,g] of Object.entries(G.SHOP))list.append(checkedButton(`Buy ${g.name.toLowerCase()}`,{type:'buy',item:id},coins(g.price)));
    panel.append(list);
  }
  function renderBook(){
    const book=$('recipe-book');book.replaceChildren();
    const byPotion={};for(const key of state.recipes){const [a,b]=key.split('+'),potion=G.brewResult(a,b).potion;(byPotion[potion]=byPotion[potion]||[]).push([a,b]);}
    book.append(element('h3','book-heading','Recipes'));
    if(!state.recipes.length)book.append(element('p','muted','No recipes recorded.'));
    for(const [potion,pairs] of Object.entries(byPotion)){
      const entry=element('div','book-entry');entry.append(element('strong','',G.ITEMS[potion].name),element('p','muted',G.POTIONS[potion].description));
      for(const [a,b] of pairs){const ready=state.inventory[a]>0&&state.inventory[b]>0,missing=[a,b].filter(id=>!state.inventory[id]).map(lower);const row=element('p','book-row');row.append(element('span','',`${G.ITEMS[a].name} + ${lower(b)}`),element('small',ready?'ready':'muted',ready?'Can brew':`Need ${missing.join(' and ')}`));entry.append(row);}
      book.append(entry);
    }
    book.append(element('h3','book-heading','Ingredients'));
    const known=G.knownProperties(state);
    for(const id of Object.keys(G.INGREDIENTS)){const row=element('p','book-row');row.append(element('span','',G.ITEMS[id].name),element('small','muted',known[id].length?known[id].map(p=>G.PROPERTIES[p].name).join(', '):'Unknown'));book.append(row);}
    if(state.failures.length){book.append(element('h3','book-heading','Failed brews'));for(const key of state.failures){const [a,b]=key.split('+');book.append(element('p','book-row muted',`${G.ITEMS[a].name} + ${lower(b)}`));}}
  }
  function render(){
    const c=G.calendar(state.absoluteDay), p=G.PHASES[state.phase], loc=G.LOCATIONS[state.location];
    $('date').textContent=`${c.season} ${c.day}, Year ${c.year}`;$('weekday').textContent=c.weekday;$('time').textContent=p.time;$('phase').textContent=p.name;
    $('energy').textContent=`${state.energy} / ${G.MAX_ENERGY}`;$('energy-meter').value=state.energy;$('energy-meter').classList.toggle('low',state.energy<=25);
    const moon=G.moonPhase(state.absoluteDay);$('weather').textContent=G.WEATHERS[state.weather].name;$('moon').textContent=`${moon.name} · day ${moon.day+1} of ${G.MOON.cycle}`;
    $('pantry').textContent=state.pantry;$('money').textContent=state.money;
    const inventory=$('inventory');inventory.replaceChildren();
    for(const [id,item] of Object.entries(G.ITEMS)){if(!state.inventory[id])continue;const row=element('div','pantry');row.append(element('span','',item.name),element('strong','',state.inventory[id]));inventory.append(row);}
    const places=$('places');places.replaceChildren();
    for(const [id,l] of Object.entries(G.LOCATIONS)){const b=travelButton(id,l.name,'place');if(state.location===id){b.setAttribute('aria-current','true');b.disabled=true;b.append(element('small','','HERE'));}places.append(b);}
    const rhythm=$('rhythm');rhythm.replaceChildren();
    for(let i=0;i<G.PHASES.length;i++){const step=G.PHASES[i];const li=element('li',i<state.phase?'past':i===state.phase?'current':'');if(i===state.phase)li.setAttribute('aria-current','step');li.append(element('span','marker',i<state.phase?'✓':i===state.phase?'●':'○'));const d=element('div','',step.name);d.append(element('small','',i===0?'5 AM · Wake':i===1?'7 AM · After breakfast':i===2?'Noon · After lunch':i===3?'6 PM · After dinner':'After the rocking chair'));li.append(d);rhythm.append(li);}
    $('scene').classList.toggle('night',state.phase===4);$('scene-title').textContent=loc.name;$('scene-description').textContent=state.phase===4?loc.night:loc.day;
    const activities=$('activities');activities.replaceChildren();
    for(const [id,a] of Object.entries(G.ACTIVITIES)){if(a.location!==state.location)continue;const action={type:'activity',id},why=G.available(state,action);const b=button(a.label,'activity',action,why?(state.completed.includes(id)?(id==='water'&&state.weather==='rain'?'Watered by rain':'Done today'):'Too tired'):a.cost?`−${a.cost} energy`+(id==='forage'&&state.weather==='rain'?` · ${G.WEATHER.rainForage} herbs`:'')+(id==='forage'&&moon.full?(state.phase===4?` · ${Math.round(G.MOON.mushroomChance*100)}% rare mushroom`:' · rare mushrooms tonight'):''):'No energy cost');b.disabled=!!why;if(why)b.title=why;activities.append(b);}
    if(state.inventory.warmingDraught){const action={type:'usePotion',item:'warmingDraught'},why=G.available(state,action);const b=button('Drink warming draught','activity',action,why?(state.draughtTaken?'Taken today':'Not tired'):`+${G.POTIONS.warmingDraught.energy} energy`);b.disabled=!!why;if(why)b.title=why;activities.append(b);}
    renderGarden();renderOrders();renderPeople();renderShop();renderWorkbench();renderBook();
    const next=$('next-actions');next.replaceChildren();
    if(state.phase<3){const meal=p.meal;
      if(state.location==='home'&&state.pantry>0)next.append(button(`Eat ${meal.toLowerCase()} at home`,'primary',{type:'meal',source:'pantry'},'Full energy'));
      if(state.location==='town')next.append(button(`Share ${meal.toLowerCase()} with your parents`,'primary',{type:'meal',source:'parents'},'Full energy'));
      if(state.location!=='town')next.append(travelButton('town',`Visit your parents for ${meal.toLowerCase()}`,state.pantry===0||state.location!=='home'?'primary':'secondary'));
      if(state.location!=='home'&&state.pantry>0)next.append(travelButton('home','Return home to eat'));
    }else if(state.phase===3){next.append(state.location==='home'?button('Sit in the rocking chair','primary',{type:'nightfall'},'Begin night'):travelButton('home','Return to your rocking chair','primary'));
    }else{next.append(state.location==='home'?button('Sleep in your bed','primary',{type:'sleep'},'Next day'):travelButton('home','Return home to sleep','primary'));}
    const journal=$('journal');journal.replaceChildren();for(const entry of [...state.log].reverse()){const ec=G.calendar(entry.day),li=element('li');li.append(element('time','',`${ec.season} ${ec.day} · ${G.PHASES[entry.phase].time}`),element('div','',entry.text));journal.append(li);}journal.scrollTop=journal.scrollHeight;
  }
  try{const raw=localStorage.getItem(KEY);if(raw){const parsed=G.loadState(JSON.parse(raw));if(!parsed)throw new Error('Invalid save');state=parsed;showSave('Save loaded');}else persist();}catch(e){storageWarning='Save could not be loaded — new session';showSave(storageWarning,true);}
  $('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='the-dimming-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);feedback('Save exported. Keep this file to restore your progress.');});
  $('import').addEventListener('click',()=>$('import-file').click());
  $('import-file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>1000000)throw new Error('File too large');const data=G.loadState(JSON.parse(await f.text()));if(!data)throw new Error('Invalid or unsupported save');if(!confirm('Replace your current game with this save?'))return;state=data;persist();render();feedback('Imported your saved game.');}catch(err){feedback('Could not import this save. Your current progress is unchanged.',true);}});
  let resetPending=false;
  $('reset').addEventListener('click',()=>{if(!resetPending){resetPending=true;$('reset').textContent='Confirm new game';feedback('This replaces the current game. Click Confirm new game again to proceed, or continue playing to cancel. Export first to keep a backup.');return;}resetPending=false;$('reset').textContent='New game';state=G.initialState(newSeed());persist();render();feedback('A new chapter begins.');});
  document.addEventListener('click',e=>{if(resetPending&&e.target!==$('reset')){resetPending=false;$('reset').textContent='New game';}});
  render();if(storageWarning)feedback(storageWarning,true);
  for(const id of ['export','import','reset'])$(id).disabled=false;
  warning.hidden=true;
  } catch(e) {
    warning.hidden=false;warning.textContent='Game startup failed: '+e.message+' — open this file in a desktop browser and make sure all project files are present.';
    const status=document.getElementById('save-status');status.textContent='Startup error';status.classList.add('error');
    console.error(e);
  }
})();
