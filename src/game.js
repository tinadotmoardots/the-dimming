/* The Dimming — deterministic rules, independent of the browser UI. */
(function (root, factory) {
  const rules = factory();
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else root.Dimming = rules;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 9, MAX_ENERGY = 100;
  const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
  // Creator rule (0.6.1): the week runs Sunday to Saturday.
  const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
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
    town: {name:'Market square', subtitle:'The village lane', day:'Familiar faces pass along the lane. A few lamps burn even in the day, and someone calls a greeting from a doorway.', night:'Lamplight spills from shuttered windows. The lane is quieter now, but you still feel at home.'},
    wilderness: {name:'Wilderness', subtitle:'Beyond the south road', day:'The road gives out and the country turns rough. Thickets close in and nothing here has been tended.', night:'The wilderness is very dark. Every sound seems closer than it is.'},
    woods: {name:'Woodland path', subtitle:'A safe path near town', day:'Tall trees rise above the path. Their leaves are unusually lush near the stream. You can wander here without worrying about danger.', night:'The trees frame a clear, star-filled sky. You follow the familiar path, well within the safe woods.'}
  };
  const ACTIVITIES = {
    // 0.7: each search has a chance of finding one of the bushes the bear avoids (creator rule, 10%). The cost is a stand-in.
    venture:{label:'Search the wilderness', location:'wilderness', cost:20, result:'You push through the thickets and find nothing of use.'},
    wash:{label:'Wash and brush your teeth', location:'home', cost:0, once:true, result:'You wash up and feel ready for the day.'},
    tidy:{label:'Tidy the cottage', location:'home', cost:10, once:true, result:'You sweep the floor and put the cottage in order.'},
    water:{label:'Water the garden', location:'garden', cost:10, once:true, result:'You water the beds carefully.'},
    weed:{label:'Clear the garden beds', location:'garden', cost:20, once:true, result:'You pull weeds and clear the beds.'},
    // Retired in 0.5.2: talking is now the talk action, which asks which neighbor. The id stays so older saves that completed it still load.
    chat:{label:'Talk with a neighbor', location:'town', cost:0, once:true, retired:true, result:'You catch up with a familiar face. It is good to be among friends.'},
    visit:{label:'Visit your parents', location:'parents', cost:0, once:true, result:'Your parents are settling into retirement. They remind you that you are always welcome at their table.'},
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
    emberroot:{name:'Emberroot', seed:'emberrootSeed', seasons:['Spring','Autumn'], days:4, harvest:{part:'root',item:'emberrootRoot',quantity:1,regrow:0}}
  };
  const V3_ITEMS = ['wildHerb','dust','silverleafSeed','emberrootSeed','silverleafLeaf','emberrootRoot'];
  const ITEMS = {wildHerb:{name:'Wild herbs'},dust:{name:'Dust'},silverleafSeed:{name:'Silverleaf seeds'},emberrootSeed:{name:'Emberroot seeds'},silverleafLeaf:{name:'Silverleaf leaves'},emberrootRoot:{name:'Emberroot roots'},
    driedSilverleaf:{name:'Dried silverleaf'},driedWildHerb:{name:'Dried wild herbs'},groundEmberroot:{name:'Ground emberroot'},
    driedEmberroot:{name:'Dried emberroot'},bushLeaf:{name:'Wardbush leaves'},bushCutting:{name:'Wardbush cuttings'},repellingPotion:{name:'Repelling potion'},
    rareMushroom:{name:'Rare mushrooms'},driedMushroom:{name:'Dried mushrooms'},groundMushroom:{name:'Ground mushrooms'},
    sightPotion:{name:'Sight potion'},scentPotion:{name:'Scent potion'},tastePotion:{name:'Taste potion'},touchPotion:{name:'Touch potion'},hearingPotion:{name:'Hearing potion'},
    calmingTea:{name:'Calming tea'},growthTonic:{name:'Growth tonic'},warmingDraught:{name:'Warming draught'},bitterDraught:{name:'Bitter draught'}};
  // Herbalism 0.3. All names, properties, recipes, effects and costs below are provisional test content.
  const EQUIPMENT = {dryingRack:{name:'Drying rack'},mortar:{name:'Mortar and pestle'},kettle:{name:'Kettle'}};
  const PROPERTIES = {soothing:{name:'Soothing',potion:'calmingTea'},quickening:{name:'Quickening',potion:'growthTonic'},warming:{name:'Warming',potion:'warmingDraught'},bitter:{name:'Bitter',potion:'bitterDraught'},
    sight:{name:'Sight',potion:'sightPotion'},scent:{name:'Scent',potion:'scentPotion'},taste:{name:'Taste',potion:'tastePotion'},touch:{name:'Touch',potion:'touchPotion'},hearing:{name:'Hearing',potion:'hearingPotion'},warding:{name:'Warding',potion:'repellingPotion'}};
  // A brew of two ingredients expresses the one property they share. From 0.6 five herbs also carry one sense property each,
  // which only a mushroom preparation shares, so every sense potion has exactly one recipe. Which herb carries which sense is a stand-in.
  const INGREDIENTS = {silverleafLeaf:['quickening','bitter','sight'],driedSilverleaf:['soothing','quickening','scent'],wildHerb:['bitter','soothing','taste'],driedWildHerb:['soothing','warming','hearing'],emberrootRoot:['warming','bitter','warding'],groundEmberroot:['warming','quickening','touch'],
    rareMushroom:['sight','hearing'],driedMushroom:['scent','taste'],groundMushroom:['touch','bitter'],
    // 0.7: leaves of the bush the bear avoids. Pairing them with emberroot roots is a stand-in.
    bushLeaf:['warding']};
  const PROCESSES = {
    dry:{name:'Dry',equipment:'dryingRack',cost:2,overnight:true,capacity:6,outputs:{silverleafLeaf:'driedSilverleaf',wildHerb:'driedWildHerb',rareMushroom:'driedMushroom',emberrootRoot:'driedEmberroot'}},
    // Creator rule (0.7): herbs must be dried before they are ground, so the mortar only takes dried ingredients.
    grind:{name:'Grind',equipment:'mortar',cost:5,outputs:{driedEmberroot:'groundEmberroot',driedMushroom:'groundMushroom'}}
  };
  const BREW = {equipment:'kettle',cost:10};
  const POTIONS = {
    calmingTea:{description:'A mild tea for restless nights. Customers ask for it.'},
    growthTonic:{description:'Poured on the beds, it gives tended plants an extra day of growth overnight.',use:'garden'},
    warmingDraught:{description:'Restores some energy once a day.',use:'energy',energy:25},
    bitterDraught:{description:'Unpleasant, with no known use.'},
    // The five senses (creator, 0.6). Effects for sight, scent, taste and touch are the creator's; the numbers and the hearing potion are stand-ins.
    sightPotion:{description:'Sharpens your eyes for the day. Foraging finds one more handful of wild herbs.',use:'sense',sense:'sight',forage:1},
    scentPotion:{description:'Drunk before brewing, it reveals one property of an ingredient you are holding.',use:'hint'},
    tastePotion:{description:'Adds 5 to a dinner party’s success when you cook the food yourself. Dinner parties are not in the game yet.'},
    touchPotion:{description:'Steadies your hands for the day. Panning sometimes yields extra Dust.',use:'sense',sense:'touch',chance:0.5},
    hearingPotion:{description:'Sharpens your hearing. No use yet.'},
    repellingPotion:{description:'Keeps hostile creatures away from you. Nothing hostile is in the game yet.'}
  };
  const INHERITED_RECIPES = ['driedSilverleaf+driedWildHerb','driedSilverleaf+groundEmberroot'];
  // Making a living 0.4. Customers, prices, order rules, shop stock and the currency are provisional test content.
  // The farm family is the creator's. Bram the tavern keeper is a placeholder townsperson; the trader is anonymous.
  const CUSTOMERS = {farmFamily:{name:'Asher and Fran',people:['asher','fran']},innkeepers:{name:'Hale and Odette',people:['hale','odette']},tavernKeeper:{name:'Bram',people:['bram']},trader:{name:'A traveling trader'}};
  const LEGACY_CUSTOMERS = {neighbor:'farmFamily',farmer:'farmFamily'};
  // Creator rule (0.7): the tea for Mitzie is requested once, as the first request. Later calming tea requests carry no note.
  const FIRST_ORDER = {customer:'farmFamily',item:'calmingTea',quantity:1,note:'For Mitzie’s nightmares. She is convinced she has seen a monster.'};
  const orderNote=o=>o.id===0&&o.customer===FIRST_ORDER.customer&&o.item===FIRST_ORDER.item?FIRST_ORDER.note:'';
  const PRICES = {calmingTea:6,warmingDraught:8,growthTonic:10};
  const ORDERS = {capacity:3,history:10,maxQuantity:9};
  // A new request arrives overnight while the box has room. Requests follow this fixed rotation so the rules stay deterministic.
  const ORDER_ROTATION = [
    {customer:'tavernKeeper',item:'warmingDraught',quantity:1},{customer:'farmFamily',item:'growthTonic',quantity:1},{customer:'innkeepers',item:'calmingTea',quantity:2},
    {customer:'trader',item:'warmingDraught',quantity:2},{customer:'tavernKeeper',item:'calmingTea',quantity:1},{customer:'farmFamily',item:'calmingTea',quantity:1}
  ];
  const SHOP = {silverleafSeed:{name:'Silverleaf seed',price:2},emberrootSeed:{name:'Emberroot seed',price:3},dust:{name:'Dust',price:6},pantryMeal:{name:'Pantry meal',price:4,pantry:true}};
  const coins=n=>`${n} coin${n===1?'':'s'}`;
  const customerName=o=>{const c=CUSTOMERS[o.customer];return c.people?c.name:c.name[0].toLowerCase()+c.name.slice(1);};
  const pendingOrders=s=>s.orders.filter(o=>o.status!=='fulfilled');
  function addOrder(n){const t=n.orderCount===0?FIRST_ORDER:ORDER_ROTATION[(n.orderCount-1)%ORDER_ROTATION.length];n.orders.push({id:n.orderCount,customer:t.customer,item:t.item,quantity:t.quantity,reward:PRICES[t.item]*t.quantity,day:n.absoluteDay,status:'open'});n.orderCount++;}
  const initialTrade = day => {const n={money:0,orders:[],orderCount:0,absoluteDay:day};addOrder(n);delete n.absoluteDay;return n;};
  // World and community 0.5. The four weather kinds, their effects, the 28-day moon and the farm family come from the creator.
  // Every number here (odds, chances, yields, friendship gains) and every line of dialogue is provisional.
  const WEATHERS = {clear:{name:'Clear'},rain:{name:'Rain'},mist:{name:'Mist'},storm:{name:'Storm'}};
  const WEATHER = {odds:[['clear',55],['rain',20],['mist',15],['storm',10]],dustGain:1,rainForage:2,stormDamage:0.25};
  const MOON = {cycle:28,fullDay:14,mushroomChance:0.5,phases:[[0,'New moon'],[6,'Waxing crescent'],[7,'First quarter'],[13,'Waxing gibbous'],[14,'Full moon'],[20,'Waning gibbous'],[21,'Last quarter'],[27,'Waning crescent']]};
  // Townspeople (0.6). Asher, Fran and Mitzie are the creator's. Everyone else is a placeholder: names, roles, homes and lines are generic.
  // Every person has a home on the map; some also have a workplace. `lines` are everyday remarks that rotate by day.
  const PEOPLE = {
    asher:{name:'Asher',role:'Farmer',home:'farm',work:'farm',lines:['Asher tells you about the farm. He and Fran sell what they can spare to businesses around town.','Asher is mending a fence. He says the hens have been laying well.']},
    fran:{name:'Fran',role:'Farmer',home:'farm',work:'farm',lines:['Fran is sorting vegetables for the market. She saves the best ones for Mitzie.','Fran says the kitchen garden is her favorite part of the farm.']},
    mitzie:{name:'Mitzie',role:'Asher and Fran’s daughter',home:'farm',lines:['Mitzie shows you a drawing of the farm cat.','Mitzie is counting eggs out loud and loses her place when she sees you.']},
    hale:{name:'Hale',role:'Innkeeper',home:'house1',work:'inn',lines:['Hale says the inn has been quiet this week.','Hale is airing out the guest rooms.']},
    odette:{name:'Odette',role:'Innkeeper',home:'house1',work:'inn',lines:['Odette asks how the garden is coming along.','Odette is folding linens for the inn.']},
    bram:{name:'Bram',role:'Tavern keeper',home:'house2',work:'tavern',lines:['Bram says the stew is good today.','Bram is wiping down tables and humming.']},
    petra:{name:'Petra',role:'Supplies seller',home:'house3',work:'supplies',lines:['Petra says a new crate of seeds came in.','Petra is counting stock and nods hello.']},
    corin:{name:'Corin',role:'Carpenter',home:'house4',work:'workshop',lines:['Corin is planing a board. He says good timber is hard to come by.','Corin shows you a chair he is repairing.']},
    garrick:{name:'Garrick',role:'Miller',home:'houseA',work:'mill',lines:['Garrick says the stream is running well.','Garrick is checking the mill wheel.']},
    lise:{name:'Lise',role:'Miller',home:'houseA',work:'mill',lines:['Lise says the mill pond needs clearing again.','Lise is weighing out measures of Dust.']},
    nell:{name:'Nell',role:'Cook',home:'houseB',work:'eatery',lines:['Nell says she is trying a new soup.','Nell is chopping onions and waves with the knife.']},
    ansel:{name:'Ansel',role:'Market stallholder',home:'houseC',work:'market',lines:['Ansel says the market was busy this morning.','Ansel is stacking crates behind his stall.']},
    tobias:{name:'Tobias',role:'Mill hand',home:'houseD',work:'mill',lines:['Tobias says the work at the mill keeps him busy.','Tobias is carrying sacks and stops to say hello.']}
  };
  // Mitzie's nightmares (creator questline, 0.6). Stages: 0 tea requested, 1 tea delivered, 2 noises heard on a moonless night, 3 Mitzie's hint heard.
  // The stages and what each person conveys are the creator's. The wording, the creature's description and the final step are stand-ins.
  const QUEST_LINES = {
    'mitzie:0:asher':'Asher looks tired. He says Mitzie has not been sleeping well, and he is worried about her.',
    'mitzie:0:fran':'Fran says Mitzie wakes most nights now. She hopes the calming tea will help, because she is worried.',
    'mitzie:0:mitzie':'Mitzie tells you, very seriously, that there is a monster outside her window.',
    'mitzie:1:asher':'Asher thanks you for the tea. Mitzie slept all night for the first time in weeks.',
    'mitzie:1:fran':'Fran thanks you warmly. Mitzie slept the whole night through.',
    'mitzie:1:mitzie':'Mitzie says she slept great. She does not think the monster is gone, though. She says it comes out when there is no moon.',
    'mitzie:2:asher':'Asher says he has sat outside at night, waiting and watching. He has not seen anything.',
    'mitzie:2:fran':'Fran says she feels watched when she is in the back yard, where Mitzie’s window faces.',
    'mitzie:2:mitzie':'Mitzie describes the monster. It has shiny eyes and it snuffles under her window. It used to stop at the corner where a pot of strong-smelling leaves sat, and it never came past. The pot is empty now. That sounds like a wild creature, and a plant once kept it away.',
    // 0.7 (creator): after the tea Mitzie is wary but much improved, and tells you something new about the monster each day.
    // It is a bear, and there is a bush it does not like. The wording of each clue is a stand-in.
    'mitzie:fact:0':'Mitzie says the monster is big and shaggy, and it walks on four legs.',
    'mitzie:fact:1':'Mitzie says it stood up on its back legs once to sniff at her window. It was taller than her father.',
    'mitzie:fact:2':'Mitzie says it digs in the compost heap and huffs when it finds something.',
    'mitzie:fact:3':'Mitzie says the monster never went past the prickly bush by the old gate. It sneezed and ran. The bush died last winter. That sounds like a bear, and a bush it cannot stand.',
    'mitzie:3:asher':'Asher agrees it must be a bear. He says bushes like that grow wild out past the south road. If you take care lifting a cutting, he can grow it under Mitzie’s window.',
    'mitzie:3:fran':'Fran says she would feel better with that bush growing under Mitzie’s window again.',
    'mitzie:3:mitzie':'Mitzie asks if the bush will make the bear sneeze.',
    'mitzie:4:asher':'Asher says the cutting has taken. Nothing has come near the house since.',
    'mitzie:4:fran':'Fran thanks you. She no longer feels watched in the back yard.',
    'mitzie:4:mitzie':'Mitzie says the monster is gone. She has named the bush.',
    'love:1:tobias':'Tobias goes red when you mention the letter. He would rather not talk about it in the lane. An invitation to dinner might get him talking.'
  };
  const QUEST_NOTES = {
    // Creator rule (0.6.1): quest steps are sparked by talking with people, so the order box carries no hints. Only the letter itself is shown.
    love:['','“I need a love potion. I will pay whatever it costs. Please do not tell anyone. — Tobias”','“I need a love potion. I will pay whatever it costs. Please do not tell anyone. — Tobias”']
  };
  const GREENHOUSE = {price:1000,builder:'corin'};
  // Where clicking a map place takes you (0.6). The game still has four locations; every building in town leads to Town for now.
  // From 0.6.1 each of these buildings is its own location, and only what is in it can be done there (creator rule).
  const VISITABLE={inn:'the inn',tavern:'the tavern',supplies:'the supplies seller’s shop',eatery:'the eatery',workshop:'the carpenter’s workshop',storefront:'the empty storefront',parents:'your parents’ home',
    house1:'Hale and Odette’s house',house2:'Bram’s house',house3:'Petra’s house',house4:'Corin’s house',houseA:'Garrick and Lise’s house',houseB:'Nell’s house',houseC:'Ansel’s house',houseD:'Tobias’s house',
    farm:'Asher and Fran’s farm',mill:'the Dust mill',cemetery:'the cemetery'};
  function isLocation(id){return typeof id==='string'&&(hasOwn(LOCATIONS,id)||hasOwn(VISITABLE,id));}
  function locationInfo(id){return hasOwn(LOCATIONS,id)?LOCATIONS[id]:{name:PLACES[id].name,day:PLACES[id].detail,night:PLACES[id].detail};}
  const placeRoute=id=>id==='cottage'?'home':id==='gardenPlot'?'garden':id==='woods'||id==='stream'?'woods':id==='market'||id==='bridge'?'town':id==='wilderness'?'wilderness':typeof id==='string'&&hasOwn(VISITABLE,id)?id:null;
  const placeOf=location=>location==='home'?'cottage':location==='garden'?'gardenPlot':location==='town'?'market':location;
  const peopleAt=id=>Object.keys(PEOPLE).filter(person=>PEOPLE[person].home===id||PEOPLE[person].work===id);
  const MITZIE_FACTS=4;
  // 0.7 wilderness numbers. The 10% find chance is the creator's; the costs, yield and thanks are stand-ins.
  const WILD = {chance:0.1,harvestCost:10,careCost:25,leaves:3,thanks:5};
  function talkLine(n,id){
    const p=PEOPLE[id],q=n.quests,everyday=p.lines[n.absoluteDay%p.lines.length];
    const say=key=>{const first=!n.heard.includes(key);if(first)n.heard.push(key);return first;};
    if(id==='tobias'&&q.love===1){say('love:1:tobias');q.love=2;return QUEST_LINES['love:1:tobias'];}
    if(!['asher','fran','mitzie'].includes(id))return everyday;
    // Once the bush is growing the family says its thanks once and the quest is over.
    if(q.mitzie===4)return say(`mitzie:4:${id}`)?QUEST_LINES[`mitzie:4:${id}`]:everyday;
    // After the tea, Mitzie gives one new clue each day she is talked to; the last one names the bear and the bush.
    if(id==='mitzie'&&(q.mitzie===1||q.mitzie===2)&&n.heard.includes('mitzie:1:mitzie')){
      for(let i=0;i<MITZIE_FACTS;i++)if(say(`mitzie:fact:${i}`)){if(i===MITZIE_FACTS-1)q.mitzie=3;return QUEST_LINES[`mitzie:fact:${i}`];}
    }
    const key=`mitzie:${q.mitzie}:${id}`;
    if(hasOwn(QUEST_LINES,key)&&(say(key)||n.absoluteDay%2===0))return QUEST_LINES[key];
    return everyday;
  }
  // Creator rule (0.5.2): each day a villager is not spoken to costs 1 friendship. Stand-in: friendship cannot fall below 0.
  const FRIENDSHIP = {talk:1,decay:1};
  // Difficulty (creator rule, 0.5.1): for each ingredient in a potion's recipe, the days its plant takes to fully grow, plus 1 if it needs processing.
  // Foraged ingredients take 0 days. Stand-in: the recipe used is the family book's inherited one, or the easiest pair when there is none.
  function ingredientDifficulty(id){
    // Walks back through drying and grinding to the raw ingredient. Any processing counts as the single +1 in the creator's rule.
    let raw=id,processed=0;for(let step=0;step<4;step++)for(const p of Object.values(PROCESSES))for(const [from,to] of Object.entries(p.outputs))if(to===raw){raw=from;processed=1;}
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
    workshop:{name:'Carpenter’s workshop',kind:'Business',detail:'Timber, tools and repairs.'},
    storefront:{name:'Empty storefront',kind:'Business',detail:'A shop front that could be bought one day.'},
    parents:{name:'Parents’ home',kind:'Home',detail:'A smaller home for your parents’ retirement.'},
    house1:{name:'Hale and Odette’s house',kind:'Home',detail:'One of four family homes.'},
    house2:{name:'Bram’s house',kind:'Home',detail:'One of four family homes.'},
    house3:{name:'Petra’s house',kind:'Home',detail:'One of four family homes.'},
    house4:{name:'Corin’s house',kind:'Home',detail:'One of four family homes.'},
    houseA:{name:'Garrick and Lise’s house',kind:'Home',detail:'A family home.'},
    houseB:{name:'Nell’s house',kind:'Home',detail:'A family home.'},
    houseC:{name:'Ansel’s house',kind:'Home',detail:'A family home.'},
    houseD:{name:'Tobias’s house',kind:'Home',detail:'A family home.'},
    cottage:{name:'Herbalist’s cottage',kind:'Home',detail:'Your home, workbench and order box.'},
    gardenPlot:{name:'Your garden',kind:'Garden',detail:'Six beds behind the cottage.'},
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
    roadSouth:{name:'South road',kind:'Road',detail:'Leads out toward the wilderness.'},
    wilderness:{name:'Wilderness',kind:'Wild place',detail:'Untamed country beyond the south road.'}
  };
  // Chance comes from the saved seed, the day and a salt, so the same save always plays out the same way.
  function roll(seed,day,salt){let h=(seed^Math.imul(day+1,0x9E3779B1)^Math.imul(salt+1,0x85EBCA6B))>>>0;h=Math.imul(h^h>>>16,0x7FEB352D);h=Math.imul(h^h>>>15,0x846CA68B);return ((h^h>>>16)>>>0)/4294967296;}
  function weatherFor(seed,day){if(day===0)return 'clear';const total=WEATHER.odds.reduce((a,o)=>a+o[1],0);let r=roll(seed,day,0)*total;for(const [id,weight] of WEATHER.odds){if(r<weight)return id;r-=weight;}return WEATHER.odds[0][0];}
  const moonPhase=day=>{const d=day%MOON.cycle;return {day:d,name:MOON.phases.find(p=>d<=p[0])[1],full:d===MOON.fullDay};};
  const validSeed=seed=>Number.isInteger(seed)&&seed>=0&&seed<=0xFFFFFFFF;
  const initialWorld = seed => ({seed:validSeed(seed)?seed:0,weather:'clear',relationships:Object.fromEntries(Object.keys(PEOPLE).map(id=>[id,0])),talked:[],foraged:0});
  const initialStory = () => ({quests:{mitzie:0,love:0},heard:[],senses:[],hints:[],greenhouse:'none',ventures:0,bush:false});
  const pairKey=(a,b)=>[a,b].sort().join('+');
  const validPair=key=>{if(typeof key!=='string')return false;const p=key.split('+');return p.length===2&&p[0]<p[1]&&hasOwn(INGREDIENTS,p[0])&&hasOwn(INGREDIENTS,p[1]);};
  function brewResult(a,b){const shared=INGREDIENTS[a].find(p=>INGREDIENTS[b].includes(p));return shared?{property:shared,potion:PROPERTIES[shared].potion}:null;}
  // Properties the player has learned: one per recorded recipe, for both of its ingredients.
  function knownProperties(s){const known={};for(const id of Object.keys(INGREDIENTS))known[id]=[];for(const key of s.recipes){const [a,b]=key.split('+'),r=brewResult(a,b);for(const id of [a,b])if(!known[id].includes(r.property))known[id].push(r.property);}for(const h of s.hints||[]){const [id,prop]=h.split(':');if(!known[id].includes(prop))known[id].push(prop);}return known;}
  // Starting seeds and Dust are provisional starting assets. From 0.6 more seeds must be bought in town.
  const initialInventory = () => ({...Object.fromEntries(Object.keys(ITEMS).map(id=>[id,0])),dust:3,silverleafSeed:12,emberrootSeed:12});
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
  const initialState = seed => ({version:VERSION, absoluteDay:0, phase:0, energy:MAX_ENERGY, location:'home', pantry:3, inventory:initialInventory(), garden:initialGarden(), ...initialHerbalism(), ...initialTrade(0), ...initialWorld(seed), ...initialStory(), completed:[], log:[{day:0, phase:0, text:'You wake in your cottage. A new chapter begins.'}]});
  const calendar = (day) => ({year:Math.floor(day/120)+1, season:SEASONS[Math.floor((day%120)/30)], day:day%30+1, weekday:WEEKDAYS[day%7]});
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const clone = s => JSON.parse(JSON.stringify(s));
  function validCore(s,version) {
    return !!s && s.version===version && Number.isSafeInteger(s.absoluteDay) && s.absoluteDay>=0 && s.absoluteDay<Number.MAX_SAFE_INTEGER &&
      Number.isInteger(s.phase) && s.phase>=0 && s.phase<5 && Number.isInteger(s.energy) && s.energy>=0 && s.energy<=MAX_ENERGY &&
      (version>=8?isLocation(s.location):typeof s.location==='string'&&hasOwn(LOCATIONS,s.location)) && Number.isSafeInteger(s.pantry) && s.pantry>=0 &&
      Array.isArray(s.completed) && new Set(s.completed).size===s.completed.length && s.completed.every(id=>hasOwn(ACTIVITIES,id)&&ACTIVITIES[id].once) &&
      Array.isArray(s.log) && s.log.length<=LOG_LIMIT && s.log.every(e=>e && Number.isSafeInteger(e.day)&&e.day>=0&&e.day<=s.absoluteDay&&Number.isInteger(e.phase)&&e.phase>=0&&e.phase<5&&typeof e.text==='string'&&e.text.length<=500);
  }
  function validInventory(inv,ids){return !!inv&&typeof inv==='object'&&!Array.isArray(inv)&&Object.keys(inv).length===ids.length&&ids.every(id=>hasOwn(inv,id)&&Number.isSafeInteger(inv[id])&&inv[id]>=0);}
  function validGarden(g){return !!g&&Number.isInteger(g.dust)&&g.dust>=0&&g.dust<=GARDEN.dustDays&&Array.isArray(g.plots)&&g.plots.length===GARDEN.beds*GARDEN.spacesPerBed&&g.plots.every(p=>p===null||(p&&hasOwn(PLANTS,p.plant)&&Number.isInteger(p.progress)&&p.progress>=0&&p.progress<=PLANTS[p.plant].days&&Number.isInteger(p.neglect)&&p.neglect>=0&&p.neglect<=GARDEN.neglectLimit&&typeof p.dead==='boolean'&&p.dead===(p.neglect===GARDEN.neglectLimit)));}
  const uniqueList=(list,ok)=>Array.isArray(list)&&new Set(list).size===list.length&&list.every(ok);
  const OLD_RACK=['silverleafLeaf','wildHerb'],OLD_PEOPLE=['asher','fran','mitzie'];
  function validHerbalism(s,rackIds=Object.keys(PROCESSES.dry.outputs)){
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
  function validWorld(s,ids=Object.keys(PEOPLE)){
    const r=s.relationships;
    return validSeed(s.seed)&&typeof s.weather==='string'&&hasOwn(WEATHERS,s.weather)&&!!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===ids.length&&ids.every(id=>hasOwn(r,id)&&Number.isSafeInteger(r[id])&&r[id]>=0)&&
      uniqueList(s.talked,id=>typeof id==='string'&&ids.includes(id))&&Number.isSafeInteger(s.foraged)&&s.foraged>=0;
  }
  function validStory(s){
    const q=s.quests;
    return !!q&&typeof q==='object'&&!Array.isArray(q)&&Object.keys(q).length===2&&Number.isInteger(q.mitzie)&&q.mitzie>=0&&q.mitzie<=4&&Number.isInteger(q.love)&&q.love>=0&&q.love<=2&&
      uniqueList(s.heard,key=>typeof key==='string'&&hasOwn(QUEST_LINES,key))&&
      uniqueList(s.senses,id=>typeof id==='string'&&Object.values(POTIONS).some(p=>p.sense===id))&&
      uniqueList(s.hints,h=>{if(typeof h!=='string')return false;const [id,prop,extra]=h.split(':');return extra===undefined&&hasOwn(INGREDIENTS,id)&&INGREDIENTS[id].includes(prop);})&&
      ['none','offered','built'].includes(s.greenhouse);
  }
  function validWild(s){return Number.isSafeInteger(s.ventures)&&s.ventures>=0&&typeof s.bush==='boolean';
  }
  const V4_ITEMS=[...V3_ITEMS,'driedSilverleaf','driedWildHerb','groundEmberroot','calmingTea','growthTonic','warmingDraught','bitterDraught'],V6_ITEMS=[...V4_ITEMS,'rareMushroom'];
  const V8_ITEMS=[...V6_ITEMS,'driedMushroom','groundMushroom','sightPotion','scentPotion','tastePotion','touchPotion','hearingPotion'],V8_RACK=[...OLD_RACK,'rareMushroom'];
  const validV4=s=>validCore(s,4)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK);
  const validV5=s=>validCore(s,5)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK)&&validTrade(s,{...CUSTOMERS,...LEGACY_CUSTOMERS});
  const validV6=s=>validCore(s,6)&&validInventory(s.inventory,V6_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK)&&validTrade(s)&&validWorld(s,OLD_PEOPLE);
  const validFull=(s,version)=>validCore(s,version)&&validInventory(s.inventory,Object.keys(ITEMS))&&validGarden(s.garden)&&validHerbalism(s)&&validTrade(s)&&validWorld(s)&&validStory(s)&&validWild(s);
  function validState(s) {return validFull(s,VERSION);}
  // Migrations run in sequence: 1/2 → 3 (garden), 3 → 4 (herbalism), 4 → 5 (orders and money), 5 → 6 (weather, moon and townspeople), 6 → 7 (more townspeople, sense potions, quests, greenhouse), 7 → 8 (buildings as locations), 8 → 9 (wilderness and dried emberroot). Existing progress is kept; new fields start at their defaults.
  function loadState(s) {
    if(validState(s)) return clone(s);
    // 7 → 8: buildings became locations. The save shape is unchanged; a save standing in Town is now in the market square.
    // 7 → 8: buildings became locations (same shape). 8 → 9: wilderness, dried emberroot and the wardbush items; new fields start empty.
    for(const version of [7,8]){
      const ok=validCore(s,version)&&validInventory(s.inventory,V8_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,V8_RACK)&&validTrade(s)&&validWorld(s)&&validStory(s)&&s.quests.mitzie<=3&&!hasOwn(s,'ventures')&&!hasOwn(s,'bush');
      if(ok){const n={...clone(s),ventures:0,bush:false,version:VERSION};n.inventory={...Object.fromEntries(Object.keys(ITEMS).map(id=>[id,0])),...n.inventory};n.rack={...initialRack(),...n.rack};return validState(n)?n:null;}
    }
    let n=null;
    if((validCore(s,1)&&!hasOwn(s,'inventory')||validCore(s,2)&&validInventory(s.inventory,['wildHerb']))&&!hasOwn(s,'garden'))n={...clone(s),inventory:{...initialInventory(),wildHerb:s.inventory?s.inventory.wildHerb:0},garden:initialGarden()};
    else if(validCore(s,3)&&validInventory(s.inventory,V3_ITEMS)&&validGarden(s.garden)&&!hasOwn(s,'recipes')){n=clone(s);n.inventory={...initialInventory(),...n.inventory};n.garden={dust:n.garden.dust,tonic:false,plots:n.garden.plots};}
    if(n)n={...n,...initialHerbalism()};
    else if(validV4(s)&&!hasOwn(s,'orders')&&!hasOwn(s,'money'))n=clone(s);
    if(n)n={...n,...initialTrade(n.absoluteDay)};
    else if(validV5(s)&&!hasOwn(s,'weather')&&!hasOwn(s,'seed')){n=clone(s);for(const o of n.orders)if(hasOwn(LEGACY_CUSTOMERS,o.customer))o.customer=LEGACY_CUSTOMERS[o.customer];}
    // The day a pre-0.5 save is migrated stays clear, so no weather is applied retroactively.
    if(n)n={...n,...initialWorld(0)};
    else if(validV6(s)&&!hasOwn(s,'quests')&&!hasOwn(s,'greenhouse'))n=clone(s);
    if(!n)return null;
    // New items, rack hooks and townspeople start at zero. Mitzie's quest starts after the tea if a calming tea request from the farm was already fulfilled.
    const story=initialStory();if(n.orders.some(o=>o.customer==='farmFamily'&&o.item==='calmingTea'&&o.status==='fulfilled'))story.quests.mitzie=1;
    n={...n,inventory:{...Object.fromEntries(Object.keys(ITEMS).map(id=>[id,0])),...n.inventory},rack:{...initialRack(),...n.rack},relationships:{...initialWorld(0).relationships,...n.relationships},...story,version:VERSION};
    return validState(n)?n:null;
  }
  // Scent potion: the ingredients in hand that still have an unlearned property, as 'ingredient:property' in a fixed order.
  function hintChoices(s){const known=knownProperties(s),out=[];for(const id of Object.keys(INGREDIENTS))if(s.inventory[id]>0)for(const prop of INGREDIENTS[id])if(!known[id].includes(prop))out.push(`${id}:${prop}`);return out;}
  function available(s, action) {
    if (!action || typeof action.type!=='string') return 'Unknown action.';
    switch(action.type) {
      case 'travel': return !isLocation(action.to) ? 'Unknown location.' : action.to==='wilderness'&&s.quests.mitzie<3 ? 'You have no reason to venture into the wilderness yet.' : action.to===s.location ? 'You are already here.' : null;
      case 'activity': {
        const a=hasOwn(ACTIVITIES,action.id)?ACTIVITIES[action.id]:null;
        if(!a||a.retired) return 'Unknown activity.';
        if(a.location!==s.location) return 'You need to be in the right location.';
        if(action.id==='venture'&&s.bush) return 'You have found a bush. Harvest it first.';
        if(a.once&&s.completed.includes(action.id)) return 'Already done today.';
        if(a.item&&s.inventory[a.item]>Number.MAX_SAFE_INTEGER-WEATHER.rainForage-1) return 'Inventory is full.';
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
        if(p.use==='sense')return s.senses.includes(p.sense)?'It is already working today.':null;
        if(p.use==='hint')return hintChoices(s).length?null:'Nothing you are holding has a property left to learn.';
        if(s.draughtTaken)return 'One draught a day is enough.';
        return s.energy>=MAX_ENERGY?'You are not tired.':null;
      }
      case 'talk': {
        if(typeof action.person!=='string'||!hasOwn(PEOPLE,action.person))return 'There is no one by that name.';
        if(!peopleAt(placeOf(s.location)).includes(action.person))return `${PEOPLE[action.person].name} is not here.`;
        return s.talked.includes(action.person)?'You have already talked today.':null;
      }
      case 'harvestBush': {
        if(s.location!=='wilderness')return 'There are no such bushes here.';
        if(!s.bush)return 'You have not found a bush.';
        return s.energy<(action.care===true?WILD.careCost:WILD.harvestCost)?'Not enough energy.':null;
      }
      case 'giveCutting': {
        if(s.quests.mitzie!==3)return 'No one has asked for a cutting.';
        if(s.location!=='farm')return 'Asher is at the farm.';
        return s.inventory.bushCutting?null:'You have no cutting to give.';
      }
      case 'buildGreenhouse': {
        if(s.greenhouse==='built')return 'You already have a greenhouse.';
        if(s.greenhouse!=='offered')return 'No one has offered to build one.';
        if(s.location!==PEOPLE[GREENHOUSE.builder].work)return `${PEOPLE[GREENHOUSE.builder].name} is at his workshop.`;
        return s.money<GREENHOUSE.price?'Not enough coins.':null;
      }
      case 'acceptOrder': case 'declineOrder': case 'fulfillOrder': {
        if(s.location!=='home')return 'The order box is outside your cottage.';
        const o=s.orders.find(o=>o.id===action.id);
        if(!o||o.status==='fulfilled')return 'No such request in the order box.';
        if(action.type==='declineOrder')return orderNote(o)&&s.quests.mitzie===0?'Asher and Fran are counting on this one.':null;
        if(action.type==='acceptOrder')return o.status==='open'?null:'Already accepted.';
        if(o.status!=='accepted')return 'Accept the request first.';
        if(s.inventory[o.item]<o.quantity)return `You need ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;
        return s.money>Number.MAX_SAFE_INTEGER-o.reward?'Your purse is full.':null;
      }
      case 'buy': {
        const g=typeof action.item==='string'&&hasOwn(SHOP,action.item)?SHOP[action.item]:null;
        if(!g)return 'That is not for sale.';
        if(s.location!=='supplies')return 'Supplies are sold at the supplies seller’s shop.';
        if(s.money<g.price)return 'Not enough coins.';
        return (g.pantry?s.pantry:s.inventory[action.item])>=Number.MAX_SAFE_INTEGER?'Inventory is full.':null;
      }
      case 'meal':
        if(s.phase>2) return 'You have eaten all three meals today.';
        if(action.source==='pantry') return s.location!=='home'?'Eat at home first.':s.pantry===0?'The pantry is empty. Your parents will share a meal.':null;
        if(action.source==='parents') return s.location==='parents'?null:'Visit your parents to eat with them.';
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
      case 'travel': n.location=action.to; message=`You arrive at ${n.location==='home'?'your cottage':hasOwn(VISITABLE,n.location)?VISITABLE[n.location]:n.location==='town'?'the market square':LOCATIONS[n.location].name.toLowerCase()}.`; break;
      case 'activity': { const a=ACTIVITIES[action.id]; n.energy-=a.cost; if(a.once)n.completed.push(action.id); message=a.result;
        if(action.id==='forage'){const rain=n.weather==='rain';n.inventory[a.item]+=rain?WEATHER.rainForage:1;n.foraged++;if(rain)message='The rain has brought up fresh growth. You gather twice as many wild herbs.';
          if(n.phase===4&&moonPhase(n.absoluteDay).full&&roll(n.seed,n.absoluteDay,1000+n.foraged)<MOON.mushroomChance){n.inventory.rareMushroom++;message+=' Under the full moon you find a rare mushroom.';}}
        else if(a.item)n.inventory[a.item]++;
        if(action.id==='forage'){
          if(n.senses.includes('sight')){n.inventory[a.item]+=POTIONS.sightPotion.forage;message+=' Your sharpened eyes pick out an extra handful.';}
          if(n.quests.mitzie===1&&n.heard.some(key=>key.startsWith('mitzie:1:'))&&n.phase===4&&moonPhase(n.absoluteDay).day===0){n.quests.mitzie=2;message+=' Something moves in the dark off the path. You follow the sound, but you are not fast enough and find nothing.';}
        }
        if(action.id==='venture'){n.ventures++;if(roll(n.seed,n.absoluteDay,4000+n.ventures)<WILD.chance){n.bush=true;message='Among the thickets you find a low, prickly bush with a sharp smell. This is the kind the bear will not pass.';}}
        if(action.id==='pan'&&n.senses.includes('touch')&&roll(n.seed,n.absoluteDay,3000+n.log.length)<POTIONS.touchPotion.chance&&n.inventory.dust<Number.MAX_SAFE_INTEGER){n.inventory.dust++;message+=' Your steady hands catch a little extra.';}
        break; }
      case 'talk': {n.talked.push(action.person);n.relationships[action.person]+=FRIENDSHIP.talk;message=talkLine(n,action.person);break;}
      case 'harvestBush': {const care=action.care===true;n.energy-=care?WILD.careCost:WILD.harvestCost;n.bush=false;n.inventory.bushLeaf=Math.min(Number.MAX_SAFE_INTEGER,n.inventory.bushLeaf+WILD.leaves);if(care)n.inventory.bushCutting=Math.min(Number.MAX_SAFE_INTEGER,n.inventory.bushCutting+1);
        message=care?`Working slowly, you gather ${WILD.leaves} handfuls of leaves and lift a cutting with its roots whole.`:`You strip ${WILD.leaves} handfuls of leaves from the bush.`;break;}
      case 'giveCutting': n.inventory.bushCutting--;n.quests.mitzie=4;for(const id of ['asher','fran','mitzie'])n.relationships[id]+=WILD.thanks;message='Asher takes the cutting and plants it under Mitzie’s window. He says he will see that it takes.';break;
      case 'buildGreenhouse': n.money-=GREENHOUSE.price;n.greenhouse='built';message=`${PEOPLE[GREENHOUSE.builder].name} builds a greenhouse over your garden beds. Storms can no longer reach your plants.`;break;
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
        else{const first=!n.recipes.includes(key);if(first)n.recipes.push(key);n.inventory[r.potion]++;message=`You brew ${ITEMS[r.potion].name.toLowerCase()}.`+(first?` Both ingredients share the ${PROPERTIES[r.property].name.toLowerCase()} property. You record the recipe in the family book.`:'');}break;}
      case 'usePotion': {const p=POTIONS[action.item];n.inventory[action.item]--;
        if(p.use==='garden'){n.garden.tonic=true;message='You pour growth tonic over the beds. Tended plants will grow faster tonight.';}
        else if(p.use==='sense'){n.senses.push(p.sense);message=`You drink the ${ITEMS[action.item].name.toLowerCase()}. It will last until you sleep.`;}
        else if(p.use==='hint'){const choices=hintChoices(n),h=choices[Math.floor(roll(n.seed,n.absoluteDay,2000+n.hints.length)*choices.length)],[id,prop]=h.split(':');n.hints.push(h);message=`You drink the scent potion and breathe in. The ${ITEMS[id].name.toLowerCase()} smell ${PROPERTIES[prop].name.toLowerCase()}. You note it in the family book.`;}
        else{n.draughtTaken=true;n.energy=Math.min(MAX_ENERGY,n.energy+p.energy);message='You drink the warming draught. Heat spreads through your chest and your tiredness eases.';}break;}
      case 'acceptOrder': {const o=n.orders.find(o=>o.id===action.id);o.status='accepted';message=`You accept ${customerName(o)}’s request for ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;break;}
      case 'declineOrder': {const o=n.orders.find(o=>o.id===action.id);n.orders=n.orders.filter(x=>x!==o);message=`You set aside ${customerName(o)}’s request.`;break;}
      case 'fulfillOrder': {const o=n.orders.find(o=>o.id===action.id);n.inventory[o.item]-=o.quantity;n.money+=o.reward;o.status='fulfilled';if(o.customer==='farmFamily'&&o.item==='calmingTea'&&n.quests.mitzie===0)n.quests.mitzie=1;for(const id of CUSTOMERS[o.customer].people||[])n.relationships[id]+=orderFriendship(o);
        const done=n.orders.filter(x=>x.status==='fulfilled');if(done.length>ORDERS.history)n.orders=n.orders.filter(x=>x!==done[0]);
        message=`You set out ${o.quantity} ${ITEMS[o.item].name.toLowerCase()} for ${customerName(o)} and collect ${coins(o.reward)}.`;break;}
      case 'buy': {const g=SHOP[action.item];n.money-=g.price;if(g.pantry)n.pantry++;else n.inventory[action.item]++;message=`You buy ${g.pantry?'a pantry meal':g.name.toLowerCase()} for ${coins(g.price)}.`;break;}
      case 'meal': { const meal=PHASES[n.phase].meal; if(action.source==='pantry')n.pantry--; n.phase++; n.energy=MAX_ENERGY; message=action.source==='parents'?`You share ${meal.toLowerCase()} with your parents. There is always room for you at their table. Energy restored.`:`You eat ${meal.toLowerCase()} at home. Energy restored.`; break; }
      case 'nightfall': n.phase=4; message='You settle into the rocking chair. The last trace of twilight fades and the stars come into view.'; break;
      case 'sleep': {const deaths=updateGarden(n); let dried=0; for(const [id,count] of Object.entries(n.rack)){const out=PROCESSES.dry.outputs[id];n.inventory[out]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[out]+count);dried+=count;n.rack[id]=0;} let wrecked=0; if(n.weather==='storm'&&n.greenhouse!=='built')n.garden.plots.forEach((plot,i)=>{if(plot&&!plot.dead&&roll(n.seed,n.absoluteDay,100+i)<WEATHER.stormDamage){n.garden.plots[i]=null;wrecked++;}});
        n.draughtTaken=false; n.absoluteDay++; const arrived=pendingOrders(n).length<ORDERS.capacity; if(arrived)addOrder(n); n.phase=0; n.energy=MAX_ENERGY; for(const id of Object.keys(PEOPLE))if(!n.talked.includes(id))n.relationships[id]=Math.max(0,n.relationships[id]-FRIENDSHIP.decay); n.talked=[]; n.foraged=0; n.senses=[];
        const offer=wrecked>0&&n.greenhouse==='none'; if(offer)n.greenhouse='offered';
        const letter=n.quests.mitzie>=1&&n.quests.love===0; if(letter)n.quests.love=1;
        n.log=[]; // Creator rule (0.5.2): the journal clears on sleep, so it holds the current day only.
        // Today's weather is settled on waking. Rain counts as the day's watering; rain and mist top up the garden's Dust reserve.
        n.weather=weatherFor(n.seed,n.absoluteDay); n.completed=n.weather==='rain'?['water']:[];
        if(n.weather==='rain'||n.weather==='mist')n.garden.dust=Math.min(GARDEN.dustDays,n.garden.dust+WEATHER.dustGain);
        const sky={clear:'',rain:' Rain is falling. It waters the beds and adds to the garden’s Dust reserve.',mist:' Mist hangs over the garden and adds to its Dust reserve.',storm:' A storm is blowing in. Unprotected plants may not survive the night.'}[n.weather]+(moonPhase(n.absoluteDay).full?' The moon will be full tonight.':''); message='You sleep soundly and wake to a new day.'+(dried?' The herbs on the drying rack are ready.':'')+(arrived?' There is a new request in the order box.':'')+(deaths?` ${deaths} garden plant${deaths===1?' has':'s have'} died from neglect.`:'')+(wrecked?` The storm destroyed ${wrecked} garden plant${wrecked===1?'':'s'}.`:'')+(offer?` ${PEOPLE[GREENHOUSE.builder].name} the carpenter sends word that he could build you a greenhouse for ${coins(GREENHOUSE.price)}.`:'')+(letter?' There is a letter in the order box.':'')+sky.replace('Unprotected plants may not survive the night.',n.greenhouse==='built'?'The greenhouse will keep your plants safe.':'Unprotected plants may not survive the night.'); break;}
    }
    n.log.unshift({day:n.absoluteDay,phase:n.phase,text:message}); n.log=n.log.slice(0,LOG_LIMIT);
    return {ok:true,state:n,message};
  }
  return {VERSION,MAX_ENERGY,PHASES,LOCATIONS,ACTIVITIES,ITEMS,GARDEN,PLANTS,EQUIPMENT,PROPERTIES,INGREDIENTS,PROCESSES,BREW,POTIONS,INHERITED_RECIPES,CUSTOMERS,FIRST_ORDER,orderNote,WILD,MITZIE_FACTS,PRICES,ORDERS,ORDER_ROTATION,SHOP,pendingOrders,WEATHERS,WEATHER,MOON,PEOPLE,FRIENDSHIP,PLACES,QUEST_LINES,QUEST_NOTES,GREENHOUSE,hintChoices,placeRoute,placeOf,peopleAt,isLocation,locationInfo,VISITABLE,readyPlots,ingredientDifficulty,potionDifficulty,orderFriendship,weatherFor,moonPhase,pairKey,brewResult,knownProperties,plotStatus,inSeason,initialState,calendar,validState,loadState,available,apply};
});
