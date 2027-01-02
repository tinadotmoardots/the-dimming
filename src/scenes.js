/* The Dimming — scene diagrams (0.9). Geometry only: names, exits and what is in a room come from the rules in game.js.
   Each scene is a 900 x 600 drawing in the town map's style, built as an SVG string so the same code draws the game view
   and writes the base pictures for ChatGPT (node tools/export-scene-bases.cjs).
   Layers: art (the fixed place), start (things a new game owns), extra (what the save has added), over (labels, people, things to click).
   A base picture is art + start. A painted picture replaces art + start; extra and over are drawn on top of it. */
(function (root, factory) {
  const scenes = factory();
  if (typeof module === 'object' && module.exports) module.exports = scenes;
  else root.DimmingScenes = scenes;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const W=900,H=600;
  const C={bg:'#1d2027',text:'#e6e3dc',muted:'#b3b7c3',accent:'#d5b781',green:'#91b39e',wall:'#2e2a27',wallLine:'#4a433c',floor:'#3a332b',beam:'#5a5046',wood:'#6b5a3a',woodLine:'#8c7a58',
    stone:'#4b4e58',stoneLine:'#6b7180',dark:'#15161b',fire:'#d9914a',building:'#5a5046',home:'#474c5b',homeLine:'#7b8296',roof:'#3d3830',tree:'#35483f',treeLine:'#2a3932',trunk:'#4a3f33',
    mountain:'#3c3f4c',mountainLine:'#555a6a',snow:'#8d93a4',field:'#3f4636',fieldLine:'#59624b',water:'#5d86a8',waterLight:'#9dbcd6',road:'#6f6756',ground:'#2b2f2a',grass:'#2f3a31',
    sky:'#3a3850',skyLow:'#565366',nightSky:'#141a30',star:'#e4dbbd',cloth:'#7b5f6b',plant:'#7fae86',dead:'#7a5a50',soil:'#33291f',glass:'#9fc7bd'};
  const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const tag=(name,attrs,body)=>`<${name}${Object.entries(attrs).map(([k,v])=>` ${k}="${esc(v)}"`).join('')}${body===undefined?'/>':`>${body}</${name}>`}`;
  const rect=(x,y,w,h,fill,stroke,more)=>tag('rect',{x,y,width:w,height:h,fill,stroke:stroke||'none',...more});
  const poly=(points,fill,stroke,more)=>tag('polygon',{points,fill,stroke:stroke||'none',...more});
  const path=(d,stroke,width,more)=>tag('path',{d,fill:'none',stroke,'stroke-width':width||2,'stroke-linecap':'round','stroke-linejoin':'round',...more});
  const circle=(cx,cy,r,fill,stroke)=>tag('circle',{cx,cy,r,fill,stroke:stroke||'none'});
  const ellipse=(cx,cy,rx,ry,fill,stroke)=>tag('ellipse',{cx,cy,rx,ry,fill,stroke:stroke||'none'});
  const line=(x1,y1,x2,y2,stroke,width)=>tag('line',{x1,y1,x2,y2,stroke,'stroke-width':width||2,'stroke-linecap':'round'});
  const text=(x,y,t,more)=>tag('text',{x,y,'text-anchor':'middle','font-family':'system-ui,-apple-system,Segoe UI,sans-serif','font-size':13,fill:C.text,stroke:C.bg,'stroke-width':3,'paint-order':'stroke','stroke-linejoin':'round',...more},esc(t));

  // Shared pieces.
  function sky(night,horizon){
    let out=rect(0,0,W,horizon,night?C.nightSky:C.sky)+rect(0,horizon-60,W,60,night?'#1f2540':C.skyLow,null,{opacity:.6});
    const stars=night?[[60,40],[140,90],[230,30],[310,70],[400,24],[470,96],[560,44],[640,80],[720,28],[800,66],[860,110],[100,130],[350,120],[610,130],[760,120],[520,14],[30,96],[190,60],[680,50],[840,20]]:[[140,60],[520,34],[760,80]];
    for(const [x,y] of stars)out+=circle(x,y,night?1.6:1,C.star);
    return out;
  }
  function room(night){
    let out=rect(0,0,W,H,C.bg)+poly('0,0 900,0 840,60 60,60','#262320',C.wallLine)+poly('0,0 60,60 60,400 0,600','#28241f',C.wallLine)+poly('900,0 840,60 840,400 900,600','#28241f',C.wallLine)
      +rect(60,60,780,340,C.wall,C.wallLine)+poly('60,400 840,400 900,600 0,600',C.floor,C.wallLine);
    for(const x of [180,360,540,720])out+=line(x,60,x+(x-450)*0.16,0,C.beam,7);
    out+=line(60,60,840,60,C.beam,8);
    return out;
  }
  function windowAt(x,y,w,h,night){
    let out=rect(x,y,w,h,night?C.nightSky:'#55586a',C.woodLine,{'stroke-width':3})+rect(x-18,y,16,h,C.wood,C.woodLine)+rect(x+w+2,y,16,h,C.wood,C.woodLine);
    if(night)for(const [dx,dy] of [[.2,.3],[.5,.2],[.75,.5],[.35,.7],[.6,.8],[.85,.25]])out+=circle(x+w*dx,y+h*dy,1.5,C.star);
    return out;
  }
  const door=(x,y,w,h)=>rect(x,y,w,h,C.wood,C.woodLine,{rx:3,'stroke-width':2})+line(x+w/3,y+4,x+w/3,y+h-4,C.woodLine,1)+line(x+w*2/3,y+4,x+w*2/3,y+h-4,C.woodLine,1)+circle(x+w-10,y+h/2,3,C.accent);
  const opening=(x,y,w,h)=>tag('path',{d:`M${x} ${y+h} V${y+24} Q${x+w/2} ${y-10} ${x+w} ${y+24} V${y+h} Z`,fill:C.dark,stroke:C.woodLine,'stroke-width':3});
  const tableAt=(x,y,w)=>rect(x,y,w,12,C.wood,C.woodLine,{rx:2})+rect(x+8,y+12,8,56,C.wood,C.woodLine)+rect(x+w-16,y+12,8,56,C.wood,C.woodLine);
  const chairAt=(x,y)=>rect(x,y,8,60,C.wood,C.woodLine)+rect(x,y+30,34,7,C.wood,C.woodLine)+rect(x+26,y+37,7,24,C.wood,C.woodLine)+rect(x,y+4,10,8,C.wood,C.woodLine);
  const lamp=(x,y)=>line(x,y,x,y+70,C.woodLine,4)+rect(x-8,y-16,16,18,C.accent,C.woodLine,{rx:2,opacity:.85});
  const treeAt=(x,y,r)=>rect(x-r*0.14,y,r*0.28,r*1.5,C.trunk)+circle(x,y,r,C.tree,C.treeLine)+circle(x-r*0.5,y+r*0.4,r*0.7,C.tree,C.treeLine)+circle(x+r*0.5,y+r*0.4,r*0.7,C.tree,C.treeLine);
  const houseAt=(x,y,w,h,fill,stroke)=>poly(`${x-10},${y} ${x+w/2},${y-h*0.55} ${x+w+10},${y}`,C.roof,C.woodLine)+rect(x,y,w,h,fill||C.building,stroke||C.woodLine)+rect(x+w/2-w*0.11,y+h-h*0.55,w*0.22,h*0.55,C.wood,C.woodLine);
  const fence=(x1,x2,y)=>{let out=line(x1,y,x2,y,C.woodLine,3)+line(x1,y+18,x2,y+18,C.woodLine,3);for(let x=x1;x<=x2;x+=36)out+=line(x,y-10,x,y+30,C.woodLine,4);return out;};
  const gate=(x,y,w,h)=>rect(x,y,w,h,'none',C.accent,{'stroke-width':3,rx:2})+line(x,y,x+w,y+h,C.accent,2)+line(x,y+h,x+w,y,C.accent,2);

  // Things to click. kind:arg is read by the UI; nothing here changes the game.
  function hot(o,kind,x,y,w,h,label,more){
    const m=more||{},lx=m.lx===undefined?x+w/2:m.lx,ly=m.ly===undefined?y+h+16:m.ly;
    o.over.push(tag('g',{class:'hot'+(m.cls?' '+m.cls:''),'data-hot':kind,tabindex:0,role:'button','aria-label':m.aria||label},
      tag('title',{},esc(m.aria||label))+rect(x,y,w,h,'transparent',null,{class:'hit',rx:5,'pointer-events':'all'})+(label&&!m.quiet?text(lx,ly,label,{class:'hot-label','font-size':m.size||13,'text-anchor':m.anchor||'middle',fill:m.exit?C.accent:C.text}):'')));
  }
  const exit=(o,to,x,y,w,h,label,more)=>hot(o,'exit:'+to,x,y,w,h,label,{exit:true,...more});
  function person(o,G,state,id,x,y){
    const p=G.PEOPLE[id],talked=state.talked.includes(id);
    o.over.push(tag('g',{class:'hot person'+(talked?' talked':''),'data-hot':'talk:'+id,tabindex:0,role:'button','aria-label':`${id===G.SELL.buyer?'Sell to or talk with':'Talk with'} ${p.name}, ${p.role}${talked?', talked today':''}`},
      tag('title',{},esc(`${p.name} · ${p.role}`))+rect(x-36,y-78,72,100,'transparent',null,{class:'hit',rx:5,'pointer-events':'all'})+tag('path',{d:`M${x-16} ${y} L${x-10} ${y-44} H${x+10} L${x+16} ${y} Z`,fill:talked?'#4a4d57':C.cloth,stroke:C.homeLine})+circle(x,y-56,11,talked?'#6d6f78':'#c9b48a',C.homeLine)+text(x,y+17,p.name,{class:'hot-label','font-size':12,fill:talked?C.muted:C.text})));
  }
  function people(o,G,state,place,x,y,step){G.peopleAt(place).forEach((id,i)=>person(o,G,state,id,x+i*(step||90),y));}
  const spot=(o,G,id,x,y,w,h,label)=>hot(o,'activity:'+id,x,y,w,h,label||G.ACTIVITIES[id].label);

  // The cottage, by room. What shows comes from G.roomItems(state, room), so a thing is drawn only in the room that holds it.
  function cottage(o,G,state,night,key){
    const items=Object.fromEntries(G.roomItems(state,key).map(i=>[i.id,i]));
    o.art.push(room(night));
    if(key==='main'){
      o.art.push(windowAt(230,130,100,90,night),door(762,190,66,210),opening(80,200,84,200),opening(650,200,84,200));
      if(items.hearth){o.start.push(rect(410,150,210,250,C.stone,C.stoneLine,{rx:4}),rect(445,250,140,150,C.dark,C.stoneLine),poly('490,400 515,340 530,372 545,330 565,400',C.fire),line(455,262,575,262,C.stoneLine,4));hot(o,'panel:workbench-panel',410,150,210,250,'Hearth',{ly:140});
        // Accepted requests are pinned on the hearth (creator, after 0.9). The box holds three, and Tobias's can make a fourth.
        G.pendingOrders(state).filter(r=>r.status==='accepted').slice(0,4).forEach((r,i)=>{const x=424+i*48;o.extra.push(rect(x,170,38,48,'#d8cfb8',C.woodLine,{rx:2}),line(x+6,182,x+32,182,C.wood,2),line(x+6,192,x+32,192,C.wood,2),line(x+6,202,x+24,202,C.wood,2),circle(x+19,172,3,C.fire));hot(o,'order:'+r.id,x-2,166,42,56,'',{quiet:true,aria:`Accepted request from ${G.CUSTOMERS[r.customer].name}: ${r.quantity} ${G.ITEMS[r.item].name}`});});}
      if(items.kettle){o.start.push(line(515,262,515,292,C.stoneLine,3),ellipse(515,312,26,20,'#22242b',C.snow),path('M494 300 Q515 276 536 300',C.snow,3),path('M540 308 l16 -10',C.snow,4));hot(o,'panel:workbench-panel',480,280,72,56,'Kettle',{ly:356,size:12});}
      if(items.rockingChair){o.start.push(rect(250,300,9,96,C.wood,C.woodLine),rect(250,350,58,8,C.wood,C.woodLine),rect(300,358,7,34,C.wood,C.woodLine),path('M232 404 Q282 424 330 398',C.woodLine,5));hot(o,'do:nightfall',226,290,112,130,'Rocking chair',{ly:440});}
      if(items.broom){o.start.push(line(196,250,214,396,C.woodLine,4),poly('204,396 226,396 232,426 198,426',C.accent));hot(o,'activity:tidy',186,244,52,186,`Broom · ${G.messWord(state).toLowerCase()}`,{lx:214,ly:462,size:12,aria:`Broom: tidy the cottage. ${G.messWord(state)}`});}
      // Dirt tracked in and blown in (creator, after 0.9): more patches the messier the cottage is.
      [[150,520],[640,470],[300,560],[720,540],[560,560],[110,450],[380,440],[800,500],[230,480],[500,440]].slice(0,state.mess).forEach(([x,y],i)=>o.extra.push(ellipse(x,y,26+(i%3)*6,7+(i%2)*3,'#2c261f',null),circle(x+12,y-2,3,'#57503f'),circle(x-14,y+3,2,'#57503f')));
      if(items.orderBox){o.start.push(rect(742,286,22,30,C.wood,C.accent,{rx:2}),line(747,296,759,296,C.dark,2));hot(o,'orders',734,278,38,46,'Order box',{lx:744,ly:336,size:12});}
      if(items.table){
        const big=state.table==='big',w=big?300:130,x=450-w/2,y=478;
        (big?o.extra:o.start).push(tableAt(x,y,w));
        const seats=items.chairs?items.chairs.count:0;
        for(let i=0;i<seats;i++){const left=i%2===0,n=Math.floor(i/2),cx=left?x-46-n*44:x+w+12+n*44;(i<G.PARTY.startChairs?o.start:o.extra).push(left?chairAt(cx,y-22):tag('g',{transform:`translate(${cx*2+34} 0) scale(-1 1)`},chairAt(cx,y-22)));}
        hot(o,'panel:party-panel',x-10,y-30,w+20,104,`${items.table.name} · ${seats} chair${seats===1?'':'s'}`,{ly:y+92});
      }
      hot(o,'room:work',80,200,84,200,'Workroom',{exit:true,ly:192});hot(o,'room:sleep',650,200,84,200,'Sleeping corner',{exit:true,ly:192});
      // The kitchen (0.12) opens through a doorway in the left wall.
      o.art.push(poly('10,566 10,232 50,214 50,424',C.dark,C.woodLine,{'stroke-width':3}));hot(o,'room:kitchen',4,210,54,360,'Kitchen',{exit:true,lx:36,ly:204,size:12});
      exit(o,'garden',762,190,66,210,'Garden →',{ly:182});
    }else if(key==='work'){
      o.art.push(opening(740,200,84,200),rect(440,330,270,14,C.wood,C.woodLine,{rx:2}),rect(452,344,10,56,C.wood,C.woodLine),rect(688,344,10,56,C.wood,C.woodLine));
      if(items.dryingRack){
        o.start.push(rect(110,130,10,270,C.wood,C.woodLine),rect(380,130,10,270,C.wood,C.woodLine));for(const y of [150,230,310])o.start.push(rect(110,y,280,8,C.wood,C.woodLine));
        const cap=G.PROCESSES.dry.capacity||12;for(let i=0;i<Math.min(items.dryingRack.count,24);i++){const x=132+(i%8)*31,y=158+Math.floor(i/8)*80;o.extra.push(line(x,y,x,y+12,C.woodLine,2),poly(`${x-8},${y+12} ${x+8},${y+12} ${x+4},${y+50} ${x-4},${y+50}`,C.plant,C.treeLine));}
        hot(o,'rack',104,124,292,280,`Drying rack · ${items.dryingRack.count} / ${cap} drying`,{ly:422});
      }
      if(items.mortar){o.start.push(tag('path',{d:'M486 300 h60 q-4 30 -30 30 q-26 0 -30 -30 z',fill:C.stone,stroke:C.stoneLine}),line(528,278,512,312,C.snow,6));hot(o,'mortar',476,270,80,62,'Mortar and pestle',{ly:262,size:12});}
      // Scraps from drying, grinding and brewing (creator, after 0.9).
      [[200,470],[520,450],[330,520],[640,500],[420,560],[140,540],[580,560],[260,430],[700,440],[460,490]].slice(0,state.mess).forEach(([x,y],i)=>o.extra.push(poly(`${x},${y} ${x+10},${y-5} ${x+18},${y+2} ${x+8},${y+6}`,i%2?C.plant:C.dead),line(x-8,y+6,x-2,y+2,C.woodLine,2),circle(x+26,y+4,2,C.plant)));
      if(items.recipeBook){o.start.push(rect(610,308,70,22,'#6b4a3a',C.accent,{rx:2}),line(618,319,672,319,C.accent,1));hot(o,'book',602,298,86,36,'Family recipe book',{ly:290,size:12});}
      hot(o,'room:main',740,200,84,200,'Main room',{exit:true,ly:192});
    }else if(key==='kitchen'){
      // The kitchen (0.12, creator 2027-01-02). Each tool is drawn when the player holds one and opens its own screen (creator D-107).
      o.art.push(windowAt(600,110,90,80,night),opening(740,200,84,200),rect(420,330,290,14,C.wood,C.woodLine,{rx:2}),rect(432,344,10,56,C.wood,C.woodLine),rect(688,344,10,56,C.wood,C.woodLine));
      if(items.cookHearth)o.start.push(rect(100,130,260,270,C.stone,C.stoneLine,{rx:4}),rect(140,230,180,170,C.dark,C.stoneLine),poly('190,400 215,350 232,378 250,342 272,400',C.fire),line(150,244,310,244,C.stoneLine,4));
      if(items.cookPot){o.start.push(line(230,244,230,268,C.stoneLine,3),path('M204 282 Q230 256 256 282',C.stoneLine,3),ellipse(230,300,34,26,'#8a5238',C.woodLine),ellipse(230,282,26,7,C.dark,C.woodLine));hot(o,'cook:pot',186,250,88,84,'Cooking pot',{ly:216,size:12});}
      if(items.gridiron){o.start.push(rect(372,356,56,44,'none',C.snow,{'stroke-width':3}));for(const x of [386,400,414])o.start.push(line(x,356,x,400,C.snow,2));hot(o,'cook:gridiron',364,348,72,60,'Gridiron',{ly:424,size:12});}
      if(items.fryPan){o.start.push(line(480,120,480,168,C.snow,4),circle(480,120,3,C.accent),circle(480,192,25,'#3a3d45',C.snow));hot(o,'cook:pan',448,112,64,110,'Frying pan',{ly:238,size:12});}
      if(items.cutBoard){o.start.push(rect(456,318,96,12,'#a8845a',C.woodLine,{rx:2}),line(566,322,586,322,C.wood,5),line(586,322,612,322,C.snow,3));hot(o,'board',448,298,172,38,'Cutting board',{lx:520,ly:290,size:12});}
      if(items.cookbook){o.start.push(rect(640,308,56,22,'#5a3a4a',C.accent,{rx:2}),line(648,319,688,319,C.accent,1));hot(o,'cookbook',632,298,72,36,'Cookbook',{ly:290,size:12});}
      hot(o,'room:main',740,200,84,200,'Main room',{exit:true,ly:192});
    }else{
      o.art.push(windowAt(560,140,80,70,night),opening(740,200,84,200));
      if(items.bed){o.start.push(rect(120,300,14,110,C.wood,C.woodLine),rect(460,330,12,80,C.wood,C.woodLine),rect(134,350,326,50,C.wood,C.woodLine),rect(134,330,326,28,C.cloth,C.homeLine,{rx:6}),rect(142,316,70,24,'#c9c2b0',C.snow,{rx:8}));hot(o,'bed',116,296,360,118,'Bed',{ly:432});}
      if(items.washstand){o.start.push(rect(566,330,90,10,C.wood,C.woodLine),rect(574,340,8,62,C.wood,C.woodLine),rect(640,340,8,62,C.wood,C.woodLine),ellipse(600,324,26,9,C.stone,C.snow),tag('path',{d:'M634 326 v-22 q8 -8 16 0 v22 z',fill:C.stone,stroke:C.snow}));hot(o,'activity:wash',560,296,104,110,'Washstand',{ly:424});}
      hot(o,'room:main',740,200,84,200,'Main room',{exit:true,ly:192});
    }
  }
  function garden(o,G,state,night){
    o.art.push(sky(night,190),rect(0,190,W,410,C.grass),poly('320,96 450,30 580,96',C.roof,C.woodLine),rect(336,96,228,96,C.building,C.woodLine),door(428,126,44,66),windowAt(520,120,26,30,night)
      ,lamp(520,170),fence(0,300,200),fence(600,900,200),line(18,200,18,600,C.woodLine,4),line(882,200,882,600,C.woodLine,4),gate(8,372,22,96),gate(870,372,22,96)
      ,rect(256,150,44,44,C.wood,C.woodLine,{rx:6}),ellipse(278,150,22,7,C.accent,C.woodLine));
    const bw=220,bh=120;
    for(let b=0;b<G.GARDEN.beds;b++){
      const bx=110+(b%3)*240,by=250+Math.floor(b/3)*176;
      o.art.push(rect(bx,by,bw,bh,C.soil,C.woodLine,{rx:4,'stroke-width':3}),line(bx+bw/2,by,bx+bw/2,by+bh,C.woodLine,1),line(bx,by+bh/2,bx+bw,by+bh/2,C.woodLine,1));
      for(let j=0;j<G.GARDEN.spacesPerBed;j++){
        const index=b*G.GARDEN.spacesPerBed+j,x=bx+(j%2)*(bw/2),y=by+Math.floor(j/2)*(bh/2),cx=x+bw/4,base=y+bh/2-8,plot=state.garden.plots[index],status=G.plotStatus(state,plot);
        if(plot){
          const p=G.PLANTS[plot.plant],size=10+26*Math.min(1,plot.progress/p.days),colour=plot.dead?C.dead:status==='Out of season'?C.snow:C.plant;
          o.extra.push(line(cx,base,cx,base-size,colour,3),path(`M${cx} ${base-size*0.5} q-${size*0.5} -${size*0.3} -${size*0.6} -${size*0.7}`,colour,3),path(`M${cx} ${base-size*0.6} q${size*0.5} -${size*0.3} ${size*0.6} -${size*0.7}`,colour,3));
          if(status==='Ready')o.extra.push(circle(cx,base-size-4,5,C.accent));
        }
        hot(o,'plot:'+index,x+3,y+3,bw/2-6,bh/2-6,plot?`${p0(G,plot)} · ${status}`:'',{quiet:!plot,size:10,ly:y+bh/2-2,aria:`Bed ${b+1}, space ${j+1}: ${plot?p0(G,plot)+', '+status:'empty'}`});
      }
    }
    if(state.greenhouse==='built')o.extra.push(rect(96,238,708,322,C.glass,C.glass,{rx:8,'fill-opacity':.08,'stroke-width':3}),path('M96 238 L450 206 L804 238',C.glass,3),text(450,232,'Greenhouse',{fill:C.glass,'font-size':12}));
    hot(o,'panel:garden-panel',250,138,56,60,`Dust reserve · ${state.garden.dust} / ${G.GARDEN.dustDays}`,{ly:214,size:12});
    exit(o,'home',420,120,60,76,'Cottage ↑',{ly:112});exit(o,'farm',0,362,40,116,'← Asher and Fran’s farm',{anchor:'start',lx:36,ly:402});exit(o,'lane',860,362,40,116,'Road to town →',{anchor:'end',lx:864,ly:402});
  }
  const p0=(G,plot)=>G.PLANTS[plot.plant].name;
  function farm(o,G,state,night){
    o.art.push(sky(night,200),rect(0,200,W,400,C.grass),houseAt(560,170,210,130,C.home,C.homeLine),houseAt(300,210,150,96),rect(60,300,220,120,C.field,C.fieldLine));
    for(let i=1;i<6;i++)o.art.push(line(66,300+i*20,274,300+i*20,C.fieldLine,1));
    o.art.push(fence(0,780,480),gate(800,462,70,56),lamp(540,230));
    for(const [x,y] of [[470,420],[510,440],[440,446]])o.art.push(ellipse(x,y,12,9,'#c9b48a',C.woodLine),circle(x+11,y-8,5,'#c9b48a',C.woodLine),path(`M${x+16} ${y-8} l5 2`,C.fire,2));
    o.art.push(ellipse(690,330,14,8,'#55505a',C.homeLine),circle(703,322,6,'#55505a',C.homeLine),path('M676 328 q-12 -6 -8 -18',C.homeLine,3));
    // Livestock (0.10): the milk cow by the byre, the pigs in a pen in front of the fence, and the bee skeps beside the house.
    o.art.push(ellipse(350,392,40,22,'#8a7a66',C.woodLine),circle(396,376,13,'#8a7a66',C.woodLine),ellipse(340,388,12,8,'#d9cfbb',null),path('M402 366 l8 -8 M390 366 l-6 -8',C.woodLine,3),path('M312 388 q-12 4 -10 18',C.woodLine,3));
    for(const x of [326,340,362,376])o.art.push(line(x,410,x,430,C.woodLine,5));
    o.art.push(rect(96,522,196,56,'#3a3128',C.woodLine,{rx:4}),line(96,540,292,540,C.woodLine,2));
    for(const [x,y] of [[150,556],[222,560]])o.art.push(ellipse(x,y,24,13,'#c79a94',C.woodLine),circle(x+24,y-4,9,'#c79a94',C.woodLine),ellipse(x+31,y-3,4,3,'#a87a76',null),path(`M${x-24} ${y-4} q-8 -6 -2 -10`,C.woodLine,2));
    for(const x of [812,852])o.art.push(tag('path',{d:`M${x-16} 372 q0 -34 16 -34 q16 0 16 34 z`,fill:'#b79a5a',stroke:C.woodLine}),line(x-13,360,x+13,360,C.woodLine,1),line(x-10,350,x+10,350,C.woodLine,1),circle(x,366,3,C.dark));
    o.over.push(text(832,392,'Bee skeps',{fill:C.muted,'font-size':12}));hot(o,'pet:cow',304,352,112,82,'Cow',{ly:448,size:12,aria:'Pet the cow'});hot(o,'pet:pigs',96,522,196,56,'Pigs',{ly:594,size:12,aria:'Pet the pigs'});
    o.over.push(text(170,292,'Kitchen garden',{fill:C.muted,'font-size':12}));hot(o,'pet:hens',420,400,116,62,'Hens',{ly:476,size:12,aria:'Pet the hens'});hot(o,'pet:cat',662,304,56,40,'Cat',{ly:358,size:12,aria:'Pet the cat'});
    people(o,G,state,'farm',560,410,100);
    exit(o,'garden',792,452,86,76,'Your garden →',{anchor:'end',lx:892,ly:444});
  }
  function lane(o,G,state,night){
    o.art.push(sky(night,220),rect(0,220,W,380,C.grass),poly('380,600 520,600 470,220 440,220',C.road),poly('0,430 0,470 420,400 424,380',C.road,null,{opacity:.8}),poly('0,262 0,292 444,296 446,276',C.road,null,{opacity:.8}));
    for(const [x,y,r] of [[60,330,40],[150,300,34],[30,250,28],[230,270,26]])o.art.push(treeAt(x,y,r));
    for(const x of [300,340,560,600])o.art.push(ellipse(x,300,36,16,C.tree,C.treeLine));
    o.art.push(rect(400,196,34,26,C.building,C.woodLine),rect(440,190,40,32,C.building,C.woodLine),rect(486,198,30,24,C.home,C.homeLine),lamp(560,330),line(640,400,640,330,C.woodLine,5),poly('600,336 690,336 700,346 690,356 600,356',C.wood,C.woodLine),poly('680,362 590,362 580,372 590,382 680,382',C.wood,C.woodLine),gate(410,560,80,34));
    exit(o,'town',390,180,140,60,'Market square ↑',{ly:172});exit(o,'woods',0,400,300,90,'← Woods',{anchor:'start',lx:10,ly:486});
    exit(o,'mill',0,246,150,60,'← Dust mill and mountains',{anchor:'start',lx:10,ly:240});exit(o,'garden',380,540,140,60,'↓ Your garden',{ly:532});
  }
  function town(o,G,state,night){
    o.art.push(rect(0,0,W,H,night?C.nightSky:C.sky),rect(0,40,W,560,C.ground),rect(150,170,600,290,'#34363f','#565a66',{rx:6,'stroke-dasharray':'4 4'}));
    const short=id=>G.PLACES[id].name.replace(/’s house$/,'').replace(/’ home$/,'').replace('Carpenter’s workshop','Workshop').replace('Supplies seller','Supplies').replace('Empty storefront','Storefront');
    const b=(id,x,y,w,h,homeStyle)=>{o.art.push(houseAt(x,y,w,h,homeStyle?C.home:C.building,homeStyle?C.homeLine:C.woodLine));exit(o,id,x-8,y-h*0.5,w+16,h*1.5+4,short(id),{size:11,ly:y+h+15});};
    ['house1','house2','house3','house4'].forEach((id,i)=>b(id,56+i*150,80,96,56,true));
    b('workshop',664,80,110,56);b('supplies',24,196,104,56);b('storefront',24,388,104,54);o.art.push(poly('0,306 150,312 150,344 0,350',C.road));exit(o,'lane',0,300,150,56,'← Road home',{size:12,anchor:'start',lx:8,ly:296});b('inn',300,236,120,74);b('tavern',480,236,120,74);b('eatery',772,230,104,60);
    b('parents',24,500,104,56,true);['houseA','houseB','houseC','houseD'].forEach((id,i)=>b(id,176+i*140,500,96,56,true));
    for(const [x,y] of [[176,190],[236,190],[640,190],[700,190],[176,410],[640,410]])o.art.push(rect(x,y+14,44,22,C.wood,C.woodLine),poly(`${x-4},${y+14} ${x+48},${y+14} ${x+40},${y} ${x+4},${y}`,C.accent,C.woodLine));
    for(const [x,y] of [[292,196],[608,196],[330,384],[608,384]])o.art.push(lamp(x,y));
    o.art.push(line(256,440,256,392,C.woodLine,5),rect(240,370,32,24,C.wood,C.accent,{rx:2}),poly('236,370 256,356 276,370',C.roof,C.woodLine));
    o.art.push(rect(780,470,96,60,'#2b2f36',C.stoneLine,{'stroke-dasharray':'5 3',rx:4}));for(const x of [800,828,856])o.art.push(tag('path',{d:`M${x-5} 512 v-12 a5 5 0 0 1 10 0 v12 z`,fill:C.snow}));
    exit(o,'cemetery',774,464,108,72,'Cemetery',{size:11,ly:550});
    // 0.11: the east road leaves the square for the bridge and the river bank (stand-in).
    o.art.push(poly('750,374 900,368 900,402 750,406',C.road));exit(o,'river',770,360,130,54,'River bank →',{size:12,anchor:'end',lx:892,ly:356});
    hot(o,'mailbox',232,352,48,92,'Mailbox',{size:12,ly:456});
    people(o,G,state,'market',420,420,100);
    o.art.push(poly('730,560 760,600 690,600 700,560',C.road));exit(o,'wilderness',688,556,86,44,'↓ South road',{size:12,ly:550,lx:730,aria:'South road to the wilderness'});
  }
  function woods(o,G,state,night){
    o.art.push(sky(night,150),rect(0,150,W,450,'#27302a'),poly('0,520 0,600 300,600 520,330 560,150 520,150 470,320 240,500',C.road,null,{opacity:.85}));
    o.art.push(path('M900 190 C780 260 800 360 700 430 C640 480 660 540 620 600',C.water,26),path('M900 190 C780 260 800 360 700 430 C640 480 660 540 620 600',C.waterLight,2,{'stroke-dasharray':'3 14'}));
    for(const [x,y,r] of [[70,210,46],[170,180,40],[270,220,44],[380,190,38],[110,330,50],[330,330,40],[640,200,44],[730,170,36],[840,300,40],[420,470,44],[860,470,48],[800,560,40]])o.art.push(treeAt(x,y,r));
    for(const [x,y] of [[180,440],[210,460],[150,462]])o.art.push(ellipse(x,y,20,11,C.plant,C.treeLine,),circle(x+4,y-3,2.5,C.accent));
    spot(o,G,'forage',130,420,110,60,'Forage');spot(o,G,'pan',650,400,110,70,'Pan for Dust');spot(o,G,'observe',760,250,110,70,'Observe the stream');spot(o,G,'wander',300,400,110,70,'Wander');spot(o,G,'walk',440,230,110,70,'Long walk');
    exit(o,'lane',0,510,220,90,'← Road to town',{anchor:'start',lx:10,ly:504});exit(o,'mountains',490,130,110,70,'Mountains ↑',{ly:124});
  }
  function mountains(o,G,state,night){
    o.art.push(sky(night,420),poly('0,420 150,150 330,420',C.mountain,C.mountainLine),poly('220,420 470,60 720,420',C.mountain,C.mountainLine),poly('600,420 760,200 900,400 900,420',C.mountain,C.mountainLine),poly('118,208 150,150 184,210 150,196',C.snow),poly('420,132 470,60 522,134 470,112',C.snow),rect(0,410,W,190,'#33353d'));
    o.art.push(path('M430 600 C470 520 380 470 450 400 C500 350 470 300 520 250',C.road,10,{'stroke-dasharray':'2 18'}),path('M560 250 C600 330 690 380 720 470 C740 530 800 560 900 580',C.water,8));
    for(const [x,y] of [[250,470],[610,520],[330,540],[160,520]])o.art.push(poly(`${x-22},${y+14} ${x-8},${y-10} ${x+14},${y-6} ${x+24},${y+14}`,C.stone,C.stoneLine));
    o.art.push(rect(830,548,30,22,C.building,C.woodLine),circle(830,562,8,'none',C.accent));exit(o,'mill',770,520,130,70,'Dust mill, below →',{anchor:'end',lx:892,ly:514,size:12});
    // The mine's opening is a cave (creator, after 0.9). It cannot be entered until mining is built.
    o.art.push(tag('path',{d:'M560 400 v-34 a26 26 0 0 1 52 0 v34 z',fill:C.dark,stroke:C.snow,'stroke-width':2}));hot(o,'say:The cave leads into the diggings. There is nothing for you to do in the mine yet.',552,336,68,68,'Mine',{ly:330,size:12,aria:'The mine cave'});
    spot(o,G,'trail',400,300,150,110,'Mountain trail');exit(o,'woods',370,540,150,60,'↓ Woods',{ly:534});
  }
  function wilderness(o,G,state,night){
    o.art.push(sky(night,200),rect(0,200,W,400,'#252a26'),poly('0,560 0,600 260,600 360,430 330,420',C.road,null,{opacity:.7}),poly('330,420 360,430 900,330 900,312',C.road,null,{opacity:.45}));
    for(const [x,y,rx,ry] of [[140,300,90,44],[330,260,70,36],[520,310,110,50],[740,270,100,46],[640,430,120,54],[840,460,80,50],[430,520,100,46],[200,440,70,36]])o.art.push(ellipse(x,y,rx,ry,'#2c3a30',C.treeLine),path(`M${x-rx*0.6} ${y} q${rx*0.2} -${ry} ${rx*0.5} -${ry*0.2} q${rx*0.3} -${ry*0.9} ${rx*0.6} 0`,C.treeLine,2));
    for(const [x,y,r] of [[60,230,30],[860,240,34],[450,220,26]])o.art.push(treeAt(x,y,r));
    if(state.bush){o.extra.push(ellipse(300,360,34,24,C.plant,C.treeLine));for(const [dx,dy] of [[-14,-6],[4,-12],[16,2],[-4,6]])o.extra.push(circle(300+dx,360+dy,3,C.accent));hot(o,'panel:activities',260,330,80,60,'The bush',{ly:406});}
    spot(o,G,'venture',430,270,200,90,'Search the thickets');exit(o,'town',0,540,240,60,'← South road to town',{anchor:'start',lx:10,ly:534});
    hot(o,'say:The road goes on through the wilderness to the larger settlement. It is too far to walk.',740,296,160,50,'To the larger settlement →',{exit:true,anchor:'end',lx:892,ly:290,size:12});
  }
  // Inside a business: the same room with one or two things that tell the places apart. The text in G.PLACES and the townspeople's lines decide what is drawn.
  function business(o,G,state,night,id){
    o.art.push(room(night),windowAt(150,140,90,80,night),door(740,190,70,210));
    const counter=(x,w)=>rect(x,330,w,16,C.wood,C.woodLine,{rx:2})+rect(x+6,346,w-12,56,'#57492f',C.woodLine);
    if(id==='inn'){o.art.push(counter(330,220),rect(360,150,160,90,C.wall,C.woodLine));for(let i=0;i<8;i++)o.art.push(circle(380+(i%4)*40,176+Math.floor(i/4)*34,4,C.accent),line(380+(i%4)*40,180+Math.floor(i/4)*34,380+(i%4)*40,194+Math.floor(i/4)*34,C.accent,2));for(let i=0;i<6;i++)o.art.push(rect(590+i*14,380-i*30,120-i*14,30,C.wood,C.woodLine));o.over.push(text(440,142,'Room keys',{fill:C.muted,'font-size':12}));}
    if(id==='tavern'){o.art.push(counter(300,280),rect(420,312,18,18,C.accent,C.woodLine),ellipse(640,300,34,44,C.wood,C.woodLine),ellipse(640,300,34,14,'none',C.woodLine),tableAt(500,512,280),rect(520,556,240,10,C.wood,C.woodLine));o.over.push(text(429,304,'Puzzle box',{fill:C.muted,'font-size':12}),text(640,502,'Tables',{fill:C.muted,'font-size':12}));hot(o,'panel:party-panel',494,486,292,100,'',{quiet:true,aria:'Tables: meals with company'});}
    if(id==='supplies'){o.art.push(counter(300,260),rect(300,130,260,10,C.wood,C.woodLine),rect(300,200,260,10,C.wood,C.woodLine));for(let i=0;i<6;i++)o.art.push(rect(312+i*42,100,24,30,C.stone,C.snow,{rx:5}),rect(312+i*42,170,24,30,C.stone,C.snow,{rx:5}));for(const x of [330,380])o.art.push(rect(x,302,22,28,C.stone,C.snow,{rx:5}));hot(o,'panel:shop-panel',296,96,268,250,'Seeds, Dust and pantry meals',{ly:86});}
    // The bakehouse (the place with the id `eatery`): a domed oven, a kneading trough and loaves on a shelf.
    if(id==='eatery'){o.art.push(tag('path',{d:'M320 400 v-110 a100 100 0 0 1 200 0 v110 z',fill:C.stone,stroke:C.stoneLine,'stroke-width':2}),tag('path',{d:'M380 400 v-60 a40 40 0 0 1 80 0 v60 z',fill:C.dark,stroke:C.stoneLine}),poly('400,400 414,366 424,384 436,360 446,400',C.fire),rect(560,160,150,10,C.wood,C.woodLine));for(let i=0;i<4;i++)o.art.push(ellipse(580+i*36,152,15,9,'#c9a36b',C.woodLine));o.art.push(rect(420,500,200,40,C.wood,C.woodLine,{rx:3}),rect(430,540,10,30,C.wood,C.woodLine),rect(600,540,10,30,C.wood,C.woodLine),line(660,400,700,300,C.woodLine,5),ellipse(706,292,20,8,C.wood,C.woodLine));o.over.push(text(420,180,'Oven',{fill:C.muted,'font-size':12}),text(520,490,'Kneading trough',{fill:C.muted,'font-size':12}));}
    if(id==='workshop'){o.art.push(rect(300,330,300,14,C.wood,C.woodLine),rect(312,344,10,56,C.wood,C.woodLine),rect(578,344,10,56,C.wood,C.woodLine),path('M350 322 h80 l10 -18 h-90 z',C.snow,2),line(470,300,520,328,C.snow,5));for(let i=0;i<5;i++)o.art.push(rect(600+i*6,300-i*16,120,14,C.wood,C.woodLine));o.over.push(text(662,222,'Timber',{fill:C.muted,'font-size':12}));hot(o,'panel:activities',296,290,310,116,'Workbench',{ly:282});}
    people(o,G,state,id,130,490,90);
    exit(o,'town',740,190,70,210,'Market square →',{ly:182,lx:770});
  }
  // Outside a home. One shared view for every house for now (docs/world-and-scenes.md).
  function house(o,G,state,night,id){
    o.art.push(sky(night,240),rect(0,240,W,360,C.ground),poly('210,200 450,60 690,200',C.roof,C.woodLine),rect(240,200,420,220,C.home,C.homeLine),door(410,270,80,150),windowAt(290,260,60,60,night),windowAt(550,260,60,60,night),lamp(720,350),poly('410,420 490,420 560,600 340,600',C.road),poly('560,560 900,500 900,560 600,600',C.road,null,{opacity:.8}));
    if(id==='storefront'){o.art.push(rect(270,250,110,90,C.wood,C.woodLine),line(270,295,380,295,C.woodLine,2),rect(520,250,110,90,C.wood,C.woodLine),line(520,295,630,295,C.woodLine,2));o.over.push(text(450,240,'Shuttered and empty',{fill:C.muted,'font-size':12}));}
    people(o,G,state,id,150,520,96);
    exit(o,'town',760,480,140,100,'Market square →',{anchor:'end',lx:892,ly:472});
  }
  function mill(o,G,state,night){
    o.art.push(sky(night,220),rect(0,220,W,380,C.grass),path('M0 250 C160 270 220 330 330 360',C.water,22),ellipse(400,380,120,54,C.water,C.waterLight),path('M510 400 C640 440 760 500 900 520',C.water,30),houseAt(470,210,230,150),circle(470,330,62,'none',C.accent),circle(470,330,8,C.accent));
    for(let i=0;i<8;i++){const a=i*Math.PI/4;o.art.push(line(470,330,470+Math.cos(a)*62,330+Math.sin(a)*62,C.accent,3));}
    o.over.push(text(380,384,'Mill pond',{fill:C.waterLight,'font-size':12,'font-style':'italic'}));
    people(o,G,state,'mill',240,530,100);exit(o,'lane',760,440,140,110,'Road to town →',{anchor:'end',lx:892,ly:560});exit(o,'mountains',0,226,180,70,'← Mountains',{anchor:'start',lx:10,ly:222});
  }
  // The river bank (0.11, creator D-106): a river with the outlines of the day's fish. The outlines come from G.fishLeft(state), so they are in the
  // extra layer and a base picture shows the empty river.
  function river(o,G,state,night){
    o.art.push(sky(night,170),rect(0,170,W,70,C.grass),rect(0,236,W,250,C.water),poly('0,480 900,470 900,600 0,600',C.grass,C.treeLine));
    for(const [x,y,r] of [[330,150,34],[470,160,28],[620,150,36],[770,158,30],[880,150,26]])o.art.push(treeAt(x,y,r));
    for(const [x,y,w] of [[120,290,150],[420,270,200],[650,340,170],[250,400,220],[560,440,180],[60,450,120]])o.art.push(path(`M${x} ${y} q${w/4} -8 ${w/2} 0 t${w/2} 0`,C.waterLight,2,{opacity:.5}));
    // The bridge carries the east road over the river.
    o.art.push(rect(0,196,280,26,C.stone,C.stoneLine),rect(0,186,280,10,C.stone,C.stoneLine));
    for(const x of [20,150])o.art.push(tag('path',{d:`M${x} 300 V${250} a50 44 0 0 1 100 0 V300`,fill:'none',stroke:C.stoneLine,'stroke-width':10}),rect(x-14,222,14,80,C.stone,C.stoneLine));
    o.art.push(rect(256,222,14,80,C.stone,C.stoneLine),ellipse(470,520,150,30,C.ground,C.treeLine));
    for(const x of [40,70,96,700,730,764,800,850])for(const d of [-6,0,7])o.art.push(line(x+d,492,x+d*1.8,452,C.plant,2));
    const at=[[330,330],[540,400],[730,310]],half={small:22,medium:36,large:54};
    for(const f of G.fishLeft(state)){const [x,y]=at[f.spot],r=half[f.size];
      o.extra.push(tag('path',{d:`M${x-r} ${y} q${r*0.8} -${r*0.55} ${r*1.5} 0 l${r*0.5} -${r*0.4} v${r*0.8} l-${r*0.5} -${r*0.4} q-${r*0.7} ${r*0.55} -${r*1.5} 0 z`,fill:C.dark,'fill-opacity':.45,stroke:C.dark,'stroke-width':2.5,'stroke-linejoin':'round'}));
      hot(o,'fish:'+f.spot,x-r-12,y-r*0.6-10,r*2+24,r*1.2+20,f.size[0].toUpperCase()+f.size.slice(1)+' fish',{size:12,aria:`A ${f.size} fish. Cast for it`});}
    if(!G.fishLeft(state).length)o.over.push(text(480,350,G.fishPool(state).length?'The pools are fished out for today.':'No fish are showing today.',{fill:C.waterLight,'font-style':'italic'}));
    exit(o,'town',0,520,220,80,'← Market square',{anchor:'start',lx:10,ly:514});
  }
  function cemetery(o,G,state,night){
    o.art.push(sky(night,230),rect(0,230,W,370,C.ground),rect(60,300,780,16,C.stone,C.stoneLine),rect(60,300,16,280,C.stone,C.stoneLine),rect(824,300,16,200,C.stone,C.stoneLine),treeAt(760,220,44));
    for(const [x,y] of [[180,400],[300,400],[420,400],[540,400],[660,400],[240,500],[360,500],[480,500],[600,500]])o.art.push(tag('path',{d:`M${x-18} ${y+30} v-34 a18 18 0 0 1 36 0 v34 z`,fill:C.stone,stroke:C.snow}));
    for(const [x,y] of [[130,290],[420,288]])o.art.push(path(`M${x-10} ${y-4} l10 6 l10 -6`,C.dark,4),circle(x,y+2,4,C.dark));
    hot(o,'pet:crows',100,268,350,40,'',{quiet:true,aria:'The crows'});people(o,G,state,'cemetery',150,566,90);exit(o,'town',760,510,140,90,'Market square →',{anchor:'end',lx:892,ly:504});
  }
  const INSIDE=['inn','tavern','supplies','eatery','workshop'];
  // Which scene a save is looking at, and the picture file that scene uses.
  const sceneOf=(state,roomKey)=>state.location==='home'?'home-'+(roomKey||'main'):state.location;
  const fileOf=scene=>/^house|^parents$/.test(scene)?'house':scene;
  const list=G=>[...Object.keys(G.ROOMS).map(r=>'home-'+r),...Object.keys(G.LOCATIONS).filter(id=>id!=='home'),...Object.keys(G.VISITABLE)];
  function title(G,scene){return scene.startsWith('home-')?`Cottage · ${G.ROOMS[scene.slice(5)].name}`:G.locationInfo(scene).name;}
  // options: night (boolean), mode 'play' | 'base', picture (URL of a painted picture, play mode only).
  function svg(G,state,scene,options){
    const opt=options||{},night=!!opt.night,o={art:[],start:[],extra:[],over:[]};
    if(scene.startsWith('home-'))cottage(o,G,state,night,scene.slice(5));
    else if(scene==='garden')garden(o,G,state,night);
    else if(scene==='farm')farm(o,G,state,night);
    else if(scene==='lane')lane(o,G,state,night);
    else if(scene==='town')town(o,G,state,night);
    else if(scene==='woods')woods(o,G,state,night);
    else if(scene==='mountains')mountains(o,G,state,night);
    else if(scene==='wilderness')wilderness(o,G,state,night);
    else if(scene==='mill')mill(o,G,state,night);
    else if(scene==='cemetery')cemetery(o,G,state,night);
    else if(scene==='river')river(o,G,state,night);
    else if(INSIDE.includes(scene))business(o,G,state,night,scene);
    else house(o,G,state,night,scene);
    const base=opt.mode==='base',head={viewBox:`0 0 ${W} ${H}`,xmlns:'http://www.w3.org/2000/svg'};
    if(base)return tag('svg',{...head,width:1536,height:1024},rect(0,0,W,H,C.bg)+o.art.join('')+o.start.join(''));
    const back=opt.picture?tag('image',{href:opt.picture,x:0,y:0,width:W,height:H,preserveAspectRatio:'xMidYMid slice'}):tag('g',{class:'art'},o.art.join('')+o.start.join(''));
    return tag('svg',{...head,class:'scene-svg',role:'group','aria-label':title(G,scene)},back+tag('g',{class:'extra'},o.extra.join(''))+tag('g',{class:'over'},o.over.join('')));
  }
  return {svg,list,sceneOf,fileOf,title,WIDTH:W,HEIGHT:H};
});
