# Dependency chart

**Status:** plan, 2026-12-30. It shows what has to exist before each part of the creator's 2026-12-30 list can be built. Tasks and questions are defined in `docs/task-breakdown.md`.

## 1. Systems

Picture: `docs/charts/dependency-systems.png` (also `.svg`). Grey is built. Blue is groundwork. Green is a new system. Orange is the goal the creator started from: guest likes and dislikes.

An arrow means "is needed by".

```mermaid
flowchart TB
  classDef done fill:#e6e6e6,stroke:#777,color:#222
  classDef base fill:#dcebf7,stroke:#2e6da4,color:#222
  classDef sys fill:#e3f1df,stroke:#3c763d,color:#222
  classDef goal fill:#fde9c9,stroke:#b9770e,color:#222

  BUILT[Built in 0.8: map, garden, potions, shops, parties, creature encounters]:::done
  RES([Research: settlement life, prices, food, animals, crafts]):::base
  SCN[Scenes: pictures, things to click, exits]:::base
  ITM[Item records and prices]:::base
  STA[Stats and skills]:::base

  COT[Cottage rooms]:::sys
  STO[Storage: places to put things]:::sys
  SHP[Shop stock: salt, flour, pots, hooks, seeds]:::sys
  FRM[Farm livestock: eggs, milk, honey, meat]:::sys
  TWN[Town growth: smith, tanner, hunter, woodcutter, baker]:::sys
  COU[Dell the courier and the east town]:::sys
  FSH[Fishing]:::sys
  FLW[Flowers]:::sys
  MIN[Mining and gems]:::sys
  KIT[Kitchen tools and tool screens]:::sys
  REC[Recipes and dishes]:::sys
  CMB[Combat]:::sys
  VAL[Animal values by part]:::sys
  FLD[Field dressing]:::sys
  TRD[Selling and processing: hunter, tanner, butcher, furrier]:::sys
  UPG[Housing upgrades]:::sys
  HYG[Bathing and hygiene goods]:::sys

  GFT[Gifts]:::goal
  LIK[Guest likes and dislikes]:::goal
  PTY[Dinner parties, second version]:::goal

  BUILT --> SCN & ITM
  RES --> ITM & TWN & VAL & REC
  SCN --> COT & FSH & CMB & KIT & MIN
  ITM --> STO & SHP & FRM & VAL & COU
  COT --> STO & KIT
  SHP --> FSH & FLW
  TWN --> TRD & MIN & COU
  STA --> CMB & FLD & MIN
  CMB --> FLD
  VAL --> FLD --> TRD
  COU --> TRD
  FRM --> REC
  FSH --> REC
  FLD --> REC
  KIT --> REC
  STO --> UPG
  UPG --> HYG
  FLW --> GFT
  MIN --> GFT
  TRD --> GFT
  REC --> LIK
  GFT --> LIK
  LIK --> PTY
```

## 2. The same thing in words

Read each line as "to build the left side, the right side must exist first".

| To build | First needs |
|---|---|
| Guest likes and dislikes | Dishes to like, gifts to like |
| Dishes | Recipes, kitchen tools, ingredients |
| Ingredients | Farm livestock (eggs, milk, honey, meat), fishing, field dressing, shop stock (salt, flour), the garden |
| Kitchen tools and their screens | Cottage rooms, scenes, item records |
| Gifts | Flowers, gems, furs and leather goods, dishes |
| Flowers | Seeds in the shop, the garden (built) |
| Gems | Mining, a pick from the smith, the mining area reachable |
| Furs and leather goods | Field dressing, the tanner, the courier and the east town's furrier |
| Fishing | The river bank scene, a rod, hooks and bait |
| Field dressing | Combat, a field dressing skill, a knife, each animal's value by part |
| Combat | The encounter screen, stats, creature encounters (built) |
| Animal values by part | Item records, the price yardstick, research on yields |
| Selling whole or in parts | The hunter, the tanner, the courier, animal values |
| The courier | Item records, prices, trip days |
| Smith, tanner, hunter, woodcutter, baker | The creator's yes on town size, a roll of new people, new buildings |
| Storage | Item records, cottage rooms |
| Housing upgrades | Storage, prices, the carpenter (built) |
| Bathing | Hot springs reachable, a tub as an upgrade |
| Every picture | The scene system, an accepted style, a prompt that matches the build |

Two things sit under everything else: the scene system and item records. That is why they are milestones 0.9 and 0.10.

## 3. Tasks

Picture: `docs/charts/dependency-tasks.png` (also `.svg`). Orange hexagons are questions for the creator, blue are research tasks, green are build tasks grouped by milestone.

```mermaid
flowchart LR
  classDef q fill:#fde9c9,stroke:#b9770e,color:#222
  classDef r fill:#dcebf7,stroke:#2e6da4,color:#222
  classDef t fill:#e3f1df,stroke:#3c763d,color:#222
  classDef done fill:#e6e6e6,stroke:#777,color:#222

  subgraph BUILT[Built in 0.8]
    B1[Map, places, people]:::done
    B2[Garden, herbs, potions]:::done
    B3[Dinner parties]:::done
    B4[Creature encounters]:::done
  end

  subgraph ASK[Creator answers]
    Q01{{Q-01 town size and trades}}:::q
    Q03{{Q-03 map travel}}:::q
    Q04{{Q-04 period, lynx, chamois}}:::q
    Q05{{Q-05 Health or Energy}}:::q
    Q06{{Q-06 combat moves}}:::q
    Q07{{Q-07 coin = farthing}}:::q
    Q10{{Q-10 spoiling, carry limit}}:::q
  end

  subgraph RES[Research]
    R01([R-01 settlement life]):::r
    R02([R-02 missing prices]):::r
    R03([R-03 food and dishes]):::r
    R04([R-04 animal yields]):::r
    R05([R-05 hygiene]):::r
    R06([R-06 craft chains]):::r
    R07([R-07 fishing]):::r
    R08([R-08 mining, gems]):::r
    R09([R-09 flowers]):::r
    R10([R-10 building looks]):::r
    R11([R-11 carriers]):::r
  end

  subgraph M09[0.9 Scenes]
    T53[T-53 scene renderer]:::t
    T54[T-54 exits and lane]:::t
    T55[T-55 cottage rooms]:::t
    T56[T-56 picture loading]:::t
    T57[T-57 three test pictures]:::t
  end
  subgraph M10[0.10 Items and prices]
    T59[T-59 item records]:::t
    T60[T-60 storage]:::t
    T61[T-61 price pass]:::t
    T62[T-62 shop stock]:::t
    T63[T-63 farm livestock and goods]:::t
  end
  subgraph M11[0.11 Fishing and flowers]
    T67[T-67 fishing]:::t
    T68[T-68 flowers]:::t
  end
  subgraph M12[0.12 Cooking]
    T70[T-70 kitchen tool screens]:::t
    T71[T-71 recipes and dishes]:::t
    T72[T-72 churn, press, salting]:::t
  end
  subgraph M13[0.13 Likes and parties]
    T74[T-74 roll likes and dislikes]:::t
    T75[T-75 chit chat reveals]:::t
    T76[T-76 party v2 and gifts]:::t
    T77[T-77 taste potion bonus]:::t
  end
  subgraph M14[0.14 Town growth]
    T64[T-64 new people and buildings]:::t
    T65[T-65 forge and tools]:::t
    T66[T-66 Dell the courier]:::t
  end
  subgraph M15[0.15 Stats and combat]
    T73[T-73 stats and skills]:::t
    T78[T-78 encounter screen]:::t
    T79[T-79 combat]:::t
    T80[T-80 rescue]:::t
  end
  subgraph M16[0.16 Harvest and trades]
    T81[T-81 carcass and parts values]:::t
    T82[T-82 field dressing]:::t
    T83[T-83 hunter]:::t
    T84[T-84 tanner]:::t
    T85[T-85 courier jobs east]:::t
    T86[T-86 meat in the kitchen]:::t
    T87[T-87 animal parts in potions]:::t
  end
  subgraph M17[0.17 Home, health, mining]
    T88[T-88 housing upgrades]:::t
    T89[T-89 hot springs and bathing]:::t
    T90[T-90 soap and tooth powder]:::t
    T69[T-69 mining and gems]:::t
    T58[T-58 remaining pictures]:::t
  end

  B1 --> T53
  T53 --> T54 & T55 & T56 & T78 & T67
  Q03 --> T54
  T56 --> T57 --> T58
  R10 --> T58
  B2 --> T59
  T59 --> T60 & T61 & T62 & T63 & T65 & T66 & T68 & T70 & T81
  T55 --> T60 & T70
  Q10 --> T60
  R02 --> T61
  Q07 --> T61
  T61 --> T62 & T63 & T66 & T81 & T88
  T62 --> T67 & T68
  R07 --> T67
  R09 --> T68
  T70 --> T71 --> T72
  T63 --> T71
  R03 --> T71
  T71 --> T74 & T86
  T68 --> T74
  T74 --> T75 & T76
  B3 --> T76 --> T77
  Q01 --> T64
  R01 --> T64
  T64 --> T65 & T83 & T84
  R06 --> T65 & T84
  R11 --> T66
  Q05 --> T73
  T73 --> T79 & T69
  T78 --> T79
  B4 --> T78
  Q06 --> T79
  T79 --> T80 & T82
  R04 --> T81
  Q04 --> T81
  T81 --> T82 & T83 & T84 & T90
  T82 --> T85 & T86 & T87
  T66 --> T85
  T60 --> T88
  T54 --> T89 & T69
  R05 --> T89 & T90
  T65 --> T69
  R08 --> T69
```

## Added after the charts were drawn (2026-12-30)

The pictures in `docs/charts/` do not show these yet. They come from `docs/creator-notes/notes-after-0.9.md` and are defined in `docs/task-breakdown.md`.

| Task | Needs |
|---|---|
| T-91 list of table information | Q-14, T-64 |
| T-92 table questions with a limit | T-91, Q-13 |
| T-93 record of things learned | T-92, Q-15 |
| T-94 mundane information | T-93, T-95, T-96, Q-16; the fish answer needs T-67 |
| T-95 weather forecast from the almanac | nothing |
| T-96 supply and demand prices | T-61 |
| T-97 secrets and legends | T-91, T-93 |
| T-98 brownie secret | T-97, Q-17, R-12, the creator's steps |
