/* The Dimming — deterministic rules, independent of the browser UI. */
(function (root, factory) {
  const rules = factory();
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else root.Dimming = rules;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 6, MAX_ENERGY = 100;
  const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
  const WEEKDAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const PHASES = [
    {name:'Early morning', time:'5:00 AM', meal:'Breakfast'},
    {name:'Morning', time:'7:00 AM', meal:'Lunch'},
    {name:'Afternoon', time:'12:00 PM', meal:'Dinner'},
    {name:'Evening', time:'6:00 PM'},
    {name:'Night', time:'Night'}
  ];
  const LOCATIONS = {
    home: {name:'Home', subtitle:'Your cottage', day:'A faint grey light rests against the window. The cottage is quiet, with a few familiar belongings and the work your father left in your hands.', night:'The window reflects the warm lamplight. Beyond it the stars are sharp and countless. Your rocking chair sits near the window.'},
    garden: {name:'Garden', subtitle:'Behind the cottage', day:'The garden beds lie beneath a muted violet sky. There is always something to tend here, even on the quietest days.', night:'The beds are still beneath the stars. A small lantern marks the path back to the cottage.'},
    town: {name:'Town', subtitle:'The village lane', day:'Familiar faces pass along the lane. A few lamps burn even in the day, and someone calls a greeting from a doorway.', night:'Lamplight spills from shuttered windows. The lane is quieter now, but you still feel at home.'},
    woods: {name:'Woodland path', subtitle:'A safe path near town', day:'Tall trees rise above the path. Their leaves are unusually lush near the stream. You can wander here without worrying about danger.', night:'The trees frame a clear, star-filled sky. You follow the familiar path, well within the safe woods.'}
  };
  const ACTIVITIES = {
    wash:{label:'Wash and brush your teeth', location:'home', cost:0, once:true, result:'You wash up and feel ready for the day.'},
    tidy:{label:'Tidy the cottage', location:'home', cost:10, once:true, result:'You sweep the floor and put the cottage in order.'},
    water:{label:'Water the garden', location:'garden', cost:10, once:true, result:'You water the beds carefully.'},
    weed:{label:'Clear the garden beds', location:'garden', cost:20, once:true, result:'You pull weeds and clear the beds.'},
    // Retired in 0.5.2: talking is now the talk action, which asks which neighbor. The id stays so older saves that completed it still load.
    chat:{label:'Talk with a neighbor', location:'town', cost:0, once:true, retired:true, result:'You catch up with a familiar face. It is good to be among friends.'},
    visit:{label:'Visit your parents', location:'town', cost:0, once:true, result:'Your parents are settling into retirement. They remind you that you are always welcome at their table.'},
    wander:{label:'Wander along the path', location:'woods', cost:0, result:'You take in the quiet woodland and listen to the stream.'},
    forage:{label:'Forage', location:'woods', cost:15, result:'You gather a handful of wild herbs.', item:'wildHerb'},
    pan:{label:'Pan for Dust', location:'woods', cost:25, result:'You carefully pan the stream and collect a small measure of Dust.', item:'dust'},
    walk:{label:'Take a long woodland walk', location:'woods', cost:25, result:'You take the longer trail and return pleasantly tired.'},
    observe:{label:'Observe the stream', location:'woods', cost:0, result:'The water carries very fine particles. The tallest trees stand near its banks.'}
  };
  // Provisional content and balance; crop rules are data-driven.
  const GARDEN = {beds:6, spacesPerBed:4, dustDays:7, neglectLimit:3, plantCost:2, harvestCost:3, removeCost:2, dustCost:5};
  const PLANTS = {
    silverleaf:{name:'Silverleaf', seed:'silverleafSeed', seasons:['Spring','Summer'], days:3, harvest:{part:'leaves',item:'silverleafLeaf',quantity:2,regrow:2}},
    emberroot:{name:'Emberroot', seed:'emberrootSeed', seasons:['Spring','Autumn'], days:4, harvest:{part:'root',item:'emberrootRoot',quantity:1,regrow:0,returnSeed:1}}
  };
  const V3_ITEMS = ['wildHerb','dust','silverleafSeed','emberrootSeed','silverleafLeaf','emberrootRoot'];
  const ITEMS = {wildHerb:{name:'Wild herbs'},dust:{name:'Dust'},silverleafSeed:{name:'Silverleaf seeds'},emberrootSeed:{name:'Emberroot seeds'},silverleafLeaf:{name:'Silverleaf leaves'},emberrootRoot:{name:'Emberroot roots'},
    driedSilverleaf:{name:'Dried silverleaf'},driedWildHerb:{name:'Dried wild herbs'},groundEmberroot:{name:'Ground emberroot'},
    rareMushroom:{name:'Rare mushrooms'},
    calmingTea:{name:'Calming tea'},growthTonic:{name:'Growth tonic'},warmingDraught:{name:'Warming draught'},bitterDraught:{name:'Bitter draught'}};
  // Herbalism 0.3. All names, properties, recipes, effects and costs below are provisional test content.
  const EQUIPMENT = {dryingRack:{name:'Drying rack'},mortar:{name:'Mortar and pestle'},kettle:{name:'Kettle'}};
  const PROPERTIES = {soothing:{name:'Soothing',potion:'calmingTea'},quickening:{name:'Quickening',potion:'growthTonic'},warming:{name:'Warming',potion:'warmingDraught'},bitter:{name:'Bitter',potion:'bitterDraught'}};
  // Each ingredient or preparation has two properties. A brew of two ingredients expresses the property they share.
  const INGREDIENTS = {silverleafLeaf:['quickening','bitter'],driedSilverleaf:['soothing','quickening'],wildHerb:['bitter','soothing'],driedWildHerb:['soothing','warming'],emberrootRoot:['warming','bitter'],groundEmberroot:['warming','quickening']};
  const PROCESSES = {
    dry:{name:'Dry',equipment:'dryingRack',cost:2,overnight:true,capacity:6,outputs:{silverleafLeaf:'driedSilverleaf',wildHerb:'driedWildHerb'}},
    grind:{name:'Grind',equipment:'mortar',cost:5,outputs:{emberrootRoot:'groundEmberroot'}}
  };
  const BREW = {equipment:'kettle',cost:10};
  const POTIONS = {
    calmingTea:{description:'A mild tea for restless nights. Customers ask for it.'},
    growthTonic:{description:'Poured on the beds, it gives tended plants an extra day of growth overnight.',use:'garden'},
    warmingDraught:{description:'Restores some energy once a day.',use:'energy',energy:25},
    bitterDraught:{description:'Unpleasant, with no known use.'}
  };
  const INHERITED_RECIPES = ['driedSilverleaf+driedWildHerb','driedSilverleaf+groundEmberroot'];
  // Making a living 0.4. Customers, prices, order rules, shop stock and the currency are provisional test content.
  // The farm family is the creator's. The tavern keeper and the trader are anonymous placeholders.
  const CUSTOMERS = {farmFamily:{name:'Asher and Fran',people:['asher','fran']},tavernKeeper:{name:'The tavern keeper'},trader:{name:'A traveling trader'}};
  const LEGACY_CUSTOMERS = {neighbor:'farmFamily',farmer:'farmFamily'};
  const REQUEST_NOTES = {'farmFamily:calmingTea':'For Mitzie’s nightmares. She is convinced she has seen a monster.'};
  const PRICES = {calmingTea:6,warmingDraught:8,growthTonic:10};
  const ORDERS = {capacity:3,history:10,maxQuantity:9};
  // A new request arrives overnight while the box has room. Requests follow this fixed rotation so the rules stay deterministic.
  const ORDER_ROTATION = [
    {customer:'farmFamily',item:'calmingTea',quantity:1},{customer:'tavernKeeper',item:'warmingDraught',quantity:1},{customer:'farmFamily',item:'growthTonic',quantity:1},
    {customer:'farmFamily',item:'calmingTea',quantity:2},{customer:'trader',item:'warmingDraught',quantity:2},{customer:'tavernKeeper',item:'calmingTea',quantity:1}
  ];
  const SHOP = {silverleafSeed:{name:'Silverleaf seed',price:2},emberrootSeed:{name:'Emberroot seed',price:3},dust:{name:'Dust',price:6},pantryMeal:{name:'Pantry meal',price:4,pantry:true}};
  const coins=n=>`${n} coin${n===1?'':'s'}`;
  const customerName=o=>{const c=CUSTOMERS[o.customer];return c.people?c.name:c.name[0].toLowerCase()+c.name.slice(1);};
  const pendingOrders=s=>s.orders.filter(o=>o.status!=='fulfilled');
  function addOrder(n){const t=ORDER_ROTATION[n.orderCount%ORDER_ROTATION.length];n.orders.push({id:n.orderCount,customer:t.customer,item:t.item,quantity:t.quantity,reward:PRICES[t.item]*t.quantity,day:n.absoluteDay,status:'open'});n.orderCount++;}
  const initialTrade = day => {const n={money:0,orders:[],orderCount:0,absoluteDay:day};addOrder(n);delete n.absoluteDay;return n;};
  // World and community 0.5. The four weather kinds, their effects, the 28-day moon and the farm family come from the creator.
  // Every number here (odds, chances, yields, friendship gains) and every line of dialogue is provisional.
  const WEATHERS = {clear:{name:'Clear'},rain:{name:'Rain'},mist:{name:'Mist'},storm:{name:'Storm'}};
  const WEATHER = {odds:[['clear',55],['rain',20],['mist',15],['storm',10]],dustGain:1,rainForage:2,stormDamage:0.25};
  const MOON = {cycle:28,fullDay:14,mushroomChance:0.5,phases:[[0,'New moon'],[6,'Waxing crescent'],[7,'First quarter'],[13,'Waxing gibbous'],[14,'Full moon'],[20,'Waning gibbous'],[21,'Last quarter'],[27,'Waning crescent']]};
  const PEOPLE = {
    asher:{name:'Asher',role:'Farmer, married to Fran',talk:'Asher tells you about the farm. He and Fran sell what they can spare to businesses around town.'},
    fran:{name:'Fran',role:'Farmer, married to Asher',talk:'Fran says Mitzie has been waking in the night. She hopes the tea will help her sleep.'},
    mitzie:{name:'Mitzie',role:'Their small daughter',talk:'Mitzie tells you, very seriously, that she has seen a monster.'}
  };
  // Creator rule (0.5.2): each day a villager is not spoken to costs 1 friendship. Stand-in: friendship cannot fall below 0.
  const FRIENDSHIP = {talk:1,decay:1};
  // Difficulty (creator rule, 0.5.1): for each ingredient in a potion's recipe, the days its plant takes to fully grow, plus 1 if it needs processing.
  // Foraged ingredients take 0 days. Stand-in: the recipe used is the family book's inherited one, or the easiest pair when there is none.
  function ingredientDifficulty(id){
    let raw=id,processed=0;for(const p of Object.values(PROCESSES))for(const [from,to] of Object.entries(p.outputs))if(to===id){raw=from;processed=1;}
    const plant=Object.values(PLANTS).find(p=>p.harvest.item===raw);return (plant?plant.days:0)+processed;
  }
  const pairDifficulty=key=>key.split('+').reduce((sum,id)=>sum+ingredientDifficulty(id),0);
  function potionDifficulty(potion){
    const makes=key=>{const r=brewResult(...key.split('+'));return !!r&&r.potion===potion;};
    const inherited=INHERITED_RECIPES.find(makes);if(inherited)return pairDifficulty(inherited);
    const ids=Object.keys(INGREDIENTS),all=[];for(const a of ids)for(const b of ids)if(a<b&&makes(pairKey(a,b)))all.push(pairDifficulty(pairKey(a,b)));
    return all.length?Math.min(...all):0;
  }
  const orderFriendship=o=>CUSTOMERS[o.customer].people?potionDifficulty(o.item)*o.quantity:0;
  // Places on the town map (0.5.1). The layout follows the creator's description; every name and detail is a generic placeholder.
  const PLACES = {
    inn:{name:'Inn',kind:'Business',detail:'Rooms for travelers passing through.'},
    tavern:{name:'Tavern',kind:'Business',detail:'Meals, drinks and town gossip.'},
    market:{name:'Market square',kind:'Public place',detail:'Stalls around the inn and tavern. Town food sellers and traveling traders set up here.'},
    supplies:{name:'Supplies seller',kind:'Business',detail:'Seeds, Dust and pantry meals.'},
    eatery:{name:'Eatery',kind:'Business',detail:'A small place to eat.'},
    workshop:{name:'Workshop',kind:'Business',detail:'A tradesperson’s workshop.'},
    storefront:{name:'Empty storefront',kind:'Business',detail:'A shop front that could be bought one day.'},
    parents:{name:'Parents’ home',kind:'Home',detail:'A smaller home for your parents’ retirement.'},
    houses:{name:'Four houses',kind:'Homes',detail:'A group of four family homes.'},
    houseA:{name:'House',kind:'Home',detail:'A family home.'},
    houseB:{name:'House',kind:'Home',detail:'A family home.'},
    houseC:{name:'House',kind:'Home',detail:'A family home.'},
    houseD:{name:'House',kind:'Home',detail:'A family home.'},
    cottage:{name:'Herbalist’s cottage',kind:'Home',detail:'Your home, garden and order box.'},
    farm:{name:'Asher and Fran’s farm',kind:'Farm',detail:'A small farm. Asher, Fran and Mitzie live here and sell what they can spare in town.'},
    woods:{name:'Woods',kind:'Wild place',detail:'Safe woodland with a path. Wild herbs grow here, and rare mushrooms under a full moon.'},
    mountains:{name:'Mountains',kind:'Wild place',detail:'High ground above the town. The stream begins here.'},
    mine:{name:'Mining area',kind:'Work site',detail:'Diggings in the mountainside.'},
    springs:{name:'Hot springs',kind:'Wild place',detail:'Warm pools where certain flowers grow.'},
    stream:{name:'Mountain stream',kind:'Water',detail:'Runs down from the mountains to the mill. It carries Dust, and people pan here.'},
    mill:{name:'Dust mill',kind:'Business',detail:'A family-run mill on the stream. Fine Dust settles in its still pond.'},
    river:{name:'River',kind:'Water',detail:'Below the mill the stream widens and flows on through the town.'},
    bridge:{name:'Bridge',kind:'Public place',detail:'Carries the main road over the river.'},
    cemetery:{name:'Cemetery',kind:'Public place',detail:'A quiet burial ground at the edge of town.'},
    roadWest:{name:'West road',kind:'Road',detail:'Leads to a smaller settlement.'},
    roadEast:{name:'East road',kind:'Road',detail:'Leads to a larger settlement. Traveling merchants come this way.'},
    roadSouth:{name:'South road',kind:'Road',detail:'Leads out toward the wilderness.'}
  };
  // Chance comes from the saved seed, the day and a salt, so the same save always plays out the same way.
  function roll(seed,day,salt){let h=(seed^Math.imul(day+1,0x9E3779B1)^Math.imul(salt+1,0x85EBCA6B))>>>0;h=Math.imul(h^h>>>16,0x7FEB352D);h=Math.imul(h^h>>>15,0x846CA68B);return ((h^h>>>16)>>>0)/4294967296;}
  function weatherFor(seed,day){if(day===0)return 'clear';const total=WEATHER.odds.reduce((a,o)=>a+o[1],0);let r=roll(seed,day,0)*total;for(const [id,weight] of WEATHER.odds){if(r<weight)return id;r-=weight;}return WEATHER.odds[0][0];}
  const moonPhase=day=>{const d=day%MOON.cycle;return {day:d,name:MOON.phases.find(p=>d<=p[0])[1],full:d===MOON.fullDay};};
  const validSeed=seed=>Number.isInteger(seed)&&seed>=0&&seed<=0xFFFFFFFF;
  const initialWorld = seed => ({seed:validSeed(seed)?seed:0,weather:'clear',relationships:Object.fromEntries(Object.keys(PEOPLE).map(id=>[id,0])),talked:[],foraged:0});
  const pairKey=(a,b)=>[a,b].sort().join('+');
  const validPair=key=>{if(typeof key!=='string')return false;const p=key.split('+');return p.length===2&&p[0]<p[1]&&hasOwn(INGREDIENTS,p[0])&&hasOwn(INGREDIENTS,p[1]);};
  function brewResult(a,b){const shared=INGREDIENTS[a].find(p=>INGREDIENTS[b].includes(p));return shared?{property:shared,potion:PROPERTIES[shared].potion}:null;}
  // Properties the player has learned: one per recorded recipe, for both of its ingredients.
  function knownProperties(s){const known={};for(const id of Object.keys(INGREDIENTS))known[id]=[];for(const key of s.recipes){const [a,b]=key.split('+'),r=brewResult(a,b);for(const id of [a,b])if(!known[id].includes(r.property))known[id].push(r.property);}return known;}
  const initialInventory = () => ({wildHerb:0,dust:3,silverleafSeed:12,emberrootSeed:12,silverleafLeaf:0,emberrootRoot:0,driedSilverleaf:0,driedWildHerb:0,groundEmberroot:0,rareMushroom:0,calmingTea:0,growthTonic:0,warmingDraught:0,bitterDraught:0});
  const initialRack = () => Object.fromEntries(Object.keys(PROCESSES.dry.outputs).map(id=>[id,0]));
  const rackCount = s => Object.values(s.rack).reduce((a,b)=>a+b,0);
  const initialHerbalism = () => ({rack:initialRack(),equipment:Object.keys(EQUIPMENT),recipes:[...INHERITED_RECIPES],failures:[],draughtTaken:false});
  const initialGarden = () => ({dust:GARDEN.dustDays,tonic:false,plots:Array.from({length:GARDEN.beds*GARDEN.spacesPerBed},()=>null)});
  const plotIndex = i=>Number.isInteger(i)&&i>=0&&i<GARDEN.beds*GARDEN.spacesPerBed;
  const inSeason=(plant,day)=>PLANTS[plant].seasons.includes(calendar(day).season);
  const mature=plot=>plot&&!plot.dead&&plot.progress>=PLANTS[plot.plant].days;
  function plotStatus(s,plot){if(!plot)return 'Empty';if(plot.dead)return 'Dead';if(!inSeason(plot.plant,s.absoluteDay))return 'Out of season';if(mature(plot))return 'Ready';if(plot.neglect)return 'Neglected';return 'Growing';}
  const readyPlots=s=>s.garden.plots.map((plot,i)=>mature(plot)&&inSeason(plot.plant,s.absoluteDay)?i:-1).filter(i=>i>=0);
  function harvestPlot(n,i){const plot=n.garden.plots[i],p=PLANTS[plot.plant],h=p.harvest;n.energy-=GARDEN.harvestCost;n.inventory[h.item]+=h.quantity;if(h.returnSeed)n.inventory[p.seed]+=h.returnSeed;if(h.regrow)plot.progress=p.days-h.regrow;else n.garden.plots[i]=null;return h;}
  function updateGarden(n){
    const watered=n.completed.includes('water'), dust=n.garden.dust>0; let deaths=0;
    for(const plot of n.garden.plots){if(!plot||plot.dead)continue;
      if(!watered||!dust){plot.neglect++;if(plot.neglect>=GARDEN.neglectLimit){plot.dead=true;deaths++;}continue;}
      plot.neglect=0;
      if(inSeason(plot.plant,n.absoluteDay))plot.progress=Math.min(PLANTS[plot.plant].days,plot.progress+1+(n.garden.tonic?1:0));
    }
    n.garden.tonic=false;n.garden.dust=Math.max(0,n.garden.dust-1);return deaths;
  }
  const LOG_LIMIT = 40;
  const initialState = seed => ({version:VERSION, absoluteDay:0, phase:0, energy:MAX_ENERGY, location:'home', pantry:3, inventory:initialInventory(), garden:initialGarden(), ...initialHerbalism(), ...initialTrade(0), ...initialWorld(seed), completed:[], log:[{day:0, phase:0, text:'You wake in your cottage. A new chapter begins.'}]});
  const calendar = (day) => ({year:Math.floor(day/120)+1, season:SEASONS[Math.floor((day%120)/30)], day:day%30+1, weekday:WEEKDAYS[day%7]});
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const clone = s => JSON.parse(JSON.stringify(s));
  function validCore(s,version) {
    return !!s && s.version===version && Number.isSafeInteger(s.absoluteDay) && s.absoluteDay>=0 && s.absoluteDay<Number.MAX_SAFE_INTEGER &&
      Number.isInteger(s.phase) && s.phase>=0 && s.phase<5 && Number.isInteger(s.energy) && s.energy>=0 && s.energy<=MAX_ENERGY &&
      hasOwn(LOCATIONS,s.location) && Number.isSafeInteger(s.pantry) && s.pantry>=0 &&
      Array.isArray(s.completed) && new Set(s.completed).size===s.completed.length && s.completed.every(id=>hasOwn(ACTIVITIES,id)&&ACTIVITIES[id].once) &&
      Array.isArray(s.log) && s.log.length<=LOG_LIMIT && s.log.every(e=>e && Number.isSafeInteger(e.day)&&e.day>=0&&e.day<=s.absoluteDay&&Number.isInteger(e.phase)&&e.phase>=0&&e.phase<5&&typeof e.text==='string'&&e.text.length<=500);
  }
  function validInventory(inv,ids){return !!inv&&typeof inv==='object'&&!Array.isArray(inv)&&Object.keys(inv).length===ids.length&&ids.every(id=>hasOwn(inv,id)&&Number.isSafeInteger(inv[id])&&inv[id]>=0);}
  function validGarden(g){return !!g&&Number.isInteger(g.dust)&&g.dust>=0&&g.dust<=GARDEN.dustDays&&Array.isArray(g.plots)&&g.plots.length===GARDEN.beds*GARDEN.spacesPerBed&&g.plots.every(p=>p===null||(p&&hasOwn(PLANTS,p.plant)&&Number.isInteger(p.progress)&&p.progress>=0&&p.progress<=PLANTS[p.plant].days&&Number.isInteger(p.neglect)&&p.neglect>=0&&p.neglect<=GARDEN.neglectLimit&&typeof p.dead==='boolean'&&p.dead===(p.neglect===GARDEN.neglectLimit)));}
  const uniqueList=(list,ok)=>Array.isArray(list)&&new Set(list).size===list.length&&list.every(ok);
  function validHerbalism(s){
    const rackIds=Object.keys(PROCESSES.dry.outputs);
    return !!s.rack&&typeof s.rack==='object'&&!Array.isArray(s.rack)&&Object.keys(s.rack).length===rackIds.length&&rackIds.every(id=>hasOwn(s.rack,id)&&Number.isInteger(s.rack[id])&&s.rack[id]>=0)&&rackCount(s)<=PROCESSES.dry.capacity&&
      uniqueList(s.equipment,id=>typeof id==='string'&&hasOwn(EQUIPMENT,id))&&
      uniqueList(s.recipes,key=>validPair(key)&&!!brewResult(...key.split('+')))&&uniqueList(s.failures,key=>validPair(key)&&!brewResult(...key.split('+')))&&
      typeof s.draughtTaken==='boolean'&&typeof s.garden.tonic==='boolean';
  }
  function validTrade(s,customers=CUSTOMERS){
    if(!Number.isSafeInteger(s.money)||s.money<0||!Number.isSafeInteger(s.orderCount)||s.orderCount<0||!Array.isArray(s.orders))return false;
    let last=-1;
    for(const o of s.orders){
      if(!o||typeof o!=='object'||!Number.isSafeInteger(o.id)||o.id<=last||o.id>=s.orderCount)return false;last=o.id;
      if(typeof o.customer!=='string'||!hasOwn(customers,o.customer)||typeof o.item!=='string'||!hasOwn(PRICES,o.item))return false;
      if(!Number.isInteger(o.quantity)||o.quantity<1||o.quantity>ORDERS.maxQuantity||!Number.isSafeInteger(o.reward)||o.reward<0)return false;
      if(!Number.isSafeInteger(o.day)||o.day<0||o.day>s.absoluteDay||!['open','accepted','fulfilled'].includes(o.status))return false;
    }
    const pending=pendingOrders(s).length;
    return pending<=ORDERS.capacity&&s.orders.length-pending<=ORDERS.history;
  }
  function validWorld(s){
    const ids=Object.keys(PEOPLE),r=s.relationships;
    return validSeed(s.seed)&&typeof s.weather==='string'&&hasOwn(WEATHERS,s.weather)&&!!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===ids.length&&ids.every(id=>hasOwn(r,id)&&Number.isSafeInteger(r[id])&&r[id]>=0)&&
      uniqueList(s.talked,id=>typeof id==='string'&&hasOwn(PEOPLE,id))&&Number.isSafeInteger(s.foraged)&&s.foraged>=0;
  }
  const V4_ITEMS=Object.keys(ITEMS).filter(id=>id!=='rareMushroom');
  const validV4=s=>validCore(s,4)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s);
  const validV5=s=>validCore(s,5)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s)&&validTrade(s,{...CUSTOMERS,...LEGACY_CUSTOMERS});
  function validState(s) {return validCore(s,VERSION)&&validInventory(s.inventory,Object.keys(ITEMS))&&validGarden(s.garden)&&validHerbalism(s)&&validTrade(s)&&validWorld(s);}
  // Migrations run in sequence: 1/2 → 3 (garden), 3 → 4 (herbalism), 4 → 5 (orders and money), 5 → 6 (weather, moon and townspeople). Existing progress is kept; new fields start at their defaults.
  function loadState(s) {
    if(validState(s)) return clone(s);
    let n=null;
    if((validCore(s,1)&&!hasOwn(s,'inventory')||validCore(s,2)&&validInventory(s.inventory,['wildHerb']))&&!hasOwn(s,'garden'))n={...clone(s),inventory:{...initialInventory(),wildHerb:s.inventory?s.inventory.wildHerb:0},garden:initialGarden()};
    else if(validCore(s,3)&&validInventory(s.inventory,V3_ITEMS)&&validGarden(s.garden)&&!hasOwn(s,'recipes')){n=clone(s);n.inventory={...initialInventory(),...n.inventory};n.garden={dust:n.garden.dust,tonic:false,plots:n.garden.plots};}
    if(n)n={...n,...initialHerbalism()};
    else if(validV4(s)&&!hasOwn(s,'orders')&&!hasOwn(s,'money'))n=clone(s);
    if(n)n={...n,...initialTrade(n.absoluteDay)};
    else if(validV5(s)&&!hasOwn(s,'weather')&&!hasOwn(s,'seed')){n=clone(s);for(const o of n.orders)if(hasOwn(LEGACY_CUSTOMERS,o.customer))o.customer=LEGACY_CUSTOMERS[o.customer];}
    if(!n)return null;
    // The day a save is migrated stays clear, so no weather is applied retroactively.
    n={...n,inventory:{...initialInventory(),...n.inventory},...initialWorld(0),version:VERSION};
    return validState(n)?n:null;
  }
  function available(s, action) {
    if (!action || typeof action.type!=='string') return 'Unknown action.';
    switch(action.type) {
      case 'travel': return !hasOwn(LOCATIONS,action.to) ? 'Unknown location.' : action.to===s.location ? 'You are already here.' : null;
      case 'activity': {
        const a=hasOwn(ACTIVITIES,action.id)?ACTIVITIES[action.id]:null;
        if(!a||a.retired) return 'Unknown activity.';
        if(a.location!==s.location) return 'You need to be in the right location.';
        if(a.once&&s.completed.includes(action.id)) return 'Already done today.';
        if(a.item&&s.inventory[a.item]>Number.MAX_SAFE_INTEGER-WEATHER.rainForage) return 'Inventory is full.';
        if(action.id==='forage'&&s.inventory.rareMushroom>=Number.MAX_SAFE_INTEGER) return 'Inventory is full.';
        if(s.energy<a.cost) return 'Not enough energy. You can still travel, socialize and eat.';
        return null;
      }
      case 'harvestAll': {
        if(s.location!=='garden')return 'Visit the garden first.';
        if(!readyPlots(s).length)return 'Nothing is ready to harvest.';
        return s.energy<GARDEN.harvestCost?'Not enough energy.':null;
      }
      case 'plant': case 'harvest': case 'removePlant': case 'replenishDust': {
        if(s.location!=='garden')return 'Visit the garden first.';
        if(action.type==='replenishDust'){
          if(s.garden.dust===GARDEN.dustDays)return 'Dust reserve is full.';
          if(!s.inventory.dust)return 'No Dust in inventory.';
          return s.energy<GARDEN.dustCost?'Not enough energy.':null;
        }
        if(!plotIndex(action.plot))return 'Unknown planting space.';
        const plot=s.garden.plots[action.plot];
        if(action.type==='plant'){
          if(plot)return 'This space is occupied.';
          if(!hasOwn(PLANTS,action.plant))return 'Unknown plant.';
          if(!inSeason(action.plant,s.absoluteDay))return 'Out of season.';
          if(!s.inventory[PLANTS[action.plant].seed])return 'No seeds available.';
          return s.energy<GARDEN.plantCost?'Not enough energy.':null;
        }
        if(!plot)return 'This space is empty.';
        if(action.type==='removePlant')return s.energy<GARDEN.removeCost?'Not enough energy.':null;
        if(!mature(plot)||!inSeason(plot.plant,s.absoluteDay))return 'Not ready to harvest.';
        const plant=PLANTS[plot.plant],h=plant.harvest;
        if(s.inventory[h.item]>Number.MAX_SAFE_INTEGER-h.quantity||(h.returnSeed&&s.inventory[plant.seed]>Number.MAX_SAFE_INTEGER-h.returnSeed))return 'Inventory is full.';
        return s.energy<GARDEN.harvestCost?'Not enough energy.':null;
      }
      case 'process': {
        const p=typeof action.process==='string'&&hasOwn(PROCESSES,action.process)?PROCESSES[action.process]:null;
        if(!p)return 'Unknown process.';
        if(s.location!=='home')return 'Your workbench is at home.';
        if(!s.equipment.includes(p.equipment))return `You need a ${EQUIPMENT[p.equipment].name.toLowerCase()}.`;
        if(typeof action.item!=='string'||!hasOwn(p.outputs,action.item))return 'This cannot be prepared that way.';
        if(!s.inventory[action.item])return `No ${ITEMS[action.item].name.toLowerCase()} to prepare.`;
        if(p.overnight&&rackCount(s)>=p.capacity)return 'The drying rack is full.';
        if(!p.overnight&&s.inventory[p.outputs[action.item]]>=Number.MAX_SAFE_INTEGER)return 'Inventory is full.';
        return s.energy<p.cost?'Not enough energy.':null;
      }
      case 'brew': {
        if(s.location!=='home')return 'Your workbench is at home.';
        if(!s.equipment.includes(BREW.equipment))return `You need a ${EQUIPMENT[BREW.equipment].name.toLowerCase()}.`;
        const list=action.ingredients;
        if(!Array.isArray(list)||list.length!==2||!list.every(id=>typeof id==='string'&&hasOwn(INGREDIENTS,id)))return 'Choose two ingredients.';
        if(list[0]===list[1])return 'Choose two different ingredients.';
        const missing=list.find(id=>!s.inventory[id]);
        if(missing)return `No ${ITEMS[missing].name.toLowerCase()}.`;
        const r=brewResult(list[0],list[1]);
        if(r&&s.inventory[r.potion]>=Number.MAX_SAFE_INTEGER)return 'Inventory is full.';
        return s.energy<BREW.cost?'Not enough energy.':null;
      }
      case 'usePotion': {
        const p=typeof action.item==='string'&&hasOwn(POTIONS,action.item)?POTIONS[action.item]:null;
        if(!p)return 'Unknown potion.';
        if(!p.use)return 'This has no use yet.';
        if(!s.inventory[action.item])return `No ${ITEMS[action.item].name.toLowerCase()}.`;
        if(p.use==='garden'){
          if(s.location!=='garden')return 'Visit the garden first.';
          if(s.garden.tonic)return 'The beds have already had tonic today.';
          return s.garden.plots.some(plot=>plot&&!plot.dead)?null:'Nothing is growing.';
        }
        if(s.draughtTaken)return 'One draught a day is enough.';
        return s.energy>=MAX_ENERGY?'You are not tired.':null;
      }
      case 'talk': {
        if(typeof action.person!=='string'||!hasOwn(PEOPLE,action.person))return 'There is no one by that name.';
        if(s.location!=='town')return 'They are in town.';
        return s.talked.includes(action.person)?'You have already talked today.':null;
      }
      case 'acceptOrder': case 'declineOrder': case 'fulfillOrder': {
        if(s.location!=='home')return 'The order box is outside your cottage.';
        const o=s.orders.find(o=>o.id===action.id);
        if(!o||o.status==='fulfilled')return 'No such request in the order box.';
        if(action.type==='declineOrder')return null;
        if(action.type==='acceptOrder')return o.status==='open'?null:'Already accepted.';
        if(o.status!=='accepted')return 'Accept the request first.';
        if(s.inventory[o.item]<o.quantity)return `You need ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;
        return s.money>Number.MAX_SAFE_INTEGER-o.reward?'Your purse is full.':null;
      }
      case 'buy': {
        const g=typeof action.item==='string'&&hasOwn(SHOP,action.item)?SHOP[action.item]:null;
        if(!g)return 'That is not for sale.';
        if(s.location!=='town')return 'Supplies are sold in town.';
        if(s.money<g.price)return 'Not enough coins.';
        return (g.pantry?s.pantry:s.inventory[action.item])>=Number.MAX_SAFE_INTEGER?'Inventory is full.':null;
      }
      case 'meal':
        if(s.phase>2) return 'You have eaten all three meals today.';
        if(action.source==='pantry') return s.location!=='home'?'Eat at home first.':s.pantry===0?'The pantry is empty. Your parents will share a meal.':null;
        if(action.source==='parents') return s.location==='town'?null:'Visit town to eat with your parents.';
        return 'Unknown meal source.';
      case 'nightfall': return s.phase!==3?'You can settle into the rocking chair after dinner.':s.location!=='home'?'Return home to your rocking chair.':null;
      case 'sleep': return s.phase!==4?'You can go to bed after nightfall.':s.location!=='home'?'Return home to sleep in your bed.':null;
      default: return 'Unknown action.';
    }
  }
  function apply(s, action) {
    const reason=available(s,action);
    if(reason) return {ok:false,state:s,message:reason};
    const n=clone(s); let message;
    switch(action.type) {
      case 'travel': n.location=action.to; message=`You arrive at ${n.location==='home'?'your cottage':LOCATIONS[n.location].name.toLowerCase()}.`; break;
      case 'activity': { const a=ACTIVITIES[action.id]; n.energy-=a.cost; if(a.once)n.completed.push(action.id); message=a.result;
        if(action.id==='forage'){const rain=n.weather==='rain';n.inventory[a.item]+=rain?WEATHER.rainForage:1;n.foraged++;if(rain)message='The rain has brought up fresh growth. You gather twice as many wild herbs.';
          if(n.phase===4&&moonPhase(n.absoluteDay).full&&roll(n.seed,n.absoluteDay,1000+n.foraged)<MOON.mushroomChance){n.inventory.rareMushroom++;message+=' Under the full moon you find a rare mushroom.';}}
        else if(a.item)n.inventory[a.item]++;
        break; }
      case 'talk': {const p=PEOPLE[action.person];n.talked.push(action.person);n.relationships[action.person]+=FRIENDSHIP.talk;message=p.talk;break;}
      case 'plant': {const p=PLANTS[action.plant];n.inventory[p.seed]--;n.energy-=GARDEN.plantCost;n.garden.plots[action.plot]={plant:action.plant,progress:0,neglect:0,dead:false};message=`You plant ${p.name} in bed ${Math.floor(action.plot/GARDEN.spacesPerBed)+1}.`;break;}
      case 'harvestAll': {const ready=readyPlots(n),got={};let done=0;
        for(const i of ready){if(n.energy<GARDEN.harvestCost)break;const h=harvestPlot(n,i);got[h.item]=Math.min(Number.MAX_SAFE_INTEGER,(got[h.item]||0)+h.quantity);done++;}
        for(const id of Object.keys(n.inventory))n.inventory[id]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[id]);
        message=`You harvest ${done} plant${done===1?'':'s'}: ${Object.entries(got).map(([id,q])=>`${q} ${ITEMS[id].name.toLowerCase()}`).join(', ')}.`+(done<ready.length?' You are too tired to harvest the rest.':'');break;}
      case 'harvest': {const p=PLANTS[n.garden.plots[action.plot].plant],h=harvestPlot(n,action.plot);message=`You harvest ${h.quantity} ${ITEMS[h.item].name.toLowerCase()}.${h.returnSeed?' You save a seed for replanting.':''}`;break;}
      case 'removePlant': {const p=PLANTS[n.garden.plots[action.plot].plant];n.garden.plots[action.plot]=null;n.energy-=GARDEN.removeCost;message=`You clear the ${p.name.toLowerCase()} from its planting space.`;break;}
      case 'replenishDust': n.inventory.dust--;n.energy-=GARDEN.dustCost;n.garden.dust=GARDEN.dustDays;message='You replenish the garden’s Dust reserve.';break;
      case 'process': {const p=PROCESSES[action.process],out=p.outputs[action.item];n.inventory[action.item]--;n.energy-=p.cost;
        if(p.overnight){n.rack[action.item]++;message=`You hang ${ITEMS[action.item].name.toLowerCase()} on the drying rack. They will be ready in the morning.`;}
        else{n.inventory[out]++;message=`You grind the ${ITEMS[action.item].name.toLowerCase()} into ${ITEMS[out].name.toLowerCase()}.`;}break;}
      case 'brew': {const [a,b]=action.ingredients,key=pairKey(a,b),r=brewResult(a,b);n.inventory[a]--;n.inventory[b]--;n.energy-=BREW.cost;
        if(!r){const first=!n.failures.includes(key);if(first)n.failures.push(key);message='The brew turns murky and has to be thrown out. These two have nothing in common.'+(first?' You note it in the family book.':'');}
        else{const first=!n.recipes.includes(key);if(first)n.recipes.push(key);n.inventory[r.potion]++;message=`You brew ${ITEMS[r.potion].name.toLowerCase()}.`+(first?` Both ingredients are ${PROPERTIES[r.property].name.toLowerCase()}. You record the recipe in the family book.`:'');}break;}
      case 'usePotion': {const p=POTIONS[action.item];n.inventory[action.item]--;
        if(p.use==='garden'){n.garden.tonic=true;message='You pour growth tonic over the beds. Tended plants will grow faster tonight.';}
        else{n.draughtTaken=true;n.energy=Math.min(MAX_ENERGY,n.energy+p.energy);message='You drink the warming draught. Heat spreads through your chest and your tiredness eases.';}break;}
      case 'acceptOrder': {const o=n.orders.find(o=>o.id===action.id);o.status='accepted';message=`You accept ${customerName(o)}’s request for ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;break;}
      case 'declineOrder': {const o=n.orders.find(o=>o.id===action.id);n.orders=n.orders.filter(x=>x!==o);message=`You set aside ${customerName(o)}’s request.`;break;}
      case 'fulfillOrder': {const o=n.orders.find(o=>o.id===action.id);n.inventory[o.item]-=o.quantity;n.money+=o.reward;o.status='fulfilled';for(const id of CUSTOMERS[o.customer].people||[])n.relationships[id]+=orderFriendship(o);
        const done=n.orders.filter(x=>x.status==='fulfilled');if(done.length>ORDERS.history)n.orders=n.orders.filter(x=>x!==done[0]);
        message=`You set out ${o.quantity} ${ITEMS[o.item].name.toLowerCase()} for ${customerName(o)} and collect ${coins(o.reward)}.`;break;}
      case 'buy': {const g=SHOP[action.item];n.money-=g.price;if(g.pantry)n.pantry++;else n.inventory[action.item]++;message=`You buy ${g.pantry?'a pantry meal':g.name.toLowerCase()} for ${coins(g.price)}.`;break;}
      case 'meal': { const meal=PHASES[n.phase].meal; if(action.source==='pantry')n.pantry--; n.phase++; n.energy=MAX_ENERGY; message=action.source==='parents'?`You share ${meal.toLowerCase()} with your parents. There is always room for you at their table. Energy restored.`:`You eat ${meal.toLowerCase()} at home. Energy restored.`; break; }
      case 'nightfall': n.phase=4; message='You settle into the rocking chair. The last trace of twilight fades and the stars come into view.'; break;
      case 'sleep': {const deaths=updateGarden(n); let dried=0; for(const [id,count] of Object.entries(n.rack)){const out=PROCESSES.dry.outputs[id];n.inventory[out]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[out]+count);dried+=count;n.rack[id]=0;} let wrecked=0; if(n.weather==='storm')n.garden.plots.forEach((plot,i)=>{if(plot&&!plot.dead&&roll(n.seed,n.absoluteDay,100+i)<WEATHER.stormDamage){n.garden.plots[i]=null;wrecked++;}});
        n.draughtTaken=false; n.absoluteDay++; const arrived=pendingOrders(n).length<ORDERS.capacity; if(arrived)addOrder(n); n.phase=0; n.energy=MAX_ENERGY; for(const id of Object.keys(PEOPLE))if(!n.talked.includes(id))n.relationships[id]=Math.max(0,n.relationships[id]-FRIENDSHIP.decay); n.talked=[]; n.foraged=0;
        n.log=[]; // Creator rule (0.5.2): the journal clears on sleep, so it holds the current day only.
        // Today's weather is settled on waking. Rain counts as the day's watering; rain and mist top up the garden's Dust reserve.
        n.weather=weatherFor(n.seed,n.absoluteDay); n.completed=n.weather==='rain'?['water']:[];
        if(n.weather==='rain'||n.weather==='mist')n.garden.dust=Math.min(GARDEN.dustDays,n.garden.dust+WEATHER.dustGain);
        const sky={clear:'',rain:' Rain is falling. It waters the beds and adds to the garden’s Dust reserve.',mist:' Mist hangs over the garden and adds to its Dust reserve.',storm:' A storm is blowing in. Unprotected plants may not survive the night.'}[n.weather]+(moonPhase(n.absoluteDay).full?' The moon will be full tonight.':''); message='You sleep soundly and wake to a new day.'+(dried?' The herbs on the drying rack are ready.':'')+(arrived?' There is a new request in the order box.':'')+(deaths?` ${deaths} garden plant${deaths===1?' has':'s have'} died from neglect.`:'')+(wrecked?` The storm destroyed ${wrecked} garden plant${wrecked===1?'':'s'}.`:'')+sky; break;}
    }
    n.log.unshift({day:n.absoluteDay,phase:n.phase,text:message}); n.log=n.log.slice(0,LOG_LIMIT);
    return {ok:true,state:n,message};
  }
  return {VERSION,MAX_ENERGY,PHASES,LOCATIONS,ACTIVITIES,ITEMS,GARDEN,PLANTS,EQUIPMENT,PROPERTIES,INGREDIENTS,PROCESSES,BREW,POTIONS,INHERITED_RECIPES,CUSTOMERS,REQUEST_NOTES,PRICES,ORDERS,ORDER_ROTATION,SHOP,pendingOrders,WEATHERS,WEATHER,MOON,PEOPLE,FRIENDSHIP,PLACES,readyPlots,ingredientDifficulty,potionDifficulty,orderFriendship,weatherFor,moonPhase,pairKey,brewResult,knownProperties,plotStatus,inSeason,initialState,calendar,validState,loadState,available,apply};
});
