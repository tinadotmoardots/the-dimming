/* The Dimming — deterministic rules, independent of the browser UI. */
(function (root, factory) {
  const rules = factory();
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else root.Dimming = rules;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 19, MAX_ENERGY = 100;
  // Creator (2026-12-30): the player has Energy and Health. Nothing lowers Health yet; what does is the creator's to decide with combat. The maximum is a stand-in.
  const MAX_HEALTH = 100;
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
    wilderness: {name:'Wilderness', subtitle:'Along the south road', day:'The road grows faint and the country turns rough. Thickets close in and nothing here has been tended.', night:'The wilderness is very dark. Every sound seems closer than it is.'},
    woods: {name:'Woodland path', subtitle:'A safe path near town', day:'Tall trees rise above the path. Their leaves are unusually lush near the stream. You can wander here without worrying about danger.', night:'The trees frame a clear, star-filled sky. You follow the familiar path. The woods are not safe after dark.'},
    // 0.9: the road between the garden gate and the market square (creator: "set out on the road to town"). The wording is a stand-in.
    lane: {name:'Road to town', subtitle:'From the garden gate', day:'The lane runs from your garden gate toward the market square. A path turns off toward the woods, and a road climbs toward the Dust mill and the mountains.', night:'The lane is dark between the hedges. Lamplight shows ahead in the market square.'},
    // 0.11: the river bank, where the player fishes (creator D-106). Where it is reached from and the wording are stand-ins.
    river: {name:'River bank', subtitle:'Below the bridge', day:'The river slides past under the bridge, slow and green over its pools. The bank is trodden flat where people stand to fish.', night:'The river is a dark band under the bridge. Now and then something breaks the surface.'},
    mountains: {name:'Mountains', subtitle:'Above the town', day:'The trail climbs out of the trees onto bare rock. The stream starts somewhere above you.', night:'The mountains are black against the stars. Loose stones shift somewhere above the trail.'}
  };
  const ACTIVITIES = {
    // 0.7: each search has a chance of finding one of the bushes the bear avoids (creator rule, 10%). The cost is a stand-in.
    venture:{label:'Search the wilderness', location:'wilderness', cost:20, result:'You push through the thickets and find nothing of use.'},
    // 0.8: the mountains can be visited. The activity and its cost are stand-ins.
    trail:{label:'Walk the mountain trail', location:'mountains', cost:20, result:'You climb the trail above the town and look down on the stream and the mill.'},
    wash:{label:'Wash and brush your teeth', location:'home', room:'sleep', cost:0, once:true, result:'You wash up and feel ready for the day.'},
    tidy:{label:'Tidy the cottage', location:'home', room:'main', cost:10, once:true, again:s=>s.mess>0, result:'You sweep the floor and put the cottage in order.'},
    // 0.11: worms are bait for small fish. The cost and the number dug are stand-ins.
    dig:{label:'Dig for worms', location:'garden', cost:5, result:'You turn over the soil beside the beds and pick out three red worms.', item:'worms', quantity:3},
    water:{label:'Water the garden', location:'garden', cost:10, once:true, result:'You water the beds carefully.'},
    weed:{label:'Clear the garden beds', location:'garden', cost:20, once:true, result:'You pull weeds and clear the beds.'},
    // Retired in 0.5.2: talking is now the talk action, which asks which neighbor. The id stays so older saves that completed it still load.
    chat:{label:'Talk with a neighbor', location:'town', cost:0, once:true, retired:true, result:'You catch up with a familiar face. It is good to be among friends.'},
    visit:{label:'Visit your parents', location:'parents', cost:0, once:true, result:'Your parents are settling into retirement. They remind you that you are always welcome at their table.'},
    wander:{label:'Wander along the path', location:'woods', cost:0, result:'You take in the quiet woodland and listen to the stream.'},
    forage:{label:'Forage', location:'woods', cost:15, result:'You search the path and its banks.'},
    pan:{label:'Pan for Dust', location:'woods', cost:25, result:'You carefully pan the stream and collect a small measure of Dust.', item:'dust'},
    walk:{label:'Take a long woodland walk', location:'woods', cost:25, result:'You take the longer trail and return pleasantly tired.'},
    // Creator (after 0.9): observing the stream says something about the fish in the river. The wording and the odds are stand-ins; fishing, when built, must read the same roll.
    observe:{label:'Observe the stream', location:'woods', cost:0, result:'The water carries very fine particles. The tallest trees stand near its banks.'}
  };
  // Provisional content and balance; crop rules are data-driven.
  const GARDEN = {beds:6, spacesPerBed:4, dustDays:7, neglectLimit:3, plantCost:2, harvestCost:3, removeCost:2, dustCost:5};
  const PLANTS = {
    // Medicinal herbs of the period (0.10, creator 2026-12-30). What each was used for is in the item's `lore`, with sources in docs/historical-reference.md section 12.
    // Seasons and days are stand-ins: days are the real time from sowing to a first harvest divided by ten. From 0.10.2 they are the only garden plants (creator 2026-12-31).
    sage:{name:'Sage', seed:'sageSeed', seasons:['Spring', 'Summer', 'Autumn'], days:8, harvest:{part:'leaves',item:'sage',quantity:2,regrow:3}},
    rue:{name:'Rue', seed:'rueSeed', seasons:['Summer', 'Autumn'], days:8, harvest:{part:'leaves',item:'rue',quantity:2,regrow:3}},
    wormwood:{name:'Wormwood', seed:'wormwoodSeed', seasons:['Summer', 'Autumn'], days:9, harvest:{part:'leaves',item:'wormwood',quantity:2,regrow:3}},
    hyssop:{name:'Hyssop', seed:'hyssopSeed', seasons:['Summer', 'Autumn'], days:8, harvest:{part:'leaves',item:'hyssop',quantity:2,regrow:3}},
    fennel:{name:'Fennel', seed:'fennelSeed', seasons:['Summer', 'Autumn'], days:9, harvest:{part:'seed heads',item:'fennel',quantity:2,regrow:0}},
    mint:{name:'Mint', seed:'mintSeed', seasons:['Spring', 'Summer', 'Autumn'], days:6, harvest:{part:'leaves',item:'mint',quantity:3,regrow:2}},
    betony:{name:'Betony', seed:'betonySeed', seasons:['Summer'], days:9, harvest:{part:'leaves',item:'betony',quantity:2,regrow:3}},
    chamomile:{name:'Chamomile', seed:'chamomileSeed', seasons:['Spring', 'Summer'], days:6, harvest:{part:'flowers',item:'chamomile',quantity:2,regrow:2}},
    mugwort:{name:'Mugwort', seed:'mugwortSeed', seasons:['Summer', 'Autumn'], days:8, harvest:{part:'leaves',item:'mugwort',quantity:2,regrow:3}},
    yarrow:{name:'Yarrow', seed:'yarrowSeed', seasons:['Summer'], days:8, harvest:{part:'flower heads',item:'yarrow',quantity:2,regrow:3}},
    comfrey:{name:'Comfrey', seed:'comfreySeed', seasons:['Spring', 'Summer', 'Autumn'], days:7, harvest:{part:'root',item:'comfrey',quantity:1,regrow:0}},
    poppy:{name:'Poppy', seed:'poppySeed', seasons:['Summer'], days:9, harvest:{part:'seed heads',item:'poppy',quantity:1,regrow:0}},
    henbane:{name:'Henbane', seed:'henbaneSeed', seasons:['Summer'], days:9, harvest:{part:'leaves',item:'henbane',quantity:1,regrow:0}},
    valerian:{name:'Valerian', seed:'valerianSeed', seasons:['Spring', 'Summer', 'Autumn'], days:12, harvest:{part:'root',item:'valerian',quantity:1,regrow:0}},
    vervain:{name:'Vervain', seed:'vervainSeed', seasons:['Summer', 'Autumn'], days:8, harvest:{part:'leaves',item:'vervain',quantity:2,regrow:3}},
    stJohnsWort:{name:'St John’s wort', seed:'stJohnsWortSeed', seasons:['Summer'], days:9, harvest:{part:'flowers',item:'stJohnsWort',quantity:2,regrow:0}}
  };
  // The invented plants were removed in 0.10.2 (creator 2026-12-31). They are kept here only so that an older save can be read and its beds cleared.
  const RETIRED_PLANTS = {silverleaf:{name:'Silverleaf',seed:'silverleafSeed',days:3},emberroot:{name:'Emberroot',seed:'emberrootSeed',days:4}};
  const V3_ITEMS = ['wildHerb','dust','silverleafSeed','emberrootSeed','silverleafLeaf','emberrootRoot'];
  // Item records (0.10, T-59). Every item has one record that shops, the inventory, selling, gifts and later cooking and likes all read.
  //   type   what kind of thing it is (ITEM_TYPES)
  //   value  its listed price in coins; 1 coin is a farthing (accepted default Q-07). 0 means it cannot be bought or sold
  //   unit   what one of it is, for goods sold by measure
  //   shape, color  how it is drawn in the inventory; the outlines themselves live in src/ui.js
  //   tags   what it counts as: dryable, grindable and brewable follow PROCESSES and BREWABLE (a test checks it); food and its kinds are for cooking and likes
  //   source where it comes from (ITEM_SOURCES); needs is the equipment that makes it
  // Ids from before 0.10 are unchanged. Every value, shape, colour and tag is provisional; the basis of each price is in docs/items-and-economy.md.
  const ITEM_TYPES = {seed:'Seed',ingredient:'Potion ingredient',potion:'Potion',material:'Material',food:'Food',tool:'Tool',tackle:'Tackle',bait:'Bait',fish:'Fish',flower:'Flower'};
  const ITEM_SHAPES = ['seed','leaf','root','mushroom','ground','potion','dust','cutting','egg','jug','wedge','pot','sack','bulb','meat','spice','blade','cask','rod','hook','tool','candle','fish','flower','worm'];
  const ITEM_SOURCES = {forage:'Foraged on the woodland path',pan:'Panned from the stream',garden:'Grown in the garden',wilderness:'Cut from a bearbane bush in the wilderness',dry:'Dried on the drying rack',grind:'Ground in the mortar',brew:'Brewed in the kettle',
    supplies:'Bought from Petra',farm:'Bought at Asher and Fran’s farm',market:'Bought at a market stall',tavern:'Bought at the tavern',bakehouse:'Bought at the bakehouse',workshop:'Bought at the carpenter’s workshop',dell:'Brought from away by Dell',river:'Caught at the river bank',dig:'Dug in the garden',cut:'Cut on the cutting board',cook:'Cooked in the kitchen'};
  const item=(name,type,value,shape,color,tags,source,more)=>({name,type,value,shape,color,tags,source,...more});
  const rack={needs:'dryingRack'},mortar={needs:'mortar'},kettle={needs:'kettle'};
  // Tag `retired` (0.10.2): an invented ingredient that is no longer found, grown, dried, ground or brewed. A save that holds some keeps them and can sell them to Dell.
  const ITEMS = {
    wildHerb:item('Wild herbs','ingredient',1,'leaf','#8fb56a',['herb','retired'],['forage']),
    dust:item('Dust','material',6,'dust','#c9b8e8',['dust'],['pan','supplies']),
    silverleafSeed:item('Silverleaf seeds','seed',2,'seed','#b9d3cc',['seed','retired'],['supplies']),
    emberrootSeed:item('Emberroot seeds','seed',3,'seed','#d9703f',['seed','retired'],['supplies']),
    silverleafLeaf:item('Silverleaf leaves','ingredient',1,'leaf','#b9d3cc',['herb','retired'],['garden']),
    emberrootRoot:item('Emberroot roots','ingredient',3,'root','#d9703f',['herb','retired'],['garden']),
    driedSilverleaf:item('Dried silverleaf','ingredient',2,'leaf','#b9d3cc',['herb','retired'],['dry'],rack),
    driedWildHerb:item('Dried wild herbs','ingredient',2,'leaf','#8fb56a',['herb','retired'],['dry'],rack),
    groundEmberroot:item('Ground emberroot','ingredient',5,'ground','#d9703f',['herb','retired'],['grind'],mortar),
    driedEmberroot:item('Dried emberroot','ingredient',4,'root','#d9703f',['herb','retired'],['dry'],rack),
    bushLeaf:item('Bearbane leaves','ingredient',4,'leaf','#4f9a78',['herb','fresh','dryable'],['wilderness']),
    driedBushLeaf:item('Dried bearbane leaves','ingredient',5,'leaf','#4f9a78',['herb','dried','brewable'],['dry'],rack),
    bushCutting:item('Bearbane cuttings','material',12,'cutting','#4f9a78',['cutting'],['wilderness']),
    repellingPotion:item('Repelling potion','potion',16,'potion','#4f9a78',['potion'],['brew'],kettle),
    // No such potion exists (creator rule, 0.8), so it has no price and no source.
    lovePotion:item('Love potion','potion',0,'potion','#e58fb0',['potion'],[]),
    rareMushroom:item('Rare mushrooms','ingredient',24,'mushroom','#b99ad9',['mushroom','retired'],['forage']),
    driedMushroom:item('Dried mushrooms','ingredient',26,'mushroom','#b99ad9',['mushroom','retired'],['dry'],rack),
    groundMushroom:item('Ground mushrooms','ingredient',28,'ground','#b99ad9',['mushroom','retired'],['grind'],mortar),
    sightPotion:item('Sight potion','potion',40,'potion','#7fb8e6',['potion'],['brew'],kettle),
    scentPotion:item('Scent potion','potion',40,'potion','#e6c07f',['potion'],['brew'],kettle),
    tastePotion:item('Taste potion','potion',40,'potion','#e68f7f',['potion'],['brew'],kettle),
    touchPotion:item('Touch potion','potion',40,'potion','#c9e67f',['potion'],['brew'],kettle),
    hearingPotion:item('Hearing potion','potion',40,'potion','#a08fe6',['potion'],['brew'],kettle),
    calmingTea:item('Calming tea','potion',11,'potion','#9fd9c4',['potion'],['brew'],kettle),
    growthTonic:item('Growth tonic','potion',10,'potion','#7fd97f',['potion'],['brew'],kettle),
    warmingDraught:item('Warming draught','potion',8,'potion','#e6a04f',['potion'],['brew'],kettle),
    bitterDraught:item('Bitter draught','potion',3,'potion','#8f8a6a',['potion'],['brew'],kettle),
    // Food goods (0.10, T-62 and T-63). They can be bought, carried, given and sold. Nothing cooks or eats them until cooking is built.
    eggs:item('Eggs','food',1,'egg','#eadfc6',['food','egg'],['farm'],{unit:'half dozen'}),
    milk:item('Milk','food',2,'jug','#f1eee6',['food','dairy','drink'],['farm'],{unit:'gallon'}),
    butter:item('Butter','food',4,'wedge','#ecd67a',['food','dairy'],['farm'],{unit:'pound'}),
    cheese:item('Cheese','food',2,'wedge','#d9a94f',['food','dairy'],['farm'],{unit:'pound'}),
    honey:item('Honey','food',7,'pot','#d99a2b',['food','sweet'],['farm'],{unit:'quart'}),
    bacon:item('Bacon','food',2,'meat','#c0626e',['food','meat'],['farm'],{unit:'pound'}),
    chicken:item('Chicken','food',4,'meat','#dcb590',['food','meat'],['farm'],{unit:'bird'}),
    salt:item('Salt','food',1,'sack','#e6e6ea',['food','seasoning'],['supplies'],{unit:'pound'}),
    flour:item('Flour','food',1,'sack','#e8d9b4',['food','grain'],['supplies'],{unit:'pound'}),
    peas:item('Dried peas','food',1,'sack','#9db56a',['food','vegetable'],['supplies'],{unit:'pound'}),
    onion:item('Onions','food',1,'bulb','#c98f4a',['food','vegetable'],['farm','market'],{unit:'bunch'}),
    leek:item('Leeks','food',1,'bulb','#a9c98a',['food','vegetable'],['farm','market'],{unit:'bunch'}),
    cabbage:item('Cabbage','food',1,'bulb','#6fae7b',['food','vegetable'],['farm','market'],{unit:'head'}),
    turnip:item('Turnips','food',1,'bulb','#d8c7e0',['food','vegetable'],['farm','market'],{unit:'bunch'}),
    ale:item('Ale','food',4,'jug','#b9823f',['food','drink'],['tavern'],{unit:'gallon'}),
    pepper:item('Pepper','food',12,'spice','#a89a8a',['food','spice','import'],['dell'],{unit:'ounce'}),
    // Medicinal herbs grown from seed (0.10). From 0.10.2 they are the potion ingredients. From 0.10.4 only the dried and ground forms go in the kettle.
    sageSeed:item('Sage seeds','seed',2,'seed','#a3b59a',['seed'],['supplies']),
    sage:item('Sage','ingredient',1,'leaf','#a3b59a',['herb','medicinal','fresh','dryable'],['garden'],{lore:'A tonic for general health and a remedy for toothache; also a seasoning.'}),
    rueSeed:item('Rue seeds','seed',2,'seed','#7fa6a0',['seed'],['supplies']),
    rue:item('Rue','ingredient',1,'leaf','#7fa6a0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Called the antidote of poisons; kept against disease, insects and witches, and given for headache and snakebite.'}),
    wormwoodSeed:item('Wormwood seeds','seed',2,'seed','#b7c2b0',['seed'],['supplies']),
    wormwood:item('Wormwood','ingredient',1,'leaf','#b7c2b0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Very bitter; given to drive out worms, and for the eyes and the heart.'}),
    hyssopSeed:item('Hyssop seeds','seed',2,'seed','#7c86c9',['seed'],['supplies']),
    hyssop:item('Hyssop','ingredient',1,'leaf','#7c86c9',['herb','medicinal','fresh','dryable'],['garden'],{lore:'A bitter herb for the mouth and against worms; also a flavouring.'}),
    fennelSeed:item('Fennel seeds','seed',2,'seed','#c9c45f',['seed'],['supplies']),
    fennel:item('Fennel','ingredient',2,'seed','#c9c45f',['herb','medicinal','fresh','dryable'],['garden'],{lore:'For the stomach, dropsy and the eyes; one of the nine herbs of the old charm against venom.'}),
    mintSeed:item('Mint seeds','seed',2,'seed','#5fb58a',['seed'],['supplies']),
    mint:item('Mint','ingredient',1,'leaf','#5fb58a',['herb','medicinal','fresh','dryable'],['garden'],{lore:'For toothache and sickness of the stomach; sweetens the breath and is strewn on floors.'}),
    betonySeed:item('Betony seeds','seed',3,'seed','#b58ab0',['seed'],['supplies']),
    betony:item('Betony','ingredient',2,'leaf','#b58ab0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'For ailments of the head, earache, toothache and cough, and against fearfulness; one of the nine herbs.'}),
    chamomileSeed:item('Chamomile seeds','seed',2,'seed','#e8e0a0',['seed'],['supplies']),
    chamomile:item('Chamomile','ingredient',1,'bulb','#e8e0a0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'For headache, the liver and the stone; put in washing water and baths; one of the nine herbs.'}),
    mugwortSeed:item('Mugwort seeds','seed',2,'seed','#8a9a7a',['seed'],['supplies']),
    mugwort:item('Mugwort','ingredient',1,'leaf','#8a9a7a',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Named first of the nine herbs in the old charm against venom.'}),
    yarrowSeed:item('Yarrow seeds','seed',2,'seed','#e6e6dc',['seed'],['supplies']),
    yarrow:item('Yarrow','ingredient',2,'bulb','#e6e6dc',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Stops bleeding from wounds; also for headache and heartburn.'}),
    comfreySeed:item('Comfrey seeds','seed',2,'seed','#6a5a4a',['seed'],['supplies']),
    comfrey:item('Comfrey','ingredient',3,'root','#6a5a4a',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Known as knitbone: a poultice for broken bones, sprains and wounds.'}),
    poppySeed:item('Poppy seeds','seed',3,'seed','#c9a0b0',['seed'],['supplies']),
    poppy:item('Poppy','ingredient',4,'pot','#c9a0b0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Brings sleep, eases fever and dulls pain. One of the ingredients of dwale, the sleeping draught given before surgery.'}),
    henbaneSeed:item('Henbane seeds','seed',3,'seed','#a0a05a',['seed'],['supplies']),
    henbane:item('Henbane','ingredient',4,'leaf','#a0a05a',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Poisonous. Dulls pain and brings sleep; one of the ingredients of dwale.'}),
    valerianSeed:item('Valerian seeds','seed',3,'seed','#d9c9b0',['seed'],['supplies']),
    valerian:item('Valerian','ingredient',4,'root','#d9c9b0',['herb','medicinal','fresh','dryable'],['garden'],{lore:'A root to calm and bring sleep.'}),
    vervainSeed:item('Vervain seeds','seed',3,'seed','#9a8ac9',['seed'],['supplies']),
    vervain:item('Vervain','ingredient',2,'leaf','#9a8ac9',['herb','medicinal','fresh','dryable'],['garden'],{lore:'For the stomach, liver, lungs and bites; believed to bring good luck and cheer at table.'}),
    stJohnsWortSeed:item('St John’s wort seeds','seed',3,'seed','#e6c84f',['seed'],['supplies']),
    stJohnsWort:item('St John’s wort','ingredient',2,'bulb','#e6c84f',['herb','medicinal','fresh','dryable'],['garden'],{lore:'Gathered at midsummer; for wounds, and hung up against evil spirits.'}),
    // Goods that are not made or grown near the town; only Dell brings them (creator 2026-12-30).
    ginger:item('Ginger','food',6,'spice','#d9b56a',['food','spice','import'],['dell'],{unit:'ounce'}),
    cinnamon:item('Cinnamon','food',6,'spice','#b5723f',['food','spice','import'],['dell'],{unit:'ounce'}),
    saffron:item('Saffron','food',10,'spice','#e6843f',['food','spice','import'],['dell'],{unit:'quarter ounce'}),
    sugar:item('Sugar','food',6,'sack','#f4f1ea',['food','sweet','import'],['dell'],{unit:'ounce'}),
    almonds:item('Almonds','food',8,'sack','#cfa97a',['food','nut','import'],['dell'],{unit:'pound'}),
    raisins:item('Raisins','food',8,'sack','#6a4a6a',['food','fruit','sweet','import'],['dell'],{unit:'pound'}),
    mandrake:item('Mandrake root','ingredient',48,'root','#a8885a',['medicinal','import'],['dell'],{lore:'Used to put a patient to sleep before surgery, and in love potions.'}),
    frankincense:item('Frankincense','ingredient',12,'dust','#e6d9a0',['resin','import'],['dell'],{lore:'A resin burned as incense.'}),
    myrrh:item('Myrrh','ingredient',12,'dust','#a86a4a',['resin','import'],['dell'],{lore:'A bitter resin used in salves and incense.'}),
    // Baked goods (0.10): the bakehouse and the pastry seller.
    bread:item('Bread','food',1,'wedge','#c9a06a',['food','grain','baked'],['bakehouse'],{unit:'loaf'}),
    pasty:item('Pasties','food',2,'wedge','#d9b07a',['food','baked'],['market'],{unit:'one'}),
    // Tools and tackle (0.10.1, creator 2026-12-30: items may be on sale before anything uses them). `does` says what each is for; nothing uses them yet.
    cookingPot:item('Cooking pot','tool',2,'pot','#b5653f',['kitchen', 'clay'],['supplies'],{does:'An earthenware pot for pottage, stews and boiling.'}),
    bakestone:item('Bakestone','tool',4,'tool','#8f939c',['kitchen', 'stone'],['supplies'],{does:'A flat stone set by the fire for flat breads and cakes.'}),
    quern:item('Hand quern','tool',24,'tool','#8f939c',['kitchen', 'stone'],['supplies'],{does:'Two stones turned by hand to grind grain.'}),
    tallowCandles:item('Tallow candles','material',6,'candle','#e6dcb0',['light'],['supplies'],{does:'Candles of rendered fat, sold by the pound.',unit:'pound'}),
    cuttingBoard:item('Cutting board','tool',2,'tool','#a8845a',['kitchen', 'wood'],['workshop'],{does:'A board for cutting on.'}),
    pail:item('Pail','tool',24,'cask','#a8845a',['kitchen', 'wood'],['workshop'],{does:'A wooden bucket for milk and water.'}),
    churn:item('Butter churn','tool',12,'cask','#b8946a',['kitchen', 'wood'],['workshop'],{does:'Turns cream into butter.'}),
    cheesePress:item('Cheese press','tool',16,'tool','#98744a',['kitchen', 'wood'],['workshop'],{does:'Presses curds into cheese.'}),
    barrel:item('Barrel','tool',12,'cask','#88643a',['kitchen', 'wood'],['workshop'],{does:'For salting meat and fish, or for keeping ale.'}),
    fishingRod:item('Fishing rod and line','tackle',8,'rod','#a8845a',['fishing', 'wood'],['workshop'],{does:'A rod with a horsehair line.'}),
    handcart:item('Handcart','tool',60,'tool','#78542a',['field', 'wood'],['workshop'],{does:'Carries a load too heavy for a basket.'}),
    knife:item('Knife','tool',6,'blade','#aab0bb',['kitchen', 'metal', 'import'],['dell'],{does:'For cutting, gutting and slicing.'}),
    skinningKnife:item('Skinning knife','tool',8,'blade','#c0c6d0',['field', 'metal', 'import'],['dell'],{does:'For dressing an animal in the field.'}),
    fryingPan:item('Frying pan','tool',16,'pot','#7a808b',['kitchen', 'metal', 'import'],['dell'],{does:'A long-handled iron pan.'}),
    spit:item('Spit','tool',12,'rod','#aab0bb',['kitchen', 'metal', 'import'],['dell'],{does:'An iron rod for roasting before the fire.'}),
    gridiron:item('Gridiron','tool',12,'tool','#9aa0ab',['kitchen', 'metal', 'import'],['dell'],{does:'An iron grate to grill on or stand pots on.'}),
    brassPot:item('Brass pot','tool',96,'pot','#c9a54a',['kitchen', 'metal', 'import'],['dell'],{does:'A large pot that lasts a lifetime.'}),
    hooks:item('Fish hooks','tackle',2,'hook','#aab0bb',['fishing', 'metal', 'import'],['dell'],{does:'Five iron hooks.',unit:'five'}),
    snare:item('Snares','tackle',2,'hook','#b8946a',['field', 'import'],['dell'],{does:'Cord nooses for rabbits and birds.'}),
    axe:item('Axe','tool',20,'tool','#aab0bb',['field', 'metal', 'import'],['dell'],{does:'For felling and splitting firewood.'}),
    spade:item('Spade','tool',12,'blade','#8a909b',['field', 'metal', 'import'],['dell'],{does:'An iron-shod spade for digging.'}),
    pick:item('Pick','tool',20,'tool','#7a808b',['field', 'metal', 'import'],['dell'],{does:'For breaking rock.'}),
    hammerChisel:item('Hammer and chisel','tool',16,'tool','#c0c6d0',['field', 'metal', 'import'],['dell'],{does:'For working stones out of rock.'})
  };
  // The goods added in 0.10; a save from before then has none of them.
  const GOODS_13 = ['eggs','milk','butter','cheese','honey','bacon','chicken','salt','flour','peas','onion','leek','cabbage','turnip','ale','pepper',
    'sageSeed','sage','rueSeed','rue','wormwoodSeed','wormwood','hyssopSeed','hyssop','fennelSeed','fennel','mintSeed','mint','betonySeed','betony','chamomileSeed','chamomile','mugwortSeed','mugwort','yarrowSeed','yarrow','comfreySeed','comfrey','poppySeed','poppy','henbaneSeed','henbane','valerianSeed','valerian','vervainSeed','vervain','stJohnsWortSeed','stJohnsWort','ginger','cinnamon','saffron','sugar','almonds','raisins','mandrake','frankincense','myrrh','bread','pasty'];
  // The tools and tackle added in 0.10.1; a schema 13 save has none of them.
  const GOODS_14 = ['cookingPot','bakestone','quern','tallowCandles','cuttingBoard','pail','churn','cheesePress','barrel','fishingRod','handcart','knife','skinningKnife','fryingPan','spit','gridiron','brassPot','hooks','snare','axe','spade','pick','hammerChisel'];
  // Herbalism. Rebuilt in 0.10.2 on the creator's direction of 2026-12-31 (docs/creator-notes/notes-after-0.10.1.md, Entry 1): the invented ingredients are gone,
  // potions are made from the real herbs, and a herb no longer has to be dried first. A fresh herb and its dried form are two different ingredients.
  const EQUIPMENT = {dryingRack:{name:'Drying rack'},mortar:{name:'Mortar and pestle'},kettle:{name:'Kettle'}};
  const HERBS = Object.keys(PLANTS);
  // Flowers (0.11, creator D-104). They grow in the beds under the garden rules and are not herbs: nothing dries, grinds or brews them.
  // The six are flowers named for medieval gardens in docs/historical-reference.md section 10. Seasons, days, yields and prices are stand-ins.
  const HERB_PLANTS = {...PLANTS};
  const FLOWERS = {
    rose:{name:'Rose', seed:'roseSeed', seasons:['Summer'], days:12, harvest:{part:'flowers',item:'rose',quantity:2,regrow:4}},
    lily:{name:'Lily', seed:'lilySeed', seasons:['Summer'], days:10, harvest:{part:'flowers',item:'lily',quantity:1,regrow:0}},
    violet:{name:'Violet', seed:'violetSeed', seasons:['Spring'], days:6, harvest:{part:'flowers',item:'violet',quantity:3,regrow:2}},
    iris:{name:'Iris', seed:'irisSeed', seasons:['Spring', 'Summer'], days:9, harvest:{part:'flowers',item:'iris',quantity:1,regrow:0}},
    columbine:{name:'Columbine', seed:'columbineSeed', seasons:['Spring', 'Summer'], days:8, harvest:{part:'flowers',item:'columbine',quantity:2,regrow:3}},
    marigold:{name:'Marigold', seed:'marigoldSeed', seasons:['Summer', 'Autumn'], days:6, harvest:{part:'flowers',item:'marigold',quantity:3,regrow:2}}
  };
  Object.assign(PLANTS,FLOWERS);
  {const f=(id,seedValue,value,color,lore)=>{ITEMS[id+'Seed']=item(FLOWERS[id].name+' seeds','seed',seedValue,'seed',color,['seed','flower'],['supplies']);ITEMS[id]=item(id==='lily'?'Lilies':id==='iris'?'Irises':FLOWERS[id].name+'s','flower',value,'flower',color,['flower','gift'],['garden'],{lore});};
    f('rose',4,3,'#c0566b','Grown in monastery gardens by the 12th century. Red roses stood for charity and white for chastity.');
    f('lily',4,3,'#ece6d2','The white lily stood for purity, and its scent was thought to lift the heart.');
    f('violet',2,1,'#7f6bb5','One of the flowers Albertus Magnus names for a pleasure garden.');
    f('iris',3,2,'#6f7fc4','One of the flowers Albertus Magnus names for a pleasure garden.');
    f('columbine',2,1,'#9a7fc0','One of the flowers Albertus Magnus names for a pleasure garden.');
    f('marigold',2,1,'#e0a03c','Pot marigold. Its petals stood in for saffron.');}
  // Fishing (0.11, creator D-106). Bait and fish. From 0.12 the three sizes are named kinds taken from the recipes (creator 2027-01-02): the ids stay, the small fish is a roach, the medium a tench and the large a pike; the eel is a second large fish.
  ITEMS.worms=item('Worms','bait',0,'worm','#c98a7a',['fishing','bait'],['dig'],{does:'Red worms. Bait for small fish.'});
  ITEMS.smallFish=item('Roach','fish',1,'fish','#9db4c0',['fish','bait'],['river'],{does:'A small river fish. Also bait for a pike or an eel.'});
  ITEMS.mediumFish=item('Tench','fish',3,'fish','#86a3a0',['fish'],['river'],{does:'A middling fish of slow water.'});
  ITEMS.largeFish=item('Pike','fish',8,'fish','#6f8f86',['fish'],['river'],{does:'A large river fish.'});
  // What 0.11 added; a schema 17 save has none of these.
  const GOODS_18 = ['worms','smallFish','mediumFish','largeFish',...Object.keys(FLOWERS).flatMap(id=>[id+'Seed',id])];
  // Cooking (0.12, creator 2027-01-02, docs/creator-notes/notes-after-0.11.md Entry 1): the dishes are real recipes from The Forme of Cury (about 1390),
  // and the recipes decide which ingredients, farm animals and fish the game holds. The sources are in docs/historical-reference.md section 14.
  // Hers: real recipes, that they decide the ingredients, animals and fish, a kitchen, a cookbook that shows every recipe, and the kitchen usable in a new game.
  // Stand-ins: which recipes, what each leaves out, every quantity (one of each), every price, who sells what, the tools, the costs and how many meals a dish makes.
  {const food=(name,value,shape,color,tags,source,unit)=>item(name,'food',value,shape,color,['food',...tags],source,{unit});
    ITEMS.beans=food('Dried beans',1,'sack','#b59a6a',['vegetable'],['supplies'],'pound');
    ITEMS.vinegar=food('Vinegar',1,'jug','#b08a5a',['seasoning'],['supplies'],'quart');
    ITEMS.pork=food('Pork',2,'meat','#d98f8f',['meat'],['farm'],'pound');
    ITEMS.goose=food('Goose',16,'meat','#e0cfb0',['meat'],['farm'],'bird');
    ITEMS.garlic=food('Garlic',1,'bulb','#ece6d2',['vegetable'],['farm','market'],'head');
    ITEMS.parsley=food('Parsley',1,'leaf','#5fa05a',['vegetable'],['farm','market'],'bunch');
    ITEMS.apple=food('Apples',1,'bulb','#c96a5a',['vegetable','fruit'],['farm','market'],'half dozen');
    ITEMS.wine=food('Wine',12,'jug','#8a3a4a',['drink'],['tavern'],'gallon');
    ITEMS.oil=food('Olive oil',6,'jug','#c9c45f',['import'],['dell'],'pint');}
  ITEMS.eel=item('Eel','fish',8,'fish','#5f7a70',['fish'],['river'],{does:'A large river fish.'});
  // What the cutting board makes of each thing (creator D-107: the item on the board, then the knife). A cut thing is listed at the price of the whole one.
  const CUTS = {onion:{item:'cutOnion',name:'Chopped onions'},leek:{item:'cutLeek',name:'Sliced leeks'},cabbage:{item:'cutCabbage',name:'Quartered cabbage'},turnip:{item:'cutTurnip',name:'Diced turnips'},chicken:{item:'cutChicken',name:'Jointed chicken'},goose:{item:'cutGoose',name:'Jointed goose'}};
  for(const [id,c] of Object.entries(CUTS)){const f=ITEMS[id];ITEMS[c.item]=item(c.name,'food',f.value,f.shape,f.color,['food','cut'],['cut'],{unit:f.unit});}
  // The kitchen (creator 2027-01-02: "We'll add a kitchen to the house"). Each way of cooking has its tool, read from the inventory by id. Costs and the two meals a dish makes are stand-ins.
  const KITCHEN = {tools:{pot:{item:'cookingPot',name:'Pot on the hearth',verb:'boil'},pan:{item:'fryingPan',name:'Frying pan',verb:'fry'},gridiron:{item:'gridiron',name:'Gridiron',verb:'grill'},board:{item:'cuttingBoard',name:'Cutting board',verb:'make'}},
    board:'cuttingBoard',knife:'knife',cutCost:2,cookCost:8,serves:2,markup:1};
  // The cookbook. `title` is the recipe's name in the source; `needs` is the game's version of it, one of each. What the source names and the game leaves out is listed in docs/historical-reference.md section 14.
  const COOKBOOK = {
    beansBacon:{name:'Beans with bacon',title:'Gronden benes',tool:'pot',needs:['beans','bacon'],color:'#b59a6a'},
    cabbagePottage:{name:'Cabbage pottage',title:'Caboches in potage',tool:'pot',needs:['cutCabbage','cutOnion','cutLeek','salt'],color:'#6fae7b'},
    turnipPottage:{name:'Turnip pottage',title:'Rapes in potage',tool:'pot',needs:['cutTurnip','cutOnion','salt'],color:'#d8c7e0'},
    peaPottage:{name:'Pea pottage',title:'Perrey of pesoun',tool:'pot',needs:['peas','cutOnion','oil','salt'],color:'#9db56a'},
    fennelSops:{name:'Fennel sops',title:'Fenkel in soppes',tool:'pot',needs:['fennel','cutOnion','oil','salt','bread'],color:'#c9c45f'},
    poachedEggs:{name:'Poached eggs in milk sauce',title:'Pochee',tool:'pot',needs:['eggs','milk','ginger','salt'],color:'#eadfc6'},
    eggsCheese:{name:'Eggs with butter and cheese',title:'Brewet of ayrenn',tool:'pot',needs:['eggs','butter','cheese'],color:'#ecd67a'},
    macrows:{name:'Noodles with cheese',title:'Macrows',tool:'pot',needs:['flour','cheese','butter'],color:'#e8d9b4'},
    chickenGravy:{name:'Chicken in almond gravy',title:'Chykens in gravey',tool:'pot',needs:['cutChicken','almonds','sugar','ginger'],color:'#dcb590'},
    porkSage:{name:'Pork in sage sauce',title:'Pygges in sawse sawge',tool:'pot',needs:['pork','sage','parsley','bread','eggs','vinegar','salt'],color:'#a3b59a'},
    gooseHodgepodge:{name:'Goose hodgepodge',title:'Gees in hoggepot',tool:'pot',needs:['cutGoose','wine','cutOnion','bread'],color:'#e0cfb0'},
    eelBroth:{name:'Eels in broth',title:'Eles in brewet',tool:'pot',needs:['eel','bread','wine','cutOnion','cinnamon','salt'],color:'#5f7a70'},
    applePottage:{name:'Apple pottage',title:'Appulmoy',tool:'pot',needs:['apple','almonds','honey'],color:'#c96a5a'},
    honeyToast:{name:'Toast in honeyed wine',title:'Tostee',tool:'pot',needs:['wine','honey','ginger','pepper','salt','bread'],color:'#d99a2b'},
    salad:{name:'Salad',title:'Salat',tool:'board',needs:['parsley','sage','garlic','cutOnion','cutLeek','mint','fennel','rue','oil','vinegar','salt'],color:'#5fa05a'},
    friedFish:{name:'Fried roach and tench',title:'Chysanne',tool:'pan',needs:['smallFish','mediumFish','oil','almonds','cutOnion','vinegar'],color:'#9db4c0'},
    grilledPike:{name:'Grilled pike',title:'Pykes in brasey',tool:'gridiron',needs:['largeFish','ginger','sugar','wine','salt'],color:'#6f8f86'}
  };
  // A dish is an item with the recipe's id, listed at its ingredients' price for one of its meals plus a coin.
  const dishValue=r=>Math.ceil(r.needs.reduce((sum,id)=>sum+ITEMS[id].value,0)/KITCHEN.serves)+KITCHEN.markup;
  for(const [id,r] of Object.entries(COOKBOOK))ITEMS[id]=item(r.name,'food',dishValue(r),'pot',r.color,['food','dish'],['cook'],{unit:'meal',does:'A cooked dish. It can be eaten as a meal at home.'});
  const DISHES = Object.keys(COOKBOOK);
  const dishCount=s=>DISHES.reduce((sum,id)=>sum+s.inventory[id],0);
  // What a recipe needs before any cutting: the whole things to buy, grow or catch.
  const uncut=id=>Object.keys(CUTS).find(k=>CUTS[k].item===id)||id;
  // What 0.12 added; a schema 18 save has none of these.
  const GOODS_19 = ['beans','vinegar','pork','goose','garlic','parsley','apple','wine','oil','eel',...Object.values(CUTS).map(c=>c.item),...DISHES];
  const cap=id=>id[0].toUpperCase()+id.slice(1), driedId=id=>'dried'+cap(id), groundId=id=>'ground'+cap(id);
  // Which roots can be ground is a stand-in. Herbs are still dried before they are ground (creator, 0.7).
  const GROUND_HERBS = ['valerian','comfrey'];
  // A dried herb is listed at one coin more than the fresh herb and a ground one at one more again (stand-in, as before 0.10.2).
  for(const id of HERBS){const f=ITEMS[id];ITEMS[driedId(id)]=item('Dried '+f.name.toLowerCase().replace('st john','St John'),'ingredient',f.value+1,f.shape,f.color,['herb','medicinal','dried','brewable',...(GROUND_HERBS.includes(id)?['grindable']:[])],['dry'],rack);}
  for(const id of GROUND_HERBS){const f=ITEMS[id];ITEMS[groundId(id)]=item('Ground '+f.name.toLowerCase(),'ingredient',f.value+2,'ground',f.color,['herb','medicinal','ground','brewable'],['grind'],mortar);}
  ITEMS.sleepPotion=item('Sleep potion','potion',16,'potion','#8f9ad9',['potion'],['brew'],kettle);
  ITEMS.healingPotion=item('Healing potion','potion',14,'potion','#d98f8f',['potion'],['brew'],kettle);
  // Creator (2027-01-02, docs/creator-notes/notes-after-0.10.3.md Entry 1): "remove any potion combo that uses unprocessed ingredients" and
  // "let's make potions require three ingredients total". So only dried and ground ingredients go in the kettle, and a brew takes three different ones.
  // She also asked for fewer combinations, so only the named recipes make a potion; any other three fail. That last reading is the assistant's (Q-32).
  const BREWABLE = [...HERBS.flatMap(id=>[driedId(id),...(GROUND_HERBS.includes(id)?[groundId(id)]:[])]),'driedBushLeaf'];
  const BREW_SIZE = 3;
  const pairKey=(...ids)=>[...ids].sort().join('+');
  // The four potions the creator accepted on 2027-01-02: the ward, the nightmare draught, the merry table potion and the antidote. None has an effect yet.
  ITEMS.wardPotion=item('Ward potion','potion',10,'potion','#d9c98f',['potion'],['brew'],kettle);
  ITEMS.nightmareDraught=item('Nightmare draught','potion',10,'potion','#9a8fd9',['potion'],['brew'],kettle);
  ITEMS.merryTablePotion=item('Merry table potion','potion',9,'potion','#d9a98f',['potion'],['brew'],kettle);
  ITEMS.antidote=item('Antidote','potion',9,'potion','#8fd9a9',['potion'],['brew'],kettle);
  const GOODS_17 = ['wardPotion','nightmareDraught','merryTablePotion','antidote'];
  // Valerian and mint in the calming tea are the creator's, and so are rue and wormwood in the antidote, the sleep, healing, ward, nightmare and merry table potions, and bearbane in the repelling potion.
  // Which herbs fill each recipe out to three, and which form each takes, is the assistant's proposal (docs/historical-reference.md section 13).
  const NAMED_RECIPES = {[pairKey('driedValerian','driedMint','driedChamomile')]:'calmingTea',[pairKey('driedPoppy','driedBetony','groundValerian')]:'sleepPotion',[pairKey('groundComfrey','driedYarrow','driedStJohnsWort')]:'healingPotion',
    [pairKey('driedSage','driedHyssop','driedFennel')]:'warmingDraught',[pairKey('driedComfrey','driedChamomile','driedYarrow')]:'growthTonic',[pairKey('driedWormwood','driedMugwort','driedYarrow')]:'bitterDraught',
    [pairKey('driedFennel','driedRue','driedVervain')]:'sightPotion',[pairKey('driedMint','driedHyssop','driedChamomile')]:'scentPotion',[pairKey('driedMint','driedSage','driedFennel')]:'tastePotion',
    [pairKey('driedSage','driedBetony','groundComfrey')]:'touchPotion',[pairKey('driedBetony','driedMugwort','driedHyssop')]:'hearingPotion',[pairKey('driedBushLeaf','driedMugwort','driedWormwood')]:'repellingPotion',
    [pairKey('driedStJohnsWort','driedFennel','driedMugwort')]:'wardPotion',[pairKey('driedBetony','driedChamomile','driedStJohnsWort')]:'nightmareDraught',[pairKey('driedVervain','driedMint','driedSage')]:'merryTablePotion',
    [pairKey('driedRue','driedWormwood','driedBetony')]:'antidote'};
  const PROPERTIES = {soothing:{name:'Soothing',potion:'calmingTea'},drowsing:{name:'Drowsing',potion:'sleepPotion'},mending:{name:'Mending',potion:'healingPotion'},quickening:{name:'Quickening',potion:'growthTonic'},warming:{name:'Warming',potion:'warmingDraught'},bitter:{name:'Bitter',potion:'bitterDraught'},
    sight:{name:'Sight',potion:'sightPotion'},scent:{name:'Scent',potion:'scentPotion'},taste:{name:'Taste',potion:'tastePotion'},touch:{name:'Touch',potion:'touchPotion'},hearing:{name:'Hearing',potion:'hearingPotion'},warding:{name:'Warding',potion:'repellingPotion'},
    hallowing:{name:'Hallowing',potion:'wardPotion'},dreamGuarding:{name:'Dream-guarding',potion:'nightmareDraught'},merry:{name:'Merry',potion:'merryTablePotion'},cleansing:{name:'Cleansing',potion:'antidote'}};
  // An unnamed potion was listed at what its two ingredients cost plus this much (stand-in). None can be made from 0.10.4.
  const UNNAMED_MARKUP = 2;
  const unnamedItem=(n,a,b)=>({...item('UP'+n,'potion',ITEMS[a].value+ITEMS[b].value+UNNAMED_MARKUP,'potion',`hsl(${(n*47)%360} 45% 62%)`,['potion','unnamed','retired'],['brew'],kettle)});
  // Before 0.10.2 the ingredients were invented ones. Their ids, and the eleven unnamed potions they made (UP1 to UP11), stay so that older saves load; none can be made now.
  const OLD_RAW = ['silverleafLeaf','wildHerb','emberrootRoot','rareMushroom'], OLD_BREWABLE = ['driedSilverleaf','driedWildHerb','driedEmberroot','groundEmberroot','driedMushroom','groundMushroom','driedBushLeaf'];
  const OLD_NAMED = ['driedSilverleaf+driedWildHerb','driedSilverleaf+groundEmberroot','driedWildHerb+groundEmberroot','driedEmberroot+driedWildHerb','driedSilverleaf+groundMushroom','driedMushroom+driedSilverleaf','driedMushroom+driedWildHerb','groundEmberroot+groundMushroom','driedWildHerb+groundMushroom','driedBushLeaf+driedEmberroot'];
  const OLD_UNNAMED = [];
  for(let i=0;i<OLD_BREWABLE.length;i++)for(let j=i+1;j<OLD_BREWABLE.length;j++){if(OLD_NAMED.includes(pairKey(OLD_BREWABLE[i],OLD_BREWABLE[j])))continue;
    const n=OLD_UNNAMED.length+1;ITEMS['up'+n]=unnamedItem(n,OLD_BREWABLE[i],OLD_BREWABLE[j]);OLD_UNNAMED.push('up'+n);}
  // In 0.10.2 and 0.10.3 every pair of 36 ingredients brewed, fresh herbs included: 12 named pairs and 618 unnamed potions (UP12 to UP629).
  // Their ids stay, numbered exactly as they were, so that a save holding some loads and can sell them; none can be made now.
  const PAIR_BREWABLE = [...HERBS.flatMap(id=>[id,driedId(id),...(GROUND_HERBS.includes(id)?[groundId(id)]:[])]),'bushLeaf','driedBushLeaf'];
  const PAIR_NAMED = [['driedValerian','mint'],['poppy','betony'],['groundComfrey','yarrow'],['sage','driedHyssop'],['comfrey','chamomile'],['driedWormwood','rue'],['driedFennel','driedRue'],['driedMint','driedHyssop'],['mint','sage'],['driedSage','driedBetony'],['betony','mugwort'],['driedBushLeaf','driedMugwort']].map(p=>pairKey(...p));
  const PAIR_UNNAMED = [];
  for(let i=0;i<PAIR_BREWABLE.length;i++)for(let j=i+1;j<PAIR_BREWABLE.length;j++){if(PAIR_NAMED.includes(pairKey(PAIR_BREWABLE[i],PAIR_BREWABLE[j])))continue;
    const n=OLD_UNNAMED.length+PAIR_UNNAMED.length+1;ITEMS['up'+n]=unnamedItem(n,PAIR_BREWABLE[i],PAIR_BREWABLE[j]);PAIR_UNNAMED.push('up'+n);}
  // Ingredients an older save may name in its book: the invented ones, and the fresh herbs that brewed in 0.10.2 and 0.10.3.
  const OLD_INGREDIENTS = [...OLD_RAW,...OLD_BREWABLE,...PAIR_BREWABLE];
  // Each recipe is three ingredients that share one property, and each property belongs to one recipe, so each potion has one recipe.
  const RECIPES = {}, UNNAMED = [], INGREDIENTS = Object.fromEntries(BREWABLE.map(id=>[id,[]]));
  for(const [key,potion] of Object.entries(NAMED_RECIPES)){const property=Object.keys(PROPERTIES).find(id=>PROPERTIES[id].potion===potion);RECIPES[key]=property;for(const id of key.split('+'))INGREDIENTS[id].push(property);}
  // The items added in 0.10.2; a schema 14 save has none of them.
  const GOODS_15 = [...HERBS.map(driedId),...GROUND_HERBS.map(groundId),'sleepPotion','healingPotion',...PAIR_UNNAMED];
  const PROCESSES = {
    dry:{name:'Dry',equipment:'dryingRack',cost:2,overnight:true,capacity:6,outputs:{...Object.fromEntries(HERBS.map(id=>[id,driedId(id)])),bushLeaf:'driedBushLeaf'}},
    // Creator rule (0.7): herbs must be dried before they are ground, so the mortar only takes dried ingredients.
    grind:{name:'Grind',equipment:'mortar',cost:5,outputs:Object.fromEntries(GROUND_HERBS.map(id=>[driedId(id),groundId(id)]))}
  };
  const BREW = {equipment:'kettle',cost:10};
  const POTIONS = {
    calmingTea:{description:'A mild tea for restless nights. Customers ask for it.'},
    // Creator (2026-12-31): a sleep potion and a healing potion. What the sleep potion does, and how much Health the healing potion gives back, are stand-ins.
    sleepPotion:{description:'A draught that brings sleep. It has no use yet.'},
    healingPotion:{description:'Restores some Health.',use:'health',health:25},
    growthTonic:{description:'Poured on the beds, it gives tended plants an extra day of growth overnight.',use:'garden'},
    warmingDraught:{description:'Restores some energy once a day.',use:'energy',energy:25},
    bitterDraught:{description:'Unpleasant, with no known use.'},
    // The five senses (creator, 0.6). Effects for sight, scent, taste and touch are the creator's; the numbers and the hearing potion are stand-ins.
    sightPotion:{description:'Sharpens your eyes for the day. Foraging finds one more handful.',use:'sense',sense:'sight',forage:1},
    scentPotion:{description:'Drunk before brewing, it reveals one property of an ingredient you are holding.',use:'hint'},
    tastePotion:{description:'Adds 5 to a dinner party’s success when you cook the food yourself. Cooking is not in the game yet.'},
    touchPotion:{description:'Steadies your hands for the day. Panning sometimes yields extra Dust.',use:'sense',sense:'touch',chance:0.5},
    hearingPotion:{description:'Drunk in the woods at night, the mountains or the wilderness, it tells you how many animals are near, in which direction, and whether they are large or small.',use:'scout'},
    repellingPotion:{description:'Keeps hostile animals away from you until you sleep.',use:'sense',sense:'repel'},
    // Creator (2027-01-02). What each does waits for the quests and systems she named; the descriptions are stand-ins.
    wardPotion:{description:'A ward of Midsummer herbs against ill things. It has no use yet.'},
    nightmareDraught:{description:'A draught against bad dreams. It has no use yet.'},
    merryTablePotion:{description:'Said to make guests merry at table. It has no use yet.'},
    antidote:{description:'Rue and wormwood against poison. It has no use yet.'}
  };
  // Unnamed potions are held, given and counted like any other potion (creator: "use them the same as the named ones"). They have no effect and no buyer until they are named.
  for(const id of PAIR_UNNAMED)POTIONS[id]={description:'An unnamed potion from when any two ingredients brewed. It can no longer be made.'};
  for(const id of OLD_UNNAMED)POTIONS[id]={description:'An unnamed potion from before the garden changed. It can no longer be made.'};
  const INHERITED_RECIPES = [pairKey('driedValerian','driedMint','driedChamomile'),pairKey('driedComfrey','driedChamomile','driedYarrow')];
  // What grows wild along the woodland path (0.10.2, stand-in). Foraging finds one of these that is in season; nothing is found in winter.
  const FORAGE = {wild:['mint','valerian','comfrey','betony','yarrow','mugwort','vervain','stJohnsWort']};
  for(const id of FORAGE.wild)ITEMS[id].source.push('forage');
  const wildNow=day=>FORAGE.wild.filter(id=>PLANTS[id].seasons.includes(SEASONS[Math.floor((day%120)/30)]));
  // Making a living 0.4. Customers, prices, order rules, shop stock and the currency are provisional test content.
  // The farm family is the creator's. Bram the tavern keeper is a placeholder townsperson; the trader is anonymous.
  const CUSTOMERS = {farmFamily:{name:'Asher and Fran',people:['asher','fran']},innkeepers:{name:'Hale and Odette',people:['hale','odette']},tavernKeeper:{name:'Bram',people:['bram']},trader:{name:'A traveling trader'},tobias:{name:'Tobias',people:['tobias']}};
  // Creator rule (0.8): the love potion comes in like a normal order. No such potion exists, so it cannot be fulfilled; it stays until the meal with Tobias.
  const LOVE_ORDER = {customer:'tobias',item:'lovePotion',quantity:1};
  const isLove=o=>o.item===LOVE_ORDER.item;
  const LEGACY_CUSTOMERS = {neighbor:'farmFamily',farmer:'farmFamily'};
  // Creator rule (0.7): the tea for Mitzie is requested once, as the first request. Later calming tea requests carry no note.
  const FIRST_ORDER = {customer:'farmFamily',item:'calmingTea',quantity:1,note:'For Mitzie’s nightmares. She is convinced she has seen a monster.'};
  const orderNote=o=>o.id===0&&o.customer===FIRST_ORDER.customer&&o.item===FIRST_ORDER.item?FIRST_ORDER.note:'';
  const PRICES = {calmingTea:11,warmingDraught:8,growthTonic:10,lovePotion:0};
  const ORDERS = {capacity:3,history:10,maxQuantity:9};
  // A new request arrives overnight while the box has room. Requests follow this fixed rotation so the rules stay deterministic.
  const ORDER_ROTATION = [
    {customer:'tavernKeeper',item:'warmingDraught',quantity:1},{customer:'farmFamily',item:'growthTonic',quantity:1},{customer:'innkeepers',item:'calmingTea',quantity:2},
    {customer:'trader',item:'warmingDraught',quantity:2},{customer:'tavernKeeper',item:'calmingTea',quantity:1},{customer:'farmFamily',item:'calmingTea',quantity:1}
  ];
  const SHOP = {dust:{name:'Dust',price:6},pantryMeal:{name:'Pantry meal',price:4,pantry:true}};
  const coins=n=>`${n} coin${n===1?'':'s'}`;
  // Shop stock (0.10, T-62 and T-63). Each place sells its own goods at the item's listed price, and only in the seasons given.
  // Who sells what and the seasons are stand-ins (creator defaults of 2026-12-30). Petra's older goods stay in SHOP.
  const ALL_YEAR = null;
  // Creator (2026-12-30): each place sells what makes sense for the building it is; the farm sells vegetables in season too; Dell sells what cannot be got in town.
  const STOCK = {
    supplies:[{item:'salt',seller:'petra',seasons:ALL_YEAR},{item:'flour',seller:'petra',seasons:ALL_YEAR},{item:'peas',seller:'petra',seasons:ALL_YEAR},{item:'beans',seller:'petra',seasons:ALL_YEAR},{item:'vinegar',seller:'petra',seasons:ALL_YEAR},
      {item:'cookingPot',seller:'petra',seasons:ALL_YEAR},{item:'bakestone',seller:'petra',seasons:ALL_YEAR},{item:'quern',seller:'petra',seasons:ALL_YEAR},{item:'tallowCandles',seller:'petra',seasons:ALL_YEAR},
      {item:'sageSeed',seller:'petra',seasons:ALL_YEAR},{item:'rueSeed',seller:'petra',seasons:ALL_YEAR},{item:'wormwoodSeed',seller:'petra',seasons:ALL_YEAR},{item:'hyssopSeed',seller:'petra',seasons:ALL_YEAR},
      {item:'fennelSeed',seller:'petra',seasons:ALL_YEAR},{item:'mintSeed',seller:'petra',seasons:ALL_YEAR},{item:'betonySeed',seller:'petra',seasons:ALL_YEAR},{item:'chamomileSeed',seller:'petra',seasons:ALL_YEAR},
      {item:'mugwortSeed',seller:'petra',seasons:ALL_YEAR},{item:'yarrowSeed',seller:'petra',seasons:ALL_YEAR},{item:'comfreySeed',seller:'petra',seasons:ALL_YEAR},{item:'poppySeed',seller:'petra',seasons:ALL_YEAR},
      {item:'henbaneSeed',seller:'petra',seasons:ALL_YEAR},{item:'valerianSeed',seller:'petra',seasons:ALL_YEAR},{item:'vervainSeed',seller:'petra',seasons:ALL_YEAR},{item:'stJohnsWortSeed',seller:'petra',seasons:ALL_YEAR},
      ...Object.keys(FLOWERS).map(id=>({item:id+'Seed',seller:'petra',seasons:ALL_YEAR}))],
    farm:[{item:'eggs',seller:'fran',seasons:ALL_YEAR},{item:'milk',seller:'fran',seasons:['Spring','Summer','Autumn']},{item:'butter',seller:'fran',seasons:['Spring','Summer','Autumn']},{item:'cheese',seller:'fran',seasons:ALL_YEAR},
      {item:'honey',seller:'asher',seasons:['Summer','Autumn']},{item:'bacon',seller:'asher',seasons:['Autumn','Winter']},{item:'chicken',seller:'asher',seasons:ALL_YEAR},{item:'pork',seller:'asher',seasons:['Autumn','Winter']},{item:'goose',seller:'asher',seasons:['Autumn','Winter']},
      {item:'onion',seller:'fran',seasons:['Summer','Autumn','Winter']},{item:'leek',seller:'fran',seasons:['Autumn','Winter','Spring']},{item:'cabbage',seller:'fran',seasons:['Summer','Autumn','Winter']},{item:'turnip',seller:'fran',seasons:['Autumn','Winter']},{item:'garlic',seller:'fran',seasons:['Summer','Autumn','Winter']},{item:'parsley',seller:'fran',seasons:['Spring','Summer','Autumn']},{item:'apple',seller:'fran',seasons:['Autumn','Winter']}],
    town:[{item:'onion',seller:'ansel',seasons:['Summer','Autumn','Winter']},{item:'leek',seller:'ansel',seasons:['Autumn','Winter','Spring']},{item:'cabbage',seller:'ansel',seasons:['Summer','Autumn','Winter']},{item:'turnip',seller:'ansel',seasons:['Autumn','Winter']},{item:'garlic',seller:'ansel',seasons:['Summer','Autumn','Winter']},{item:'parsley',seller:'ansel',seasons:['Spring','Summer','Autumn']},{item:'apple',seller:'ansel',seasons:['Autumn','Winter']},{item:'pasty',seller:'ansel',seasons:ALL_YEAR},
      {item:'pepper',seller:'dell',seasons:ALL_YEAR},{item:'ginger',seller:'dell',seasons:ALL_YEAR},{item:'cinnamon',seller:'dell',seasons:ALL_YEAR},{item:'saffron',seller:'dell',seasons:ALL_YEAR},{item:'sugar',seller:'dell',seasons:ALL_YEAR},
      {item:'almonds',seller:'dell',seasons:ALL_YEAR},{item:'raisins',seller:'dell',seasons:ALL_YEAR},{item:'oil',seller:'dell',seasons:ALL_YEAR},{item:'mandrake',seller:'dell',seasons:ALL_YEAR},{item:'frankincense',seller:'dell',seasons:ALL_YEAR},{item:'myrrh',seller:'dell',seasons:ALL_YEAR},
      // There is no smith in town yet, so metal goods come with Dell.
      {item:'knife',seller:'dell',seasons:ALL_YEAR},{item:'skinningKnife',seller:'dell',seasons:ALL_YEAR},{item:'fryingPan',seller:'dell',seasons:ALL_YEAR},{item:'spit',seller:'dell',seasons:ALL_YEAR},
      {item:'gridiron',seller:'dell',seasons:ALL_YEAR},{item:'brassPot',seller:'dell',seasons:ALL_YEAR},{item:'hooks',seller:'dell',seasons:ALL_YEAR},{item:'snare',seller:'dell',seasons:ALL_YEAR},
      {item:'axe',seller:'dell',seasons:ALL_YEAR},{item:'spade',seller:'dell',seasons:ALL_YEAR},{item:'pick',seller:'dell',seasons:ALL_YEAR},{item:'hammerChisel',seller:'dell',seasons:ALL_YEAR}],
    tavern:[{item:'ale',seller:'bram',seasons:ALL_YEAR},{item:'wine',seller:'bram',seasons:ALL_YEAR}],
    eatery:[{item:'bread',seller:'nell',seasons:ALL_YEAR}],
    workshop:[{item:'cuttingBoard',seller:'corin',seasons:ALL_YEAR},{item:'pail',seller:'corin',seasons:ALL_YEAR},{item:'churn',seller:'corin',seasons:ALL_YEAR},{item:'cheesePress',seller:'corin',seasons:ALL_YEAR},
      {item:'barrel',seller:'corin',seasons:ALL_YEAR},{item:'fishingRod',seller:'corin',seasons:ALL_YEAR},{item:'handcart',seller:'corin',seasons:ALL_YEAR}]
  };
  const stockOf=(id,here)=>{let first=null;for(const [place,goods] of Object.entries(STOCK)){const g=goods.find(g=>g.item===id);if(g&&place===here)return {...g,place};if(g&&!first)first={...g,place};}return first;};
  const stockAt=location=>hasOwn(STOCK,location)?STOCK[location]:[];
  const inStock=(g,day)=>!g.seasons||g.seasons.includes(calendar(day).season);
  const unitName=id=>ITEMS[id].unit?`${ITEMS[id].name.toLowerCase()} (${ITEMS[id].unit})`:ITEMS[id].name.toLowerCase();
  // The animals on Asher and Fran's farm and what each gives (0.10, T-63). The farm's lines already had hens; the rest are stand-ins.
  const LIVESTOCK = {hens:{name:'Hens',gives:['eggs','chicken']},cow:{name:'Milk cow',gives:['milk','butter','cheese']},pigs:{name:'Pigs',gives:['bacon','pork']},geese:{name:'Geese',gives:['goose']},bees:{name:'Bees',gives:['honey']}};
  // Selling to Dell (creator, after 0.9): clicking Dell sells what the player carries, and he mails a receipt with the coins the next day.
  // What he pays is a stand-in: half the listed price of the day's lot of each item, rounded up. Customers' orders still pay the full price.
  const SELL = {buyer:'dell',share:0.5};
  const dellPays=(id,quantity)=>Math.ceil(ITEMS[id].value*quantity*SELL.share);
  const dellHere=s=>peopleAt(placeOf(s.location)).includes(SELL.buyer);
  const initialSales=()=>({sales:[],receipt:null});
  const validLines=lines=>Array.isArray(lines)&&new Set(lines.map(l=>l&&l.item)).size===lines.length&&lines.every(l=>l&&typeof l==='object'&&Object.keys(l).length===3&&typeof l.item==='string'&&hasOwn(ITEMS,l.item)&&ITEMS[l.item].value>0&&Number.isSafeInteger(l.quantity)&&l.quantity>=1&&l.coins===dellPays(l.item,l.quantity)&&Number.isSafeInteger(l.coins));
  const linesTotal=lines=>lines.reduce((sum,l)=>sum+l.coins,0);
  const validSales=s=>validLines(s.sales)&&Number.isSafeInteger(linesTotal(s.sales))&&(s.receipt===null||!!s.receipt&&typeof s.receipt==='object'&&Object.keys(s.receipt).length===3&&Number.isSafeInteger(s.receipt.day)&&s.receipt.day>=1&&s.receipt.day<=s.absoluteDay&&validLines(s.receipt.lines)&&s.receipt.lines.length>0&&s.receipt.total===linesTotal(s.receipt.lines));
  const customerName=o=>{const c=CUSTOMERS[o.customer];return c.people?c.name:c.name[0].toLowerCase()+c.name.slice(1);};
  const pendingOrders=s=>s.orders.filter(o=>o.status!=='fulfilled');
  // The love potion order does not take one of the box's three places.
  const boxCount=s=>pendingOrders(s).filter(o=>!isLove(o)).length;
  function addLoveOrder(n){n.orders.push({id:n.orderCount,...LOVE_ORDER,reward:0,day:n.absoluteDay,status:'open'});n.orderCount++;}
  function addOrder(n){const t=n.orderCount===0?FIRST_ORDER:ORDER_ROTATION[(n.orderCount-1)%ORDER_ROTATION.length];n.orders.push({id:n.orderCount,customer:t.customer,item:t.item,quantity:t.quantity,reward:PRICES[t.item]*t.quantity,day:n.absoluteDay,status:'open'});n.orderCount++;}
  const initialTrade = day => {const n={money:0,orders:[],orderCount:0,absoluteDay:day};addOrder(n);delete n.absoluteDay;return n;};
  // World and community 0.5. The four weather kinds, their effects, the 28-day moon and the farm family come from the creator.
  // Every number here (odds, chances, yields, friendship gains) and every line of dialogue is provisional.
  const WEATHERS = {clear:{name:'Clear'},rain:{name:'Rain'},mist:{name:'Mist'},storm:{name:'Storm'}};
  const WEATHER = {odds:[['clear',55],['rain',20],['mist',15],['storm',10]],dustGain:1,rainForage:2,stormDamage:0.25};
  const MOON = {cycle:28,fullDay:14,phases:[[0,'New moon'],[6,'Waxing crescent'],[7,'First quarter'],[13,'Waxing gibbous'],[14,'Full moon'],[20,'Waning gibbous'],[21,'Last quarter'],[27,'Waning crescent']]};
  // Townspeople (0.6). Asher, Fran and Mitzie are the creator's. Everyone else is a placeholder: names, roles, homes and lines are generic.
  // Every person has a home on the map; some also have a workplace. `lines` are everyday remarks that rotate by day.
  // 0.8: the roster was rolled on tabletop NPC tables and accepted by the creator as placeholders. `single` marks the single women and men.
  // `work` is where a person can be found besides home; for Sable that is the cemetery.
  const PEOPLE = {
    asher:{name:'Asher',role:'Farmer',home:'farm',work:'farm',lines:['Asher tells you about the farm. He and Fran sell what they can spare to businesses around town.','Asher is mending a fence. He says the hens have been laying well.','Asher is carrying two pails across the yard. He says the cow gives her best on spring grass, and the bees are busy in their skeps.']},
    fran:{name:'Fran',role:'Farmer',home:'farm',work:'farm',lines:['Fran is sorting vegetables for the market. She saves the best ones for Mitzie.','Fran says the kitchen garden is her favorite part of the farm.','Fran is turning a cheese in the dairy. She says the pigs will be bacon by the first frost.']},
    mitzie:{name:'Mitzie',role:'Asher and Fran’s daughter',home:'farm',lines:['Mitzie shows you a drawing of the farm cat.','Mitzie is counting eggs out loud and loses her place when she sees you.']},
    hale:{name:'Hale',role:'Innkeeper',home:'house1',work:'inn',lines:['Hale makes three jokes about the last guest, then goes red in the face remembering the bill.','Hale is singing while he polishes the inn’s sign. He says the right sort of guest will notice.']},
    odette:{name:'Odette',role:'Innkeeper',home:'house1',work:'inn',lines:['Odette, chewing a sprig of mint, recites who stayed at the inn this month and who still owes.','Odette says the inn would run itself if Hale let her run it.']},
    bram:{name:'Bram',role:'Tavern keeper',home:'house2',work:'tavern',single:true,lines:['Bram turns the puzzle box on the bar and says, very clearly, that he is close.','Bram tells you his tavern is the best for three settlements. He does not ask for your view.']},
    petra:{name:'Petra',role:'Supplies seller',home:'house3',work:'supplies',single:true,lines:['Petra knocks a jar off the counter and catches it without looking. She says that is how it always goes.','Petra says she has never ordered the wrong stock in her life.']},
    corin:{name:'Corin',role:'Carpenter',home:'house4',work:'workshop',single:true,lines:['Corin says the inn’s roof will come down one winter. He mentions he was up there this morning without a rope.','Corin tells you plainly which of your fence posts are rotten.']},
    garrick:{name:'Garrick',role:'Miller',home:'houseA',work:'mill',lines:['Garrick squints at the mill wheel for a while before he answers. He says the stream is running well.','Garrick says a few words to Lise in a road slang you cannot follow, then nods to you.']},
    lise:{name:'Lise',role:'Miller',home:'houseA',work:'mill',lines:['Lise, in a coat brighter than anything else in town, says cheerfully that the millpond will flood this year.','Lise is weighing out measures of Dust. She keeps well back from the deep end of the pond.']},
    // After 0.9 (creator): the eatery became something not built yet. The bakehouse, and Nell as its baker, are stand-ins. The place keeps the id `eatery` so saves still load.
    nell:{name:'Nell',role:'Baker',home:'houseB',work:'eatery',single:true,lines:['Nell says, almost too quietly to hear, that she is trying a new loaf.','Nell closes her handwritten recipe book when you come near.']},
    ansel:{name:'Ansel',role:'Market stallholder',home:'houseC',work:'market',single:true,lines:['Ansel bites a fingernail and says a stall is no way to do business. A man needs a shop.','Ansel grumbles about the market, then hands you a pastry he made. It is very good.']},
    tobias:{name:'Tobias',role:'Mill hand',home:'houseD',work:'mill',single:true,lines:['Tobias argues with you about the weather, tugging his beard, and seems to enjoy it.','Tobias skips a stone clean across the millpond. He says he is saving for a mill of his own.']},
    wren:{name:'Wren',role:'Tavern server',home:'houseB',work:'tavern',single:true,lines:['Wren is humming a tune you do not know. She has a kitten in her apron pocket.','Wren drops a tray, laughs, and tells you an old story about the light that she should not know.']},
    jory:{name:'Jory',role:'Night barman',home:'house2',work:'tavern',single:true,lines:['Jory is drawing at the end of the bar. He turns the page over when you look.','Jory says the tavern is best after midnight, when nobody talks.']},
    maren:{name:'Maren',role:'Night clerk at the inn',home:'house3',work:'inn',single:true,lines:['Maren tells you, at length and with a stutter she talks straight over, what a painted sign ought to cost.','Maren is touching up the inn’s sign. She stands very straight to do it.']},
    edda:{name:'Edda',role:'Tavern cook',home:'houseC',work:'tavern',lines:['Edda is shouting at the tavern staff. She stops to tell you they are the best in town.','Edda bites a nail and thinks for a long time before she says the stew needs salt.']},
    sable:{name:'Sable',role:'Garrick and Lise’s daughter',home:'houseA',work:'cemetery',lines:['Sable is sitting on a wall with a crow on her knee. She asks what the worst potion is.','Sable is eating sweets from a paper bag and does not offer you one.']},
    tam:{name:'Tam',role:'Tobias’s grandfather',home:'houseD',lines:['Tam tells you about the pike that took his best rod. He calls it a perch twice.','Tam says, rudely, that nobody else on this river knows how to fish.']},
    dell:{name:'Dell',role:'Trader',home:'house4',work:'market',single:true,lines:['Dell says, in a very deep voice, that his next trip east will make him and Corin rich.','Dell eyes your basket and asks who else you have been selling to.']}
  };
  // Mitzie's nightmares (creator questline, 0.6). Stages: 0 tea requested, 1 tea delivered, 2 noises heard on a moonless night, 3 Mitzie's hint heard.
  // The stages and what each person conveys are the creator's. The wording, the creature's description and the final step are stand-ins.
  const QUEST_LINES = {
    'mitzie:0:asher':'Asher looks tired. He says Mitzie has not been sleeping well, and he is worried about her.',
    'mitzie:0:fran':'Fran says Mitzie wakes most nights now. She hopes the calming tea will help, because she is worried.',
    'mitzie:0:mitzie':'Mitzie tells you, very seriously, that there is a monster outside her window.',
    'mitzie:1:asher':'Asher thanks you for the tea. Mitzie slept all night for the first time in weeks.',
    'mitzie:1:fran':'Fran thanks you warmly. Mitzie slept the whole night through.',
    'mitzie:1:mitzie':'Mitzie says she slept great. She does not think the monster is gone, though. She still hears it snuffling outside after dark.',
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
    'love:1:tobias':'Tobias goes red when you mention his order. He would rather not talk about it here. An invitation to a meal might get him talking.',
    // 0.8: said at the table. Maren as the woman he likes is a dice roll the creator accepted as a placeholder.
    'love:2:tobias':'You tell Tobias, as kindly as you can, that there is no such thing as a love potion. Nothing from a kettle will make Maren care for him. He would do better to find out what she likes and ask her out himself. Tobias tugs his beard for a long moment, then nods.'
  };
  // Retired in 0.8: the love potion is an order now, not a letter. Kept empty so the export stays.
  const QUEST_NOTES = {love:[]};
  const GREENHOUSE = {price:1000,builder:'corin'};
  // Where clicking a map place takes you (0.6). The game still has four locations; every building in town leads to Town for now.
  // From 0.6.1 each of these buildings is its own location, and only what is in it can be done there (creator rule).
  const VISITABLE={inn:'the inn',tavern:'the tavern',supplies:'the supplies seller’s shop',eatery:'the bakehouse',workshop:'the carpenter’s workshop',storefront:'the empty storefront',parents:'your parents’ home',
    house1:'Hale and Odette’s house',house2:'Bram and Jory’s house',house3:'Petra and Maren’s house',house4:'Corin and Dell’s house',houseA:'Garrick and Lise’s house',houseB:'Nell and Wren’s house',houseC:'Ansel and Edda’s house',houseD:'Tobias and Tam’s house',
    farm:'Asher and Fran’s farm',mill:'the Dust mill',cemetery:'the cemetery'};
  // Scenes and exits (0.9, creator D-116): cottage to garden; garden to the neighbours, the cottage and the road; road to the woods and the wilderness; woods to the mountains.
  // Every building in town opens off the market square for now; that part is a stand-in. Walking stays free and safe.
  const TOWN_DOORS=Object.keys(VISITABLE).filter(id=>id!=='farm'&&id!=='mill');
  // After 0.9 (creator): the connections follow the map. The Dust mill is between the town and the mountains, and the south road leaves the market square for the wilderness.
  const EXITS={home:['garden'],garden:['home','farm','lane'],farm:['garden'],lane:['garden','woods','town','mill'],woods:['lane','mountains'],mill:['lane','mountains'],mountains:['woods','mill'],wilderness:['town'],river:['town'],town:['lane','wilderness','river',...TOWN_DOORS]};
  const exitsFrom=location=>hasOwn(EXITS,location)?EXITS[location]:TOWN_DOORS.includes(location)?['town']:[];
  // The map still travels, to places already visited (accepted default Q-03). A new game knows the cottage, the garden and the parents' home.
  const initialScenes=()=>({visited:['home','garden','parents'],health:MAX_HEALTH,mess:0});
  const allVisited=s=>[...Object.keys(LOCATIONS),...Object.keys(VISITABLE)].filter(id=>id!=='wilderness'||s.quests.mitzie>=3||s.location==='wilderness');
  const validScenes=s=>uniqueList(s.visited,isLocation)&&Number.isInteger(s.health)&&s.health>=0&&s.health<=MAX_HEALTH;
  const validMess=s=>Number.isInteger(s.mess)&&s.mess>=0&&s.mess<=MESS.max;
  // Cottage rooms (0.9, creator D-115: "clear view of the items in the room you're in"). Which room holds what is a stand-in.
  const ROOMS={main:{name:'Main room',holds:['hearth','kettle','table','chairs','rockingChair','broom','orderBox']},kitchen:{name:'Kitchen',holds:['cookHearth','cookPot','fryPan','gridiron','cutBoard','cookbook']},work:{name:'Workroom',holds:['dryingRack','mortar','recipeBook']},sleep:{name:'Sleeping corner',holds:['bed','washstand']}};
  const FURNISHINGS={hearth:{name:'Hearth'},kettle:{name:'Kettle',equipment:'kettle'},table:{name:'Table'},chairs:{name:'Chairs'},rockingChair:{name:'Rocking chair'},broom:{name:'Broom'},orderBox:{name:'Order box'},
    dryingRack:{name:'Drying rack',equipment:'dryingRack'},mortar:{name:'Mortar and pestle',equipment:'mortar'},recipeBook:{name:'Family recipe book'},bed:{name:'Bed'},washstand:{name:'Washstand'},
    // The kitchen (0.12). A tool is in the room when the player holds one.
    cookHearth:{name:'Kitchen hearth'},cookPot:{name:'Cooking pot',tool:'cookingPot'},fryPan:{name:'Frying pan',tool:'fryingPan'},gridiron:{name:'Gridiron',tool:'gridiron'},cutBoard:{name:'Cutting board',tool:'cuttingBoard'},cookbook:{name:'Cookbook'}};
  const roomOf=id=>Object.keys(ROOMS).find(room=>ROOMS[room].holds.includes(id))||null;
  // What the save says is in a room: owned equipment only, the table the player has, and a count for chairs and drying herbs.
  function roomItems(s,room){
    if(!hasOwn(ROOMS,room))return [];
    return ROOMS[room].holds.filter(id=>(!FURNISHINGS[id].equipment||s.equipment.includes(FURNISHINGS[id].equipment))&&(!FURNISHINGS[id].tool||s.inventory[FURNISHINGS[id].tool]>0)).map(id=>({id,name:id==='table'?(s.table==='big'?'Big table':'Small table'):FURNISHINGS[id].name,
      count:id==='chairs'?s.chairs:id==='dryingRack'?rackCount(s):1}));
  }
  // The cottage gets messy (creator, after 0.9): debris from herb processing, dust and dirt from rain. Tidying clears it. A messier home means
  // less energy on waking and a lower opinion from guests. Every number here is a stand-in.
  const MESS={max:10,process:1,brew:1,rain:2,wakeEnergy:3,guest:2};
  const messWord=s=>s.mess===0?'Tidy':s.mess<=3?'A little untidy':s.mess<=6?'Untidy':'Messy';
  const guestPenalty=s=>Math.ceil(s.mess/MESS.guest);
  // Animals in view that can be petted (creator, after 0.9). The cat's line is the creator's; the others are stand-ins.
  const PETS={cat:{name:'the farm cat',place:'farm',line:'The cat gently nuzzles your hand, purring happily.'},hens:{name:'the hens',place:'farm',line:'The hens crowd round your feet. One lets you stroke her back.'},crows:{name:'the crows',place:'cemetery',line:'A crow hops along the wall toward you and lets you scratch its neck.'},
    cow:{name:'the cow',place:'farm',line:'The cow leans into your hand while you scratch behind her ear.'},pigs:{name:'the pigs',place:'farm',line:'A pig trots over and grunts until you scratch its back.'}};
  const FISH={chance:0.6,salt:7000,rising:'Fish are rising in the pools today.',quiet:'No fish are showing in the pools today.'};
  const fishRising=s=>roll(s.seed,s.absoluteDay,FISH.salt)<FISH.chance;
  // Fishing (0.11, creator D-106): outlines of small, medium or large fish, at random; the right bait catches one. It reads the day's fishRising roll,
  // so a day when Observe the stream reports no fish shows none. The creator's part is the outlines, the three sizes and that the right bait catches.
  // Which bait suits which size, the tackle needed, the cost, the odds and that the day's outlines are the day's whole catch are stand-ins.
  const FISHING={cost:10,max:3,salt:7100,sizes:[['small',0.5],['medium',0.85],['large',1]],fish:{small:'smallFish',medium:'mediumFish',large:'largeFish'},also:{large:{item:'eel',chance:0.5}},bait:{worms:'small',bread:'medium',smallFish:'large'},rod:'fishingRod',hook:'hooks'};
  function fishPool(s){if(!fishRising(s))return [];const count=1+Math.floor(roll(s.seed,s.absoluteDay,FISHING.salt)*FISHING.max);return Array.from({length:count},(_,i)=>{const r=roll(s.seed,s.absoluteDay,FISHING.salt+1+i);return FISHING.sizes.find(([,upTo])=>r<upTo)[0];});}
  // From 0.12 a large fish is a pike or an eel; which one is fixed by the seed, the day and the spot (the even chance is a stand-in).
  const fishAt=(s,spot)=>{const size=fishPool(s)[spot],other=FISHING.also[size];return other&&roll(s.seed,s.absoluteDay,FISHING.salt+50+spot)<other.chance?other.item:FISHING.fish[size];};
  const fishLeft=s=>fishPool(s).map((size,spot)=>({spot,size})).filter(f=>!s.fished.includes(f.spot));
  const initialFishing=()=>({fished:[]});
  const validFishing=s=>Array.isArray(s.fished)&&new Set(s.fished).size===s.fished.length&&s.fished.every(i=>Number.isInteger(i)&&i>=0&&i<FISHING.max);
  // What is still undone today; the bed asks before skipping any of it (creator, after 0.9). Which things count is a stand-in.
  function tasksLeft(s){
    const out=[];
    for(let i=s.phase;i<3;i++)out.push(`${PHASES[i].meal} not eaten`);
    for(const p of s.parties)if(p.day===s.absoluteDay)out.push(`${PHASES[p.meal].meal} with ${nameList(p.guests)}`);
    if(s.mess>0&&!s.completed.includes('tidy'))out.push('The cottage is not tidied');
    if(!s.completed.includes('water')&&s.garden.plots.some(plot=>plot&&!plot.dead))out.push('The garden is not watered');
    const ready=readyPlots(s).length;if(ready)out.push(`${ready} plant${ready===1?' is':'s are'} ready to harvest`);
    return out;
  }
  function isLocation(id){return typeof id==='string'&&(hasOwn(LOCATIONS,id)||hasOwn(VISITABLE,id));}
  function locationInfo(id){return hasOwn(LOCATIONS,id)?LOCATIONS[id]:{name:PLACES[id].name,day:PLACES[id].detail,night:PLACES[id].detail};}
  const placeRoute=id=>id==='cottage'?'home':id==='gardenPlot'?'garden':id==='woods'||id==='stream'?'woods':id==='market'?'town':id==='river'||id==='bridge'?'river':id==='wilderness'?'wilderness':id==='mountains'?'mountains':id==='lane'?'lane':typeof id==='string'&&hasOwn(VISITABLE,id)?id:null;
  const placeOf=location=>location==='home'?'cottage':location==='garden'?'gardenPlot':location==='town'?'market':location;
  const peopleAt=id=>Object.keys(PEOPLE).filter(person=>PEOPLE[person].home===id||PEOPLE[person].work===id);
  const MITZIE_FACTS=4;
  // 0.7 wilderness numbers. The 10% find chance is the creator's, and so is the guarantee (2026-12-31): the bush is found by the fifth search at the latest.
  // The costs, yield and thanks are stand-ins.
  const WILD = {chance:0.1,guarantee:5,harvestCost:10,careCost:25,leaves:3,thanks:5};
  function talkLine(n,id){
    const p=PEOPLE[id],q=n.quests,everyday=p.lines[n.absoluteDay%p.lines.length];
    const say=key=>{const first=!n.heard.includes(key);if(first)n.heard.push(key);return first;};
    if(id==='tobias'&&q.love===1){say('love:1:tobias');q.love=2;return QUEST_LINES['love:1:tobias'];}
    if(id==='tobias'&&q.love===2&&n.absoluteDay%2===0)return QUEST_LINES['love:1:tobias'];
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
  // Dinner parties (creator, 0.8). The rules are the creator's; every number is a default she accepted "for now".
  // A party is any meal. Hosting at home needs a seat and a pantry meal for everyone including you; the tavern needs a reservation made before the day, the meals paid for and a fee.
  const PARTY = {friendship:10,startChairs:2,smallSeats:2,bigSeats:6,bigTable:150,chair:20,tavernMeal:6,tavernFee:10,tavernSeats:8,full:5,half:2,missed:5,ahead:28,planned:6,notice:2,builder:'corin'};
  // Table talk is generic for now: the player picks one question per guest and the guest asks one back. There are no wrong answers.
  const PARTY_QUESTIONS = [{label:'Ask about work',ask:'how work has been',answer:'tells you about the past week'},{label:'Ask about days off',ask:'what a good day off looks like',answer:'describes one at some length'},{label:'Ask for town news',ask:'what the news is around town',answer:'passes on a little gossip'}];
  const GUEST_QUESTIONS = ['how the garden is coming along','what you have been brewing lately','how your parents are finding retirement'];
  const homeSeats=s=>Math.min(s.table==='big'?PARTY.bigSeats:PARTY.smallSeats,s.chairs);
  const tavernCost=p=>(p.guests.length+1)*PARTY.tavernMeal+PARTY.tavernFee;
  const canInvite=(s,id)=>s.relationships[id]>=PARTY.friendship||(id==='tobias'&&s.quests.love===2);
  const initialParties=()=>({table:'small',chairs:PARTY.startChairs,parties:[],partyCount:0,party:null,roamed:0});
  const nameList=ids=>{const names=ids.map(id=>PEOPLE[id].name);return names.length<2?names.join(''):names.slice(0,-1).join(', ')+' and '+names[names.length-1];};
  // Creatures (creator, 0.8). The mountains and the wilderness are dangerous at any hour; the woods only at night.
  // The animals are the kind a real place like this would hold. Which are hostile, the chance and the numbers are accepted defaults. Magical creatures are not chosen yet.
  const ANIMALS = {bear:{name:'bear',big:true,hostile:true},wolf:{name:'wolf',big:true,hostile:true},boar:{name:'wild boar',big:true,hostile:true},lion:{name:'mountain lion',big:true,hostile:true},
    deer:{name:'deer',big:true},goat:{name:'mountain goat',big:true},rabbit:{name:'rabbit'},fox:{name:'fox'},grouse:{name:'grouse'},
    // 0.12 (creator 2027-01-02): the game animals the recipes name. They are calm and small, and nothing drops yet.
    hare:{name:'hare'},partridge:{name:'partridge'},pheasant:{name:'pheasant'}};
  const CREATURES = {chance:0.3,energy:30,most:4,directions:['north','east','south','west'],
    areas:{woods:['bear','wolf','boar','deer','rabbit','fox','grouse','hare','pheasant'],mountains:['bear','lion','wolf','goat','deer','rabbit','grouse','hare'],wilderness:['bear','wolf','boar','lion','deer','rabbit','fox','grouse','hare','partridge','pheasant']}};
  const dangerous=s=>hasOwn(CREATURES.areas,s.location)&&(s.location!=='woods'||s.phase===4);
  // The animals near the player today: none to four, fixed by the seed, the day and the place. The hearing potion reports them and encounters are drawn from them.
  function creaturesAt(s){
    if(!dangerous(s))return [];
    const table=CREATURES.areas[s.location],at=Object.keys(CREATURES.areas).indexOf(s.location)*20,count=Math.floor(roll(s.seed,s.absoluteDay,6000+at)*(CREATURES.most+1)),out=[];
    for(let i=0;i<count;i++)out.push({animal:table[Math.floor(roll(s.seed,s.absoluteDay,6100+at+i)*table.length)],direction:CREATURES.directions[Math.floor(roll(s.seed,s.absoluteDay,6500+at+i)*CREATURES.directions.length)]});
    return out;
  }
  function scoutReport(s){
    const near=creaturesAt(s);if(!near.length)return 'You listen for a long while and hear nothing moving nearby.';
    return `You hold still and listen. ${near.length===1?'One animal is':near.length+' animals are'} near: ${near.map(c=>`a ${ANIMALS[c.animal].big?'large':'small'} one to the ${c.direction}`).join(', ')}.`;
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
    const all=Object.keys(RECIPES).filter(makes).map(pairDifficulty);
    return all.length?Math.min(...all):0;
  }
  const orderFriendship=o=>CUSTOMERS[o.customer].people?potionDifficulty(o.item)*o.quantity:0;
  // Places on the town map (0.5.1). The layout follows the creator's description; every name and detail is a generic placeholder.
  const PLACES = {
    inn:{name:'Inn',kind:'Business',detail:'Rooms for travelers passing through.'},
    tavern:{name:'Tavern',kind:'Business',detail:'Meals, drinks and town gossip.'},
    market:{name:'Market square',kind:'Public place',detail:'Stalls around the inn and tavern, where food sellers and traders set up. The town mailbox stands here.'},
    supplies:{name:'Supplies seller',kind:'Business',detail:'Seeds for the garden, Dust, pantry meals, salt, flour and dried peas.'},
    eatery:{name:'Bakehouse',kind:'Business',detail:'The town’s shared oven. Nell sells bread by the loaf.'},
    workshop:{name:'Carpenter’s workshop',kind:'Business',detail:'Timber, repairs, furniture and wooden goods: pails, churns, barrels and fishing rods.'},
    storefront:{name:'Empty storefront',kind:'Business',detail:'A shop front that could be bought one day.'},
    parents:{name:'Parents’ home',kind:'Home',detail:'A smaller home for your parents’ retirement.'},
    house1:{name:'Hale and Odette’s house',kind:'Home',detail:'One of four family homes.'},
    house2:{name:'Bram and Jory’s house',kind:'Home',detail:'One of four family homes.'},
    house3:{name:'Petra and Maren’s house',kind:'Home',detail:'One of four family homes.'},
    house4:{name:'Corin and Dell’s house',kind:'Home',detail:'One of four family homes.'},
    houseA:{name:'Garrick and Lise’s house',kind:'Home',detail:'A family home.'},
    houseB:{name:'Nell and Wren’s house',kind:'Home',detail:'A family home.'},
    houseC:{name:'Ansel and Edda’s house',kind:'Home',detail:'A family home.'},
    houseD:{name:'Tobias and Tam’s house',kind:'Home',detail:'A family home.'},
    cottage:{name:'Herbalist’s cottage',kind:'Home',detail:'Your home, workbench and order box.'},
    gardenPlot:{name:'Your garden',kind:'Garden',detail:'Six beds behind the cottage.'},
    farm:{name:'Asher and Fran’s farm',kind:'Farm',detail:'A small farm with hens, a milk cow, pigs and bees. Asher, Fran and Mitzie live here and sell what they can spare.'},
    woods:{name:'Woods',kind:'Wild place',detail:'A woodland path, safe by day. Herbs grow wild along it from spring to autumn.'},
    mountains:{name:'Mountains',kind:'Wild place',detail:'High ground above the town. The stream begins here. Wild animals roam at any hour.'},
    mine:{name:'Mining area',kind:'Work site',detail:'A cave mouth in the mountainside leads into the diggings.'},
    springs:{name:'Hot springs',kind:'Wild place',detail:'Warm pools where certain flowers grow.'},
    stream:{name:'Mountain stream',kind:'Water',detail:'Runs down from the mountains to the mill. It carries Dust, and people pan here.'},
    mill:{name:'Dust mill',kind:'Business',detail:'A family-run mill on the stream, between the town and the mountains. Fine Dust settles in its still pond.'},
    river:{name:'River',kind:'Water',detail:'Below the mill the stream widens and flows on through the town. People fish from the bank below the bridge.'},
    bridge:{name:'Bridge',kind:'Public place',detail:'Carries the east road over the river. The river bank is below it.'},
    cemetery:{name:'Cemetery',kind:'Public place',detail:'A quiet burial ground at the edge of town.'},
    lane:{name:'Road to town',kind:'Road',detail:'The lane from your garden gate to the market square, with turnings to the woods and to the Dust mill.'},
    roadWest:{name:'West road',kind:'Road',detail:'Leads to a smaller settlement.'},
    roadEast:{name:'East road',kind:'Road',detail:'A road out of town to the east. Traveling merchants come this way.'},
    roadSouth:{name:'South road',kind:'Road',detail:'Leads out through the wilderness toward the larger settlement.'},
    wilderness:{name:'Wilderness',kind:'Wild place',detail:'Untamed country along the south road, which goes on to the larger settlement. Wild animals roam at any hour.'}
  };
  // Chance comes from the saved seed, the day and a salt, so the same save always plays out the same way.
  function roll(seed,day,salt){let h=(seed^Math.imul(day+1,0x9E3779B1)^Math.imul(salt+1,0x85EBCA6B))>>>0;h=Math.imul(h^h>>>16,0x7FEB352D);h=Math.imul(h^h>>>15,0x846CA68B);return ((h^h>>>16)>>>0)/4294967296;}
  function weatherFor(seed,day){if(day===0)return 'clear';const total=WEATHER.odds.reduce((a,o)=>a+o[1],0);let r=roll(seed,day,0)*total;for(const [id,weight] of WEATHER.odds){if(r<weight)return id;r-=weight;}return WEATHER.odds[0][0];}
  const moonPhase=day=>{const d=day%MOON.cycle;return {day:d,name:MOON.phases.find(p=>d<=p[0])[1],full:d===MOON.fullDay};};
  const validSeed=seed=>Number.isInteger(seed)&&seed>=0&&seed<=0xFFFFFFFF;
  const initialWorld = seed => ({seed:validSeed(seed)?seed:0,weather:'clear',relationships:Object.fromEntries(Object.keys(PEOPLE).map(id=>[id,0])),talked:[],foraged:0});
  const initialStory = () => ({quests:{mitzie:0,love:0,dinner:0},heard:[],senses:[],hints:[],greenhouse:'none',ventures:0,bush:false,bushMisses:0});
  // `old` also accepts the invented ingredients of saves from before 0.10.2.
  const knownIngredient=(id,old)=>hasOwn(INGREDIENTS,id)||!!old&&OLD_INGREDIENTS.includes(id);
  // A note in the book is three different ingredients in order. `old` is a save from before 0.10.4, whose notes are pairs.
  const validPair=(key,old)=>{if(typeof key!=='string')return false;const p=key.split('+');return p.length===(old?2:BREW_SIZE)&&p.every((id,i)=>knownIngredient(id,old)&&(i===0||p[i-1]<id));};
  function brewResult(...ids){const key=pairKey(...ids),shared=ids.length===BREW_SIZE&&hasOwn(RECIPES,key)?RECIPES[key]:null;return shared?{property:shared,potion:PROPERTIES[shared].potion}:null;}
  // Creator (2027-01-02, notes after 0.10.3 Entry 3): a failed brew tells you when two of its three herbs belong together.
  // Two belong together when some recipe holds both. Which two are named, and the wording, are stand-ins. The result is worked out from the recipes, so nothing new is saved.
  function brewHint(...ids){const out=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)if(Object.keys(RECIPES).some(key=>{const r=key.split('+');return r.includes(ids[i])&&r.includes(ids[j]);}))out.push([ids[i],ids[j]].sort());return out.sort((a,b)=>a.join('+')<b.join('+')?-1:1);}
  function hintText(...ids){const pairs=brewHint(...ids),name=id=>ITEMS[id].name.toLowerCase().replace('st john','St John'),up=s=>s[0].toUpperCase()+s.slice(1);
    if(!pairs.length)return 'These three have nothing in common.';
    if(pairs.length===1)return up(`${name(pairs[0][0])} and ${name(pairs[0][1])} belong together, but not with ${name(ids.find(id=>!pairs[0].includes(id)))}.`);
    return up(pairs.map(([a,b],k)=>`${k?'so do ':''}${name(a)} and ${name(b)}${k?'':' belong together'}`).join(', and ')+', but the three do not make one brew.');}
  // Properties the player has learned: one per recorded recipe, for each of its ingredients.
  function knownProperties(s){const known={};for(const id of Object.keys(INGREDIENTS))known[id]=[];for(const key of s.recipes){const ids=key.split('+'),r=brewResult(...ids);for(const id of ids)if(!known[id].includes(r.property))known[id].push(r.property);}for(const h of s.hints||[]){const [id,prop]=h.split(':');if(!known[id].includes(prop))known[id].push(prop);}return known;}
  // Starting seeds and Dust are provisional starting assets. From 0.10.2 the seeds are those of the two inherited recipes (stand-in). From 0.6 more seeds must be bought in town.
  // From 0.10.3 a new game also holds 20 of every herb, so that each can be tested (creator 2026-12-31, docs/creator-notes/notes-after-0.10.1.md Entry 2). A testing asset, to be removed when she says.
  // From 0.10.4 only processed herbs brew, so the test asset also holds 20 of each dried herb, ground root and dried bearbane (the assistant's addition).
  const TEST_HERBS = 20;
  // From 0.11 a new game also holds a rod, hooks and bait, so that fishing can be tested from the first day (creator 2027-01-02, docs/creator-notes/notes-after-0.10.5.md Entry 1).
  // A testing asset like the herbs, to be removed when she says. Which bait and how much are stand-ins.
  const TEST_TACKLE = {fishingRod:1,hooks:1,worms:10,bread:5};
  // From 0.12 a new game holds the kitchen's tools, because the creator asked that the kitchen be usable in a new game (2027-01-02, docs/creator-notes/notes-after-0.11.md Entry 1),
  // and five of every ingredient the cookbook needs, so that each recipe can be tested (the assistant's addition, like the processed herbs). Testing assets, to be removed when she says.
  const TEST_KITCHEN = {cookingPot:1,fryingPan:1,gridiron:1,cuttingBoard:1,knife:1};
  const TEST_LARDER = 5;
  const LARDER = [...new Set(Object.values(COOKBOOK).flatMap(r=>r.needs.map(uncut)))].filter(id=>!HERBS.includes(id));
  const initialInventory = () => ({...Object.fromEntries(Object.keys(ITEMS).map(id=>[id,0])),...Object.fromEntries([...HERBS,...BREWABLE].map(id=>[id,TEST_HERBS])),...Object.fromEntries(LARDER.map(id=>[id,TEST_LARDER])),...TEST_KITCHEN,...TEST_TACKLE,dust:3,mintSeed:6,valerianSeed:6,comfreySeed:6,chamomileSeed:6});
  // A save with nothing growing and no seed that can still be planted is given today's starting seeds. Seeds of the retired plants do not count: they cannot be planted.
  const plantable = n => Object.values(PLANTS).some(p=>n.inventory[p.seed]>0);
  const starterSeeds = n => {if(!n.garden.plots.some(Boolean)&&!plantable(n))for(const [id,q] of Object.entries(initialInventory()))if(ITEMS[id].type==='seed'&&q>0)n.inventory[id]=q;return n;};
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
  const initialState = seed => ({version:VERSION, absoluteDay:0, phase:0, energy:MAX_ENERGY, location:'home', pantry:3, inventory:initialInventory(), garden:initialGarden(), ...initialHerbalism(), ...initialTrade(0), ...initialWorld(seed), ...initialStory(), ...initialParties(), ...initialScenes(), ...initialSales(), ...initialFishing(), completed:[], log:[{day:0, phase:0, text:'You wake in your cottage. A new chapter begins.'}]});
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
  function validGarden(g,plants=OLD_PLANTS){return !!g&&Number.isInteger(g.dust)&&g.dust>=0&&g.dust<=GARDEN.dustDays&&Array.isArray(g.plots)&&g.plots.length===GARDEN.beds*GARDEN.spacesPerBed&&g.plots.every(p=>p===null||(p&&hasOwn(plants,p.plant)&&Number.isInteger(p.progress)&&p.progress>=0&&p.progress<=plants[p.plant].days&&Number.isInteger(p.neglect)&&p.neglect>=0&&p.neglect<=GARDEN.neglectLimit&&typeof p.dead==='boolean'&&p.dead===(p.neglect===GARDEN.neglectLimit)));}
  const OLD_PLANTS={...HERB_PLANTS,...RETIRED_PLANTS};
  const uniqueList=(list,ok)=>Array.isArray(list)&&new Set(list).size===list.length&&list.every(ok);
  const OLD_RACK=['silverleafLeaf','wildHerb'],OLD_PEOPLE=['asher','fran','mitzie'];
  // Saves from before 0.9.1 were made under the old recipes, so their recipe lists are only checked for shape; the migration then sorts them.
  function validHerbalism(s,rackIds=Object.keys(PROCESSES.dry.outputs),strict=rackIds.length===Object.keys(PROCESSES.dry.outputs).length){
    return !!s.rack&&typeof s.rack==='object'&&!Array.isArray(s.rack)&&Object.keys(s.rack).length===rackIds.length&&rackIds.every(id=>hasOwn(s.rack,id)&&Number.isInteger(s.rack[id])&&s.rack[id]>=0)&&rackCount(s)<=PROCESSES.dry.capacity&&
      uniqueList(s.equipment,id=>typeof id==='string'&&hasOwn(EQUIPMENT,id))&&
      uniqueList(s.recipes,key=>validPair(key,!strict)&&(!strict||!!brewResult(...key.split('+'))))&&uniqueList(s.failures,key=>validPair(key,!strict)&&(!strict||!brewResult(...key.split('+'))))&&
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
    return boxCount(s)<=ORDERS.capacity&&s.orders.length-pending<=ORDERS.history&&s.orders.filter(isLove).length<=1;
  }
  function validWorld(s,ids=Object.keys(PEOPLE)){
    const r=s.relationships;
    return validSeed(s.seed)&&typeof s.weather==='string'&&hasOwn(WEATHERS,s.weather)&&!!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===ids.length&&ids.every(id=>hasOwn(r,id)&&Number.isSafeInteger(r[id])&&r[id]>=0)&&
      uniqueList(s.talked,id=>typeof id==='string'&&ids.includes(id))&&Number.isSafeInteger(s.foraged)&&s.foraged>=0;
  }
  // Quests: love is 0 none, 1 order in the box, 2 Tobias asked for an invitation, 3 talked at the table. dinner is 0 none, 1 invited by Asher and Fran, 2 over.
  function validStory(s,old=false,looseNotes=old){
    const q=s.quests;
    return !!q&&typeof q==='object'&&!Array.isArray(q)&&Object.keys(q).length===(old?2:3)&&Number.isInteger(q.mitzie)&&q.mitzie>=0&&q.mitzie<=4&&Number.isInteger(q.love)&&q.love>=0&&q.love<=(old?2:3)&&(old||Number.isInteger(q.dinner)&&q.dinner>=0&&q.dinner<=2)&&
      uniqueList(s.heard,key=>typeof key==='string'&&hasOwn(QUEST_LINES,key))&&
      uniqueList(s.senses,id=>typeof id==='string'&&Object.values(POTIONS).some(p=>p.sense===id))&&
      uniqueList(s.hints,h=>{if(typeof h!=='string')return false;const [id,prop,extra]=h.split(':');return extra===undefined&&knownIngredient(id,looseNotes)&&(looseNotes||INGREDIENTS[id].includes(prop));})&&
      ['none','offered','built'].includes(s.greenhouse);
  }
  function validWild(s,now=true){return Number.isSafeInteger(s.ventures)&&s.ventures>=0&&typeof s.bush==='boolean'&&(now?Number.isInteger(s.bushMisses)&&s.bushMisses>=0&&s.bushMisses<WILD.guarantee&&!(s.bush&&s.bushMisses):!hasOwn(s,'bushMisses'));
  }
  function validParties(s){
    if(!['small','big'].includes(s.table)||!Number.isInteger(s.chairs)||s.chairs<PARTY.startChairs||s.chairs>PARTY.bigSeats||!Number.isSafeInteger(s.partyCount)||s.partyCount<0||!Number.isSafeInteger(s.roamed)||s.roamed<0||!Array.isArray(s.parties)||s.parties.length>PARTY.planned+1)return false;
    let last=-1;const slots=new Set();
    for(const p of s.parties){
      if(!p||typeof p!=='object'||!Number.isSafeInteger(p.id)||p.id<=last||p.id>=s.partyCount)return false;last=p.id;
      if(p.host!=='player'&&!(typeof p.host==='string'&&hasOwn(PEOPLE,p.host)))return false;
      if(!uniqueList(p.guests,id=>typeof id==='string'&&hasOwn(PEOPLE,id))||!p.guests.length||p.guests.length>=PARTY.tavernSeats)return false;
      if(!Number.isSafeInteger(p.day)||p.day<s.absoluteDay||![0,1,2].includes(p.meal)||typeof p.reserved!=='boolean')return false;
      if(p.host==='player'?p.place!=='home'&&p.place!=='tavern':!(typeof p.place==='string'&&hasOwn(VISITABLE,p.place)))return false;
      const slot=p.day+':'+p.meal;if(slots.has(slot))return false;slots.add(slot);
    }
    if(s.party===null)return true;
    const now=s.party&&typeof s.party==='object'?s.parties.find(p=>p.id===s.party.id):null;
    return !!now&&Object.keys(s.party).length===2&&now.host==='player'&&now.day===s.absoluteDay&&now.meal===s.phase&&uniqueList(s.party.talked,id=>now.guests.includes(id));
  }
  const V4_ITEMS=[...V3_ITEMS,'driedSilverleaf','driedWildHerb','groundEmberroot','calmingTea','growthTonic','warmingDraught','bitterDraught'],V6_ITEMS=[...V4_ITEMS,'rareMushroom'];
  const V8_ITEMS=[...V6_ITEMS,'driedMushroom','groundMushroom','sightPotion','scentPotion','tastePotion','touchPotion','hearingPotion'],V8_RACK=[...OLD_RACK,'rareMushroom'];
  const validV4=s=>validCore(s,4)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK);
  const validV5=s=>validCore(s,5)&&validInventory(s.inventory,V4_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK)&&validTrade(s,{...CUSTOMERS,...LEGACY_CUSTOMERS});
  const validV6=s=>validCore(s,6)&&validInventory(s.inventory,V6_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,OLD_RACK)&&validTrade(s)&&validWorld(s,OLD_PEOPLE);
  // The items and rack hooks a save had up to 0.9 (schema 11).
  const V18_ITEMS=Object.keys(ITEMS).filter(id=>!GOODS_19.includes(id)),V17_ITEMS=V18_ITEMS.filter(id=>!GOODS_18.includes(id)),V16_ITEMS=V17_ITEMS.filter(id=>!GOODS_17.includes(id)),V14_ITEMS=V16_ITEMS.filter(id=>!GOODS_15.includes(id)),V14_RACK=['silverleafLeaf','wildHerb','rareMushroom','emberrootRoot','bushLeaf'],V13_ITEMS=V14_ITEMS.filter(id=>!GOODS_14.includes(id)),V12_ITEMS=V13_ITEMS.filter(id=>!GOODS_13.includes(id)),V11_ITEMS=V12_ITEMS.filter(id=>id!=='driedBushLeaf'&&!OLD_UNNAMED.includes(id)),V11_RACK=['silverleafLeaf','wildHerb','rareMushroom','emberrootRoot'],oldRack=()=>Object.fromEntries(V11_RACK.map(id=>[id,0]));
  const V9_ITEMS=V11_ITEMS.filter(id=>id!=='lovePotion'),V9_PEOPLE=['asher','fran','mitzie','hale','odette','bram','petra','corin','garrick','lise','nell','ansel','tobias'];
  // A save from before 0.10.2 is checked against the plants, rack hooks and ingredients it could hold then; its recipes and notes are only checked for shape.
  const validFull=(s,version,scenes=true)=>{const now=version===VERSION,v18=version>=18,v17=version>=17,v15=version>=15,v14=version>=14,v13=version>=13,v12=version>=12;return validCore(s,version)&&validInventory(s.inventory,now?Object.keys(ITEMS):v18?V18_ITEMS:v17?V17_ITEMS:v15?V16_ITEMS:v14?V14_ITEMS:v13?V13_ITEMS:v12?V12_ITEMS:V11_ITEMS)&&validGarden(s.garden,v18?PLANTS:v15?HERB_PLANTS:OLD_PLANTS)&&(v17?validHerbalism(s):validHerbalism(s,v15?Object.keys(PROCESSES.dry.outputs):v12?V14_RACK:V11_RACK,false))&&validTrade(s)&&validWorld(s)&&validStory(s,false,!v17)&&validWild(s,v15)&&validParties(s)&&(scenes?validScenes(s):!hasOwn(s,'visited')&&!hasOwn(s,'health'))&&(v12?validMess(s):!hasOwn(s,'mess'))&&(v13?validSales(s):!hasOwn(s,'sales')&&!hasOwn(s,'receipt'))&&(v18?validFishing(s):!hasOwn(s,'fished'));};
  // 9 → 10 (0.8): new townspeople, the love potion order, furniture and planned meals. Everything new starts empty; a love letter already received becomes the order.
  function to10(n){
    // Only what a save of that time could hold is carried here; the steps before this one add today's empty items and hooks, and 11 → 12 adds them back.
    n.inventory=Object.fromEntries(V11_ITEMS.map(id=>[id,n.inventory[id]||0]));n.rack=Object.fromEntries(V11_RACK.map(id=>[id,n.rack[id]||0]));n.relationships={...initialWorld(0).relationships,...n.relationships};n.quests={...n.quests,dinner:0};
    n={...n,...initialParties(),version:10};delete n.visited;delete n.health;delete n.mess;delete n.sales;delete n.receipt;if(n.quests.love>=1&&!n.orders.some(isLove))addLoveOrder(n);
    return to11(n);
  }
  // 10 → 11 (0.9): scenes, exits and the road to town. An older save could go anywhere by map, so every place it could reach counts as visited.
  function to11(n){
    if(!validFull(n,10,false))return null;
    return to12({...n,version:11,visited:allVisited(n),health:MAX_HEALTH});
  }
  // 11 → 12 (0.9.1): one recipe per potion, unnamed potions, dried wardbush leaves and the cottage's mess. Items are kept. A recorded recipe that
  // still brews the same way is kept; one that no longer brews, and any note that no longer fits, is dropped from the book.
  function to12(n){
    if(!validFull(n,11))return null;
    n={...n,version:12,mess:0,inventory:{...Object.fromEntries(V12_ITEMS.map(id=>[id,0])),...n.inventory},rack:{...Object.fromEntries(V14_RACK.map(id=>[id,0])),...n.rack}};
    n.recipes=n.recipes.filter(key=>!!brewResult(...key.split('+')));n.failures=n.failures.filter(key=>!brewResult(...key.split('+')));
    n.hints=n.hints.filter(h=>{const [id,prop]=h.split(':');return hasOwn(INGREDIENTS,id)&&INGREDIENTS[id].includes(prop);});
    return to13(n);
  }
  // 12 → 13 (0.10): item records, food goods and selling to Dell. Every item held is kept; the new goods start at zero, with nothing sold and no receipt.
  function to13(n){
    if(!validFull(n,12))return null;
    n={...n,version:13,inventory:{...Object.fromEntries(V13_ITEMS.map(id=>[id,0])),...n.inventory},...initialSales()};
    return to14(n);
  }
  // 13 → 14 (0.10.1): tools and tackle. Every item held is kept; the new ones start at zero.
  function to14(n){
    if(!validFull(n,13))return null;
    n={...n,version:14,inventory:{...Object.fromEntries(V14_ITEMS.map(id=>[id,0])),...n.inventory}};
    return to15(n);
  }
  // 14 → 15 (0.10.2): the invented ingredients are retired and potions are made from the real herbs. Nothing held is thrown away:
  // retired items stay in the inventory and can be sold to Dell, anything of theirs on the drying rack comes back off it, and a bed
  // growing silverleaf or emberroot is cleared with its seed returned. Potions already brewed are kept. The old recipes no longer brew,
  // so they and the old notes leave the book, and the family's two recipes are written in as they now stand.
  function to15(n){
    if(!validFull(n,14))return null;
    const add=(id,q)=>{n.inventory[id]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[id]+q);};
    n={...n,version:15,bushMisses:0,inventory:{...Object.fromEntries(V16_ITEMS.map(id=>[id,0])),...n.inventory}};
    const rack=initialRack();for(const [id,q] of Object.entries(n.rack)){if(hasOwn(rack,id))rack[id]=q;else add(id,q);}n.rack=rack;
    n.garden.plots=n.garden.plots.map(plot=>{if(plot&&hasOwn(RETIRED_PLANTS,plot.plant)){add(RETIRED_PLANTS[plot.plant].seed,1);return null;}return plot;});
    // The book is rewritten in 16 → 17, where the recipes are settled.
    return to16(n);
  }
  // 15 → 16 (0.10.3): nothing changes shape. A 0.10.1 game opened in 0.10.2 kept only silverleaf and emberroot seeds, which can no longer be planted,
  // and was given no others (creator 2026-12-31: "I started with seeds, but I can't plant them."). Such a save is given the starting seeds here.
  function to16(n){n.version=16;if(!validFull(n,16))return null;return to17(starterSeeds(n));}
  // 16 → 17 (0.10.4): a brew takes three processed ingredients and only the named recipes work (creator 2027-01-02). Nothing held is thrown away:
  // herbs, brewed potions and unnamed potions stay and can be sold. No older recipe still brews, so the book is rewritten with the family's two
  // recipes as they now stand, the failed brews are cleared, and a note on an ingredient is kept only if it is still true.
  function to17(n){
    if(!validFull(n,16))return null;
    n={...n,version:17,inventory:{...Object.fromEntries(V17_ITEMS.map(id=>[id,0])),...n.inventory}};
    n.recipes=[...INHERITED_RECIPES];n.failures=[];n.hints=n.hints.filter(h=>{const [id,prop]=h.split(':');return hasOwn(INGREDIENTS,id)&&INGREDIENTS[id].includes(prop);});
    return to18(n);
  }
  // 17 → 18 (0.11): fishing and flowers. Everything held is kept; worms, fish, flowers and flower seeds start at zero and nothing has been caught today.
  // The river bank is not marked as visited: it is found by walking there from the market square.
  function to18(n){
    if(!validFull(n,17))return null;
    n={...n,version:18,...initialFishing(),inventory:{...Object.fromEntries(V18_ITEMS.map(id=>[id,0])),...n.inventory}};
    return to19(n);
  }
  // 18 → 19 (0.12): cooking. Everything held is kept, and the fish keep their ids under their new names. The new ingredients, cut things and dishes start at zero.
  // The kitchen is a room of the cottage and needs nothing in the save. A loaded game is given each kitchen tool it does not hold, so that the kitchen can be used
  // in a game already under way (the assistant's reading of "accessible to me currently"). The test larder is in a new game only.
  function to19(n){
    if(!validFull(n,18))return null;
    n={...n,version:VERSION,inventory:{...Object.fromEntries(Object.keys(ITEMS).map(id=>[id,0])),...n.inventory}};
    for(const id of Object.keys(TEST_KITCHEN))if(!n.inventory[id])n.inventory[id]=TEST_KITCHEN[id];
    return validState(n)?n:null;
  }
  function validState(s) {return validFull(s,VERSION);}
  // Migrations run in sequence: 1/2 → 3 (garden), 3 → 4 (herbalism), 4 → 5 (orders and money), 5 → 6 (weather, moon and townspeople), 6 → 7 (more townspeople, sense potions, quests, greenhouse), 7 → 8 (buildings as locations), 8 → 9 (wilderness and dried emberroot). Existing progress is kept; new fields start at their defaults.
  function loadState(s) {
    if(validState(s)) return clone(s);
    if(validFull(s,18))return to19(clone(s));
    if(validFull(s,17))return to18(clone(s));
    if(validFull(s,16))return to17(clone(s));
    if(validFull(s,15))return to16(clone(s));
    if(validFull(s,14))return to15(clone(s));
    if(validFull(s,13))return to14(clone(s));
    if(validFull(s,12))return to13(clone(s));
    if(validFull(s,11))return to12(clone(s));
    if(validFull(s,10,false))return to11(clone(s));
    if(validCore(s,9)&&validInventory(s.inventory,V9_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,V11_RACK,false)&&validTrade(s)&&validWorld(s,V9_PEOPLE)&&validStory(s,true)&&validWild(s,false)&&!hasOwn(s,'parties')&&!hasOwn(s,'table'))return to10(clone(s));
    // 7 → 8: buildings became locations. The save shape is unchanged; a save standing in Town is now in the market square.
    // 7 → 8: buildings became locations (same shape). 8 → 9: wilderness, dried emberroot and the wardbush items; new fields start empty.
    for(const version of [7,8]){
      const ok=validCore(s,version)&&validInventory(s.inventory,V8_ITEMS)&&validGarden(s.garden)&&validHerbalism(s,V8_RACK)&&validTrade(s)&&validWorld(s,V9_PEOPLE)&&validStory(s,true)&&s.quests.mitzie<=3&&!hasOwn(s,'ventures')&&!hasOwn(s,'bush');
      if(ok){const n={...clone(s),ventures:0,bush:false};n.rack={...oldRack(),...n.rack};return to10(n);}
    }
    let n=null;
    if((validCore(s,1)&&!hasOwn(s,'inventory')||validCore(s,2)&&validInventory(s.inventory,['wildHerb']))&&!hasOwn(s,'garden'))n={...clone(s),inventory:{...initialInventory(),wildHerb:s.inventory?s.inventory.wildHerb:0},garden:initialGarden()};
    else if(validCore(s,3)&&validInventory(s.inventory,V3_ITEMS)&&validGarden(s.garden)&&!hasOwn(s,'recipes')){n=clone(s);n.inventory={...initialInventory(),...n.inventory};n.garden={dust:n.garden.dust,tonic:false,plots:n.garden.plots};}
    // A save from before herbalism has no book; the last migration writes today's inherited recipes into it.
    if(n)n={...n,...initialHerbalism(),recipes:[]};
    else if(validV4(s)&&!hasOwn(s,'orders')&&!hasOwn(s,'money'))n=clone(s);
    if(n)n={...n,...initialTrade(n.absoluteDay)};
    else if(validV5(s)&&!hasOwn(s,'weather')&&!hasOwn(s,'seed')){n=clone(s);for(const o of n.orders)if(hasOwn(LEGACY_CUSTOMERS,o.customer))o.customer=LEGACY_CUSTOMERS[o.customer];}
    // The day a pre-0.5 save is migrated stays clear, so no weather is applied retroactively.
    if(n)n={...n,...initialWorld(0)};
    else if(validV6(s)&&!hasOwn(s,'quests')&&!hasOwn(s,'greenhouse'))n=clone(s);
    if(!n)return null;
    // New items, rack hooks and townspeople start at zero. Mitzie's quest starts after the tea if a calming tea request from the farm was already fulfilled.
    const story=initialStory();delete story.quests.dinner;delete story.bushMisses;if(n.orders.some(o=>o.customer==='farmFamily'&&o.item==='calmingTea'&&o.status==='fulfilled'))story.quests.mitzie=1;
    n={...n,inventory:{...Object.fromEntries(V11_ITEMS.map(id=>[id,0])),...n.inventory},rack:{...oldRack(),...n.rack},relationships:{...initialWorld(0).relationships,...n.relationships},...story};
    return to10(n);
  }
  // Scent potion: the ingredients in hand that still have an unlearned property, as 'ingredient:property' in a fixed order.
  function hintChoices(s){const known=knownProperties(s),out=[];for(const id of Object.keys(INGREDIENTS))if(s.inventory[id]>0)for(const prop of INGREDIENTS[id])if(!known[id].includes(prop))out.push(`${id}:${prop}`);return out;}
  function available(s, action) {
    if (!action || typeof action.type!=='string') return 'Unknown action.';
    // Creator rule (0.8): time is stopped during a party. Only talking at the table and ending the meal are possible.
    if(s.party&&action.type!=='partyTalk'&&action.type!=='endParty')return 'You are at the table. Finish the meal first.';
    const plan=Number.isSafeInteger(action.id)?s.parties.find(p=>p.id===action.id):null;
    switch(action.type) {
      case 'travel': return !isLocation(action.to) ? 'Unknown location.' : action.to==='wilderness'&&s.quests.mitzie<3 ? 'You have no reason to venture into the wilderness yet.' : action.to===s.location ? 'You are already here.' : !exitsFrom(s.location).includes(action.to)&&!s.visited.includes(action.to) ? 'You have not been there yet. Follow the ways out to find it.' : null;
      case 'activity': {
        const a=hasOwn(ACTIVITIES,action.id)?ACTIVITIES[action.id]:null;
        if(!a||a.retired) return 'Unknown activity.';
        if(a.location!==s.location) return 'You need to be in the right location.';
        if(action.id==='venture'&&s.bush) return 'You have found a bush. Harvest it first.';
        if(a.once&&s.completed.includes(action.id)&&!(a.again&&a.again(s))) return action.id==='tidy'?'The cottage is already tidy.':'Already done today.';
        if(a.item&&s.inventory[a.item]>Number.MAX_SAFE_INTEGER-WEATHER.rainForage-1) return 'Inventory is full.';
        if(s.energy<a.cost) return 'Not enough energy. You can still travel, socialize and eat.';
        return null;
      }
      case 'fish': {
        if(s.location!=='river')return 'Go to the river bank first.';
        const there=fishLeft(s).find(f=>f.spot===action.spot);
        if(!Number.isInteger(action.spot)||!there)return 'There is no fish there.';
        if(typeof action.bait!=='string'||!hasOwn(FISHING.bait,action.bait))return 'That is not bait.';
        if(!s.inventory[FISHING.rod])return 'You need a fishing rod and line.';
        if(!s.inventory[FISHING.hook])return 'You need a hook.';
        if(!s.inventory[action.bait])return 'You have none of that bait.';
        if(s.inventory[fishAt(s,action.spot)]>=Number.MAX_SAFE_INTEGER)return 'Inventory is full.';
        return s.energy<FISHING.cost?'Not enough energy.':null;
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
        if(!Array.isArray(list)||list.length!==BREW_SIZE||!list.every(id=>typeof id==='string'&&hasOwn(INGREDIENTS,id)))return 'Choose three dried or ground ingredients.';
        if(new Set(list).size!==BREW_SIZE)return 'Choose three different ingredients.';
        const missing=list.find(id=>!s.inventory[id]);
        if(missing)return `No ${ITEMS[missing].name.toLowerCase()}.`;
        const r=brewResult(...list);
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
        if(p.use==='scout')return hasOwn(CREATURES.areas,s.location)?null:'There is nothing to listen for here.';
        if(p.use==='hint')return hintChoices(s).length?null:'Nothing you are holding has a property left to learn.';
        if(p.use==='health')return s.health>=MAX_HEALTH?'You are not hurt.':null;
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
        if(isLove(o)&&action.type==='declineOrder')return 'Tobias would not have asked if it did not matter. Talk to him first.';
        if(action.type==='declineOrder')return orderNote(o)&&s.quests.mitzie===0?'Asher and Fran are counting on this one.':null;
        if(action.type==='acceptOrder')return o.status==='open'?null:'Already accepted.';
        if(o.status!=='accepted')return 'Accept the request first.';
        if(s.inventory[o.item]<o.quantity)return `You need ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;
        return s.money>Number.MAX_SAFE_INTEGER-o.reward?'Your purse is full.':null;
      }
      case 'buy': {
        const g=typeof action.item==='string'&&hasOwn(SHOP,action.item)?SHOP[action.item]:null,stock=g||typeof action.item!=='string'?null:stockOf(action.item,s.location);
        if(stock){
          const seller=PEOPLE[stock.seller].name,good=ITEMS[stock.item];
          if(s.location!==stock.place)return `${good.name} ${/s$/.test(good.name)?'are':'is'} sold by ${seller} at ${stock.place==='town'?'the market square':VISITABLE[stock.place]}.`;
          if(!inStock(stock,s.absoluteDay))return `${seller} has no ${good.name.toLowerCase()} in ${calendar(s.absoluteDay).season.toLowerCase()}.`;
          if(s.money<good.value)return 'Not enough coins.';
          return s.inventory[stock.item]>=Number.MAX_SAFE_INTEGER?'Inventory is full.':null;
        }
        if(!g)return 'That is not for sale.';
        if(s.location!=='supplies')return 'Supplies are sold at the supplies seller’s shop.';
        if(s.money<g.price)return 'Not enough coins.';
        return (g.pantry?s.pantry:s.inventory[action.item])>=Number.MAX_SAFE_INTEGER?'Inventory is full.':null;
      }
      case 'sell': {
        if(typeof action.item!=='string'||!hasOwn(ITEMS,action.item))return 'You are not carrying that.';
        if(!dellHere(s))return `${PEOPLE[SELL.buyer].name} is at his stall in the market square.`;
        if(!Number.isSafeInteger(action.quantity)||action.quantity<1)return 'Choose how many to sell.';
        if(s.inventory[action.item]<action.quantity)return `You are not carrying that many ${ITEMS[action.item].name.toLowerCase()}.`;
        if(!ITEMS[action.item].value)return `${PEOPLE[SELL.buyer].name} has no use for that.`;
        const line=s.sales.find(l=>l.item===action.item),after=s.sales.filter(l=>l!==line).reduce((sum,l)=>sum+l.coins,0)+dellPays(action.item,(line?line.quantity:0)+action.quantity);
        return !Number.isSafeInteger(after)||after>Number.MAX_SAFE_INTEGER-s.money?'Your purse is full.':null;
      }
      case 'buyFurniture': {
        if(action.item!=='table'&&action.item!=='chair')return 'The carpenter does not make that.';
        if(s.location!==PEOPLE[PARTY.builder].work)return 'Furniture is made at the carpenter’s workshop.';
        if(action.item==='table')return s.table==='big'?'You already have the big table.':s.money<PARTY.bigTable?'Not enough coins.':null;
        if(s.chairs>=PARTY.bigSeats)return 'You have as many chairs as a table can take.';
        return s.money<PARTY.chair?'Not enough coins.':null;
      }
      case 'invite': {
        if(s.location!=='town')return 'The mailbox is in the market square.';
        const g=action.guests;
        if(!Array.isArray(g)||!g.length||new Set(g).size!==g.length||!g.every(id=>typeof id==='string'&&hasOwn(PEOPLE,id)))return 'Choose who to invite.';
        if(![0,1,2].includes(action.meal))return 'Choose a meal.';
        if(action.place!=='home'&&action.place!=='tavern')return 'Choose your home or the tavern.';
        if(!Number.isSafeInteger(action.day)||action.day<=s.absoluteDay)return 'An invitation needs at least a day’s notice.';
        if(action.day>s.absoluteDay+PARTY.ahead)return 'That is too far ahead.';
        const cold=g.find(id=>!canInvite(s,id));if(cold)return `You do not know ${PEOPLE[cold].name} well enough yet.`;
        if(s.parties.some(p=>p.day===action.day&&p.meal===action.meal))return 'You already have plans for that meal.';
        if(s.parties.length>=PARTY.planned)return 'You have enough meals planned already.';
        const room=action.place==='home'?homeSeats(s):PARTY.tavernSeats;
        if(g.length+1>room)return action.place==='home'?`Your table seats ${room}, counting you. The tavern has more room.`:`The tavern seats ${room}, counting you.`;
        return null;
      }
      case 'reserve': {
        if(!plan||plan.host!=='player'||plan.place!=='tavern')return 'There is no such meal to reserve.';
        if(s.location!=='tavern')return 'Reservations are made at the tavern.';
        if(plan.reserved)return 'The table is already reserved.';
        if(plan.day<=s.absoluteDay)return 'The tavern needed a day’s notice.';
        return s.money<tavernCost(plan)?'Not enough coins.':null;
      }
      case 'startParty': {
        if(!plan||plan.host!=='player')return 'There is no such meal.';
        if(plan.day!==s.absoluteDay)return 'That meal is not today.';
        if(plan.meal!==s.phase)return plan.meal<s.phase?'That meal has passed.':`That is for ${PHASES[plan.meal].meal.toLowerCase()}.`;
        if(s.location!==plan.place)return plan.place==='home'?'Your guests are coming to your cottage.':'Your guests are coming to the tavern.';
        if(plan.place==='tavern')return plan.reserved?null:'You did not reserve a table.';
        return s.pantry+dishCount(s)<plan.guests.length+1?`You need ${plan.guests.length+1} meals in the pantry or cooked.`:null;
      }
      case 'partyTalk': {
        if(!s.party)return 'You are not at a meal.';
        const now=s.parties.find(p=>p.id===s.party.id);
        if(typeof action.person!=='string'||!now.guests.includes(action.person))return 'They are not at the table.';
        if(s.party.talked.includes(action.person))return 'You have already talked.';
        return Number.isInteger(action.question)&&action.question>=0&&action.question<PARTY_QUESTIONS.length?null:'Choose a question.';
      }
      case 'endParty': return s.party?null:'You are not at a meal.';
      case 'attendParty': {
        if(!plan||plan.host==='player')return 'There is no such invitation.';
        if(plan.day!==s.absoluteDay)return 'That meal is not today.';
        if(plan.meal!==s.phase)return plan.meal<s.phase?'That meal has passed.':`That is for ${PHASES[plan.meal].meal.toLowerCase()}.`;
        if(s.location!==plan.place)return `The meal is at ${VISITABLE[plan.place]}.`;
        if(action.gift!==undefined&&!(typeof action.gift==='string'&&hasOwn(ITEMS,action.gift)&&s.inventory[action.gift]>0))return 'You are not carrying that.';
        return null;
      }
      // Cooking (0.12, creator D-107): the thing goes on the board and the knife cuts it; a recipe is cooked with its tool.
      case 'cut': {
        if(s.location!=='home')return 'Your kitchen is at home.';
        if(typeof action.item!=='string'||!hasOwn(CUTS,action.item))return 'That is not cut on the board.';
        for(const tool of [KITCHEN.board,KITCHEN.knife])if(!s.inventory[tool])return `You need a ${ITEMS[tool].name.toLowerCase()}.`;
        if(!s.inventory[action.item])return `No ${ITEMS[action.item].name.toLowerCase()}.`;
        if(s.inventory[CUTS[action.item].item]>=Number.MAX_SAFE_INTEGER)return 'Inventory is full.';
        return s.energy<KITCHEN.cutCost?'Not enough energy.':null;
      }
      case 'cook': {
        if(s.location!=='home')return 'Your kitchen is at home.';
        if(typeof action.recipe!=='string'||!hasOwn(COOKBOOK,action.recipe))return 'That is not in the cookbook.';
        const r=COOKBOOK[action.recipe],tools=[KITCHEN.tools[r.tool].item,...(r.tool==='board'?[KITCHEN.knife]:[])];
        for(const tool of tools)if(!s.inventory[tool])return `You need a ${ITEMS[tool].name.toLowerCase()}.`;
        const missing=r.needs.find(id=>!s.inventory[id]);
        if(missing)return `No ${ITEMS[missing].name.toLowerCase()}.`;
        if(s.inventory[action.recipe]>Number.MAX_SAFE_INTEGER-KITCHEN.serves)return 'Inventory is full.';
        return s.energy<KITCHEN.cookCost?'Not enough energy.':null;
      }
      case 'meal':
        if(s.phase>2) return 'You have eaten all three meals today.';
        if(action.source==='pantry') return s.location!=='home'?'Eat at home first.':s.pantry===0?'The pantry is empty. Your parents will share a meal.':null;
        if(action.source==='parents') return s.location==='parents'?null:'Visit your parents to eat with them.';
        if(action.source==='dish') return typeof action.item!=='string'||!DISHES.includes(action.item)?'That is not a cooked dish.':s.location!=='home'?'Eat at home first.':s.inventory[action.item]?null:'You have none of that dish.';
        return 'Unknown meal source.';
      case 'nightfall': return s.phase!==3?'You can settle into the rocking chair after dinner.':s.location!=='home'?'Return home to your rocking chair.':null;
      // Creator (after 0.9): the bed can end the day at any time. What is skipped is skipped, missed meals included.
      case 'sleep': return s.location!=='home'?'Return home to sleep in your bed.':null;
      case 'pet': return typeof action.animal!=='string'||!hasOwn(PETS,action.animal)?'There is no such animal.':placeOf(s.location)!==PETS[action.animal].place?'That animal is not here.':null;
      default: return 'Unknown action.';
    }
  }
  function apply(s, action) {
    const reason=available(s,action);
    if(reason) return {ok:false,state:s,message:reason};
    const n=clone(s); let message,plan;
    switch(action.type) {
      case 'travel': n.location=action.to; if(!n.visited.includes(n.location))n.visited.push(n.location); message=`You arrive at ${n.location==='home'?'your cottage':hasOwn(VISITABLE,n.location)?VISITABLE[n.location]:n.location==='town'?'the market square':'the '+LOCATIONS[n.location].name.toLowerCase()}.`; break;
      case 'activity': { const a=ACTIVITIES[action.id]; let met='';
        // 0.8: in a dangerous place each thing you do may bring an encounter with one of the animals near today.
        const near=creaturesAt(n);if(dangerous(n))n.roamed++;
        if(near.length&&roll(n.seed,n.absoluteDay,5000+n.roamed)<CREATURES.chance){
          const c=ANIMALS[near[Math.floor(roll(n.seed,n.absoluteDay,5500+n.roamed)*near.length)].animal];
          if(c.hostile&&!n.senses.includes('repel')){n.energy=Math.max(0,n.energy-CREATURES.energy);n.location='home';message=`A ${c.name} comes at you out of the ${n.phase===4?'dark':'brush'}. You run and do not stop until you reach your cottage.`;break;}
          met=c.hostile?` A ${c.name} catches the smell of the repelling potion and turns away.`:` A ${c.name} watches you for a moment and moves off.`;
        }
        n.energy-=a.cost; if(a.once&&!n.completed.includes(action.id))n.completed.push(action.id); message=a.result;
        if(action.id==='tidy'){if(n.mess>0)message='You sweep up the scraps and the tracked-in dirt and put the cottage in order.';n.mess=0;}
        if(action.id==='observe')message+=' '+(fishRising(n)?FISH.rising:FISH.quiet);
        if(action.id==='forage'){const wild=wildNow(n.absoluteDay);n.foraged++;
          if(!wild.length)message='The path is bare. Nothing is growing at this time of year.';
          else{const found=wild[Math.floor(roll(n.seed,n.absoluteDay,1000+n.foraged)*wild.length)],rain=n.weather==='rain',sight=n.senses.includes('sight'),q=(rain?WEATHER.rainForage:1)+(sight?POTIONS.sightPotion.forage:0);
            n.inventory[found]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[found]+q);message=`You gather ${q} ${ITEMS[found].name.toLowerCase()} growing wild.`+(rain?' The rain has brought up fresh growth.':'')+(sight?' Your sharpened eyes pick out an extra handful.':'');}
          if(n.quests.mitzie===1&&n.heard.some(key=>key.startsWith('mitzie:1:'))&&n.phase===4&&moonPhase(n.absoluteDay).day===0){n.quests.mitzie=2;message+=' Something moves in the dark off the path. You follow the sound, but you are not fast enough and find nothing.';}
        }
        else if(a.item)n.inventory[a.item]+=a.quantity||1;
        if(action.id==='venture'){n.ventures++;n.bushMisses++;if(n.bushMisses>=WILD.guarantee||roll(n.seed,n.absoluteDay,4000+n.ventures)<WILD.chance){n.bush=true;n.bushMisses=0;message='Among the thickets you find a low, prickly bush with a sharp smell. This is the kind the bear will not pass.';}}
        if(action.id==='pan'&&n.senses.includes('touch')&&roll(n.seed,n.absoluteDay,3000+n.log.length)<POTIONS.touchPotion.chance&&n.inventory.dust<Number.MAX_SAFE_INTEGER){n.inventory.dust++;message+=' Your steady hands catch a little extra.';}
        message+=met;break; }
      case 'fish': {const size=fishPool(n)[action.spot],bait=ITEMS[action.bait].name.toLowerCase(),fish=fishAt(n,action.spot);n.inventory[action.bait]--;n.energy-=FISHING.cost;
        if(FISHING.bait[action.bait]===size){n.fished.push(action.spot);n.inventory[fish]++;message=`You bait the hook with ${bait} and cast. The ${size} fish takes it, and you land ${fish==='eel'?'an':'a'} ${ITEMS[fish].name.toLowerCase()}.`;}
        else message=`You bait the hook with ${bait} and cast. The ${size} fish does not bite, and the bait is gone.`;break;}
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
      case 'process': {const p=PROCESSES[action.process],out=p.outputs[action.item];n.inventory[action.item]--;n.energy-=p.cost;n.mess=Math.min(MESS.max,n.mess+MESS.process);
        if(p.overnight){n.rack[action.item]++;message=`You hang ${ITEMS[action.item].name.toLowerCase()} on the drying rack. They will be ready in the morning.`;}
        else{n.inventory[out]++;message=`You grind the ${ITEMS[action.item].name.toLowerCase()} into ${ITEMS[out].name.toLowerCase()}.`;}break;}
      case 'brew': {const list=action.ingredients,key=pairKey(...list),r=brewResult(...list);for(const id of list)n.inventory[id]--;n.energy-=BREW.cost;n.mess=Math.min(MESS.max,n.mess+MESS.brew);
        if(!r){const first=!n.failures.includes(key);if(first)n.failures.push(key);message='The brew turns murky and has to be thrown out. '+hintText(...list)+(first?' You note it in the family book.':'');}
        else{const first=!n.recipes.includes(key);if(first)n.recipes.push(key);n.inventory[r.potion]++;message=`You brew ${ITEMS[r.potion].name.toLowerCase()}.`+(first?` All three ingredients share the ${PROPERTIES[r.property].name.toLowerCase()} property. You record the recipe in the family book.`:'');}break;}
      case 'usePotion': {const p=POTIONS[action.item];n.inventory[action.item]--;
        if(p.use==='garden'){n.garden.tonic=true;message='You pour growth tonic over the beds. Tended plants will grow faster tonight.';}
        else if(p.use==='scout')message=scoutReport(n);
        else if(p.use==='health'){n.health=Math.min(MAX_HEALTH,n.health+p.health);message='You drink the healing potion and feel the hurt ease.';}
        else if(p.use==='sense'){n.senses.push(p.sense);message=`You drink the ${ITEMS[action.item].name.toLowerCase()}. It will last until you sleep.`;}
        else if(p.use==='hint'){const choices=hintChoices(n),h=choices[Math.floor(roll(n.seed,n.absoluteDay,2000+n.hints.length)*choices.length)],[id,prop]=h.split(':');n.hints.push(h);message=`You drink the scent potion and breathe in. The ${ITEMS[id].name.toLowerCase()} smell ${PROPERTIES[prop].name.toLowerCase()}. You note it in the family book.`;}
        else{n.draughtTaken=true;n.energy=Math.min(MAX_ENERGY,n.energy+p.energy);message='You drink the warming draught. Heat spreads through your chest and your tiredness eases.';}break;}
      case 'buyFurniture': if(action.item==='table'){n.money-=PARTY.bigTable;n.table='big';message=`${PEOPLE[PARTY.builder].name} builds you a big table. It seats ${PARTY.bigSeats} if you have the chairs.`;}else{n.money-=PARTY.chair;n.chairs++;message=`${PEOPLE[PARTY.builder].name} makes you a chair. You have ${n.chairs}.`;}break;
      case 'invite': {n.parties.push({id:n.partyCount,host:'player',guests:[...action.guests],day:action.day,meal:action.meal,place:action.place,reserved:false});n.partyCount++;n.parties.sort((x,y)=>x.id-y.id);
        message=`You address an invitation to ${nameList(action.guests)} for ${PHASES[action.meal].meal.toLowerCase()} on ${calendar(action.day).weekday} at ${action.place==='home'?'your cottage':'the tavern'}, and drop it in the mailbox.`+(action.place==='tavern'?' The tavern needs a reservation before the day.':'');break;}
      case 'reserve': n.money-=tavernCost(plan=n.parties.find(p=>p.id===action.id));plan.reserved=true;message=`You reserve a table for ${plan.guests.length+1} and pay ${coins(tavernCost(plan))}.`;break;
      case 'startParty': {plan=n.parties.find(p=>p.id===action.id);
        // Cooked dishes go on the table first and pantry meals make up the rest (stand-in).
        if(plan.place==='home'){let left=plan.guests.length+1;for(const id of DISHES){const take=Math.min(left,n.inventory[id]);n.inventory[id]-=take;left-=take;}n.pantry-=left;}n.party={id:plan.id,talked:[]};
        message=`${nameList(plan.guests)} ${plan.guests.length===1?'arrives':'arrive'}, and you sit down to ${PHASES[plan.meal].meal.toLowerCase()}. The day waits while you are at the table.`;break;}
      case 'partyTalk': {plan=n.parties.find(p=>p.id===n.party.id);const id=action.person,name=PEOPLE[id].name,q=PARTY_QUESTIONS[action.question];n.party.talked.push(id);if(!n.talked.includes(id))n.talked.push(id);
        message=`You ask ${name} ${q.ask}, and ${name} ${q.answer}. ${name} asks ${GUEST_QUESTIONS[(n.absoluteDay+plan.guests.indexOf(id))%GUEST_QUESTIONS.length]}, and you answer.`;
        if(id==='tobias'&&n.quests.love===2){n.quests.love=3;n.heard.push('love:2:tobias');n.orders=n.orders.filter(o=>!isLove(o));message+=' '+QUEST_LINES['love:2:tobias']+' You take his order out of the box unpaid.';}
        break;}
      case 'endParty': {plan=n.parties.find(p=>p.id===n.party.id);const parts=[];
        // Success (creator): the right meal for each guest and a talk with each. Until likes and dislikes exist every meal is the right one.
        const untidy=plan.place==='home'?guestPenalty(n):0;
        for(const id of plan.guests){const gain=(n.party.talked.includes(id)?PARTY.full:PARTY.half)-untidy;n.relationships[id]=Math.max(0,n.relationships[id]+gain);parts.push(`${PEOPLE[id].name} ${gain<0?'−'+(-gain):'+'+gain}`);}
        n.parties=n.parties.filter(p=>p!==plan);n.party=null;n.phase++;n.energy=MAX_ENERGY;message=`The meal ends and your guests go home. Friendship: ${parts.join(', ')}.${untidy?' They noticed the state of the cottage.':''} Energy restored.`;break;}
      case 'attendParty': {plan=n.parties.find(p=>p.id===action.id);const gain=action.gift?PARTY.full:PARTY.half;if(action.gift)n.inventory[action.gift]--;for(const id of plan.guests)n.relationships[id]+=gain;
        n.parties=n.parties.filter(p=>p!==plan);if(n.quests.dinner===1)n.quests.dinner=2;const meal=PHASES[n.phase].meal.toLowerCase();n.phase++;n.energy=MAX_ENERGY;
        message=(action.gift?`You hand over ${ITEMS[action.gift].name.toLowerCase()} as a gift and sit down to ${meal}`:`You arrive empty-handed and sit down to ${meal}`)+` with ${nameList(plan.guests)}. Friendship +${gain} with each. Energy restored.`;break;}
      case 'acceptOrder': {const o=n.orders.find(o=>o.id===action.id);o.status='accepted';message=`You accept ${customerName(o)}’s request for ${o.quantity} ${ITEMS[o.item].name.toLowerCase()}.`;break;}
      case 'declineOrder': {const o=n.orders.find(o=>o.id===action.id);n.orders=n.orders.filter(x=>x!==o);message=`You set aside ${customerName(o)}’s request.`;break;}
      case 'fulfillOrder': {const o=n.orders.find(o=>o.id===action.id);n.inventory[o.item]-=o.quantity;n.money+=o.reward;o.status='fulfilled';if(o.customer==='farmFamily'&&o.item==='calmingTea'&&n.quests.mitzie===0)n.quests.mitzie=1;for(const id of CUSTOMERS[o.customer].people||[])n.relationships[id]+=orderFriendship(o);
        const done=n.orders.filter(x=>x.status==='fulfilled');if(done.length>ORDERS.history)n.orders=n.orders.filter(x=>x!==done[0]);
        message=`You set out ${o.quantity} ${ITEMS[o.item].name.toLowerCase()} for ${customerName(o)} and collect ${coins(o.reward)}.`;break;}
      case 'buy': {if(!hasOwn(SHOP,action.item)){const stock=stockOf(action.item,n.location);n.money-=ITEMS[action.item].value;n.inventory[action.item]++;message=`You buy ${unitName(action.item)} from ${PEOPLE[stock.seller].name} for ${coins(ITEMS[action.item].value)}.`;break;}
        const g=SHOP[action.item];n.money-=g.price;if(g.pantry)n.pantry++;else n.inventory[action.item]++;message=`You buy ${g.pantry?'a pantry meal':g.name.toLowerCase()} for ${coins(g.price)}.`;break;}
      case 'cut': {const c=CUTS[action.item];n.inventory[action.item]--;n.inventory[c.item]++;n.energy-=KITCHEN.cutCost;message=`You lay ${ITEMS[action.item].name.toLowerCase()} on the board and take the knife to ${action.item==='chicken'||action.item==='goose'||action.item==='cabbage'?'it':'them'}: ${c.name.toLowerCase()}.`;break;}
      case 'cook': {const r=COOKBOOK[action.recipe];for(const id of r.needs)n.inventory[id]--;n.inventory[action.recipe]+=KITCHEN.serves;n.energy-=KITCHEN.cookCost;message=`You ${KITCHEN.tools[r.tool].verb} ${r.name.toLowerCase()}. It makes ${KITCHEN.serves} meals.`;break;}
      case 'meal': { const meal=PHASES[n.phase].meal; if(action.source==='pantry')n.pantry--; if(action.source==='dish')n.inventory[action.item]--; n.phase++; n.energy=MAX_ENERGY; message=action.source==='dish'?`You eat ${ITEMS[action.item].name.toLowerCase()} for ${meal.toLowerCase()}. Energy restored.`:action.source==='parents'?`You share ${meal.toLowerCase()} with your parents. There is always room for you at their table. Energy restored.`:`You eat ${meal.toLowerCase()} at home. Energy restored.`; break; }
      case 'sell': {const who=PEOPLE[SELL.buyer].name;let line=n.sales.find(l=>l.item===action.item);if(!line){line={item:action.item,quantity:0,coins:0};n.sales.push(line);}
        n.inventory[action.item]-=action.quantity;line.quantity+=action.quantity;line.coins=dellPays(action.item,line.quantity);
        message=`${who} takes ${action.quantity} × ${ITEMS[action.item].name.toLowerCase()}. He will post his receipt tomorrow, with ${coins(linesTotal(n.sales))} for today’s lot.`;break;}
      case 'pet': message=PETS[action.animal].line; break;
      case 'nightfall': n.phase=4; message='You settle into the rocking chair. The last trace of twilight fades and the stars come into view.'; break;
      case 'sleep': {const deaths=updateGarden(n); let dried=0; for(const [id,count] of Object.entries(n.rack)){const out=PROCESSES.dry.outputs[id];n.inventory[out]=Math.min(Number.MAX_SAFE_INTEGER,n.inventory[out]+count);dried+=count;n.rack[id]=0;} let wrecked=0; if(n.weather==='storm'&&n.greenhouse!=='built')n.garden.plots.forEach((plot,i)=>{if(plot&&!plot.dead&&roll(n.seed,n.absoluteDay,100+i)<WEATHER.stormDamage){n.garden.plots[i]=null;wrecked++;}});
        let missed=0;for(const p of n.parties.filter(p=>p.day<=n.absoluteDay)){missed++;for(const id of p.guests)n.relationships[id]=Math.max(0,n.relationships[id]-PARTY.missed);if(p.host!=='player'&&n.quests.dinner===1)n.quests.dinner=2;}n.parties=n.parties.filter(p=>p.day>n.absoluteDay);n.roamed=0;
        n.draughtTaken=false; n.absoluteDay++; let paid=0; if(n.sales.length){paid=linesTotal(n.sales);n.money+=paid;n.receipt={day:n.absoluteDay,lines:n.sales,total:paid};n.sales=[];} let arrived=boxCount(n)<ORDERS.capacity; if(arrived)addOrder(n); n.phase=0; const early=s.phase<4; if(weatherFor(n.seed,n.absoluteDay)==='rain'||weatherFor(n.seed,n.absoluteDay)==='storm')n.mess=Math.min(MESS.max,n.mess+MESS.rain); n.energy=MAX_ENERGY-n.mess*MESS.wakeEnergy; for(const id of Object.keys(PEOPLE))if(!n.talked.includes(id))n.relationships[id]=Math.max(0,n.relationships[id]-FRIENDSHIP.decay); n.talked=[]; n.foraged=0; n.fished=[]; n.senses=[];
        const offer=wrecked>0&&n.greenhouse==='none'; if(offer)n.greenhouse='offered';
        if(n.quests.mitzie>=1&&n.quests.love===0){n.quests.love=1;addLoveOrder(n);arrived=true;}
        // Creator rule (0.8): once the bush is planted the player is invited to a meal. The hosts, the day and the meal are stand-ins.
        let asked='';if(n.quests.mitzie===4&&n.quests.dinner===0){let day=n.absoluteDay+PARTY.notice;while(n.parties.some(p=>p.day===day&&p.meal===2))day++;n.parties.push({id:n.partyCount,host:'asher',guests:['asher','fran','mitzie'],day,meal:2,place:'farm',reserved:false});n.partyCount++;n.quests.dinner=1;asked=` An invitation has come from Asher and Fran: dinner at the farm on ${calendar(day).weekday}. It is polite to bring a gift.`;}
        n.log=[]; // Creator rule (0.5.2): the journal clears on sleep, so it holds the current day only.
        // Today's weather is settled on waking. Rain counts as the day's watering; rain and mist top up the garden's Dust reserve.
        n.weather=weatherFor(n.seed,n.absoluteDay); n.completed=n.weather==='rain'?['water']:[];
        if(n.weather==='rain'||n.weather==='mist')n.garden.dust=Math.min(GARDEN.dustDays,n.garden.dust+WEATHER.dustGain);
        const sky={clear:'',rain:' Rain is falling. It waters the beds and adds to the garden’s Dust reserve.',mist:' Mist hangs over the garden and adds to its Dust reserve.',storm:' A storm is blowing in. Unprotected plants may not survive the night.'}[n.weather]+(moonPhase(n.absoluteDay).full?' The moon will be full tonight.':''); message=(early?'You go to bed early and let the rest of the day go. You wake to a new day.':'You sleep soundly and wake to a new day.')+(n.mess>0?` The cottage is ${messWord(n).toLowerCase()}, and you wake a little less rested.`:'')+(dried?' The herbs on the drying rack are ready.':'')+(arrived?' There is a new request in the order box.':'')+(paid?` ${PEOPLE[SELL.buyer].name}’s receipt has come by post with ${coins(paid)}.`:'')+(deaths?` ${deaths} garden plant${deaths===1?' has':'s have'} died from neglect.`:'')+(wrecked?` The storm destroyed ${wrecked} garden plant${wrecked===1?'':'s'}.`:'')+(offer?` ${PEOPLE[GREENHOUSE.builder].name} the carpenter sends word that he could build you a greenhouse for ${coins(GREENHOUSE.price)}.`:'')+(missed?` You missed ${missed===1?'a meal you had planned':missed+' meals you had planned'}, and the others at the table think less of you for it.`:'')+asked+sky.replace('Unprotected plants may not survive the night.',n.greenhouse==='built'?'The greenhouse will keep your plants safe.':'Unprotected plants may not survive the night.'); break;}
    }
    n.log.unshift({day:n.absoluteDay,phase:n.phase,text:message}); n.log=n.log.slice(0,LOG_LIMIT);
    return {ok:true,state:n,message};
  }
  return {ITEM_TYPES,ITEM_SHAPES,ITEM_SOURCES,GOODS_13,GOODS_14,UNNAMED_MARKUP,STOCK,stockOf,stockAt,inStock,unitName,LIVESTOCK,SELL,dellPays,dellHere,coins,HERBS,GROUND_HERBS,GOODS_15,GOODS_17,PAIR_UNNAMED,BREW_SIZE,brewHint,hintText,FORAGE,TEST_HERBS,TEST_TACKLE,OLD_UNNAMED,RETIRED_PLANTS,BREWABLE,RECIPES,UNNAMED,NAMED_RECIPES,MESS,messWord,guestPenalty,PETS,FISH,fishRising,FISHING,fishPool,fishLeft,FLOWERS,HERB_PLANTS,GOODS_18,GOODS_19,CUTS,KITCHEN,COOKBOOK,DISHES,dishCount,uncut,fishAt,TEST_KITCHEN,TEST_LARDER,LARDER,tasksLeft,EXITS,exitsFrom,allVisited,ROOMS,FURNISHINGS,roomOf,roomItems,PARTY,PARTY_QUESTIONS,ANIMALS,CREATURES,LOVE_ORDER,isLove,boxCount,homeSeats,tavernCost,canInvite,creaturesAt,dangerous,nameList,VERSION,MAX_ENERGY,MAX_HEALTH,PHASES,LOCATIONS,ACTIVITIES,ITEMS,GARDEN,PLANTS,EQUIPMENT,PROPERTIES,INGREDIENTS,PROCESSES,BREW,POTIONS,INHERITED_RECIPES,CUSTOMERS,FIRST_ORDER,orderNote,WILD,MITZIE_FACTS,PRICES,ORDERS,ORDER_ROTATION,SHOP,pendingOrders,WEATHERS,WEATHER,MOON,PEOPLE,FRIENDSHIP,PLACES,QUEST_LINES,QUEST_NOTES,GREENHOUSE,hintChoices,placeRoute,placeOf,peopleAt,isLocation,locationInfo,VISITABLE,readyPlots,ingredientDifficulty,potionDifficulty,orderFriendship,weatherFor,moonPhase,pairKey,brewResult,knownProperties,plotStatus,inSeason,initialState,calendar,validState,loadState,available,apply};
});
