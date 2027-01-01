import type { WalkthroughStop } from '../types/guide';

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'wt-01-prologue-lux',
    order: 1,
    actId: 'prologue-ch1',
    actLabel: 'Prologue: Lux & Crystal Temple',
    partyBadge: 'Shared',
    guestSlot: 'Elgo (Red Mage, Lv. 7)',
    title: 'Prologue: Checkpoint, Lux & First Crystal Temple Trip',
    versionDelta: {
      mobileGlobal: 'Bundled as the free iOS Prologue (or included upfront on Android) with touch/slide-pad controls and auto-battle.',
      jpFeaturePhone: 'Originally distributed as the free standalone Joshō (Prologue) episode on i-mode / EZweb.',
    },
    summary:
      'Start as four Jobless youths in Lux. Reunite with Aigis at Castle Lux, meet Elgo in Northern Cave and reach the crystal chamber.',
    steps: [
      'Meet Aigis at the Checkpoint, sweep Lux and take Glaive’s hidden route into Castle Lux.',
      'Rest and stock status cures before Northern Cave. Beat Manatoise, then follow Elgo to the temple altar.',
    ],
    routeSections: [
      {
        area: 'Checkpoint',
        details: [
          'After the opening duel, follow the mountains south and talk to the soldier. Aigis joins at the gate. Before entering Lux to the north, optionally move his Bronze Shield, Iron Sword and Bronze Helm to the trio; he leaves briefly once you enter, so re-equip him when he returns.',
        ],
      },
      {
        area: 'Lux homes',
        details: [
          'Follow Diana inside: the pot has Maiden’s Kiss and the back room’s searchable furniture has Silk Robe. Speak to Glaive outside to regroup; check the southeast barrel and the east-room shelf in Glaive’s house for a Potion each; check the lower shelf there for a Tent.',
        ],
      },
      {
        area: 'Lux west and shops',
        details: [
          'Check the pot in the home west of the equipment shop for 100 gil. At Sol’s northwest house search the barrel partly covered by a crate for Leather Hat and the other room’s shelf for Phoenix Down. The barrel by the item shop pond has Eye Drops. Sol’s and Glaive’s beds offer free rest. Save gil by using the shield, sword and helm from the next dungeon instead of buying duplicates; carry Antidotes and keep Diana’s Poisona handy.',
        ],
      },
      {
        area: 'Below Castle Lux',
        details: [
          'Walk up to the guards, then turn back toward the entrance for Glaive to reveal the way in. In chamber 1 take the east fork for Leather Shield, then the west stairs. In chamber 2 take the second north branch for a Tent and the side spur before the stairs for Broadsword and Potion. In chamber 3 pull the west wall chain, clean out the newly opened east cell (Leather Helm, Potion, 100 gil), then take the stairs at the far end. Tarantulas and Wererats can poison; use Poisona or Antidotes.',
        ],
      },
      {
        area: 'Castle Lux',
        details: [
          'Walk between the barrels to enter the castle by a hidden passage, climb to the audience and re-equip Aigis. Search the weapon racks, shelves and containers as you go. On the way out, check the reachable pot in the northwest mages’ room for Antidote. Go up the west staircase to the tower; check the middle pot of the five on the left for Leather Shoes, then the left pot of the east cluster for Potion. Take the north hidden passage to the Eye Drops and 200-gil chests; cross east to the opposite tower and check the right pot for Phoenix Down. Descend to the entrance hall and walk south.',
        ],
      },
      {
        area: 'Northern Cave approach',
        details: [
          'On the way to the northeast cave, catch the white chocobo in the forest to refill MP. Bring Maiden’s Kisses for Gigantoads and Antidotes for Pythons; use Cure before the MP refill if the party is low on HP.',
        ],
      },
      {
        area: 'Northern Cave first passage',
        details: [
          'Speak to the guard, then take the east stair branch for Cotton Cap. Return to the entrance and take the main route past Sacred Candle, down the ladder, then check the south Maiden’s Kiss branch. Climb the eastern steps, detour south for Ether, then go to the next floor.',
        ],
      },
      {
        area: 'Northern Cave lower passage',
        details: [
          'Go north for Dagger; double back for Leather Shoes on the main trail. After the first stairs, take the west branch for Leather Armor before using the next stairs. Save and use a Tent, then approach the two figures. Manatoise counters physicals; defend or pass Potions with Sol and Glaive while the guest casts Blizzara and Diana or Aigis heals.',
        ],
      },
      {
        area: 'Northern Cave exit',
        details: [
          'Elgo joins after Manatoise. Take the south-loop chest for Tent, then go past the exit moogle for Phoenix Down before doubling back to shop and leave. Stock up before the temple: you will not be able to return to Lux for a long stretch once you enter.',
        ],
      },
      {
        area: 'Crystal Temple 1F and 2F',
        details: [
          'From the second hall, loot the west rooms for Antidote and Phoenix Down and the east rooms for Bronze Hauberk and Feathered Cap. Upstairs, take the long side-room corridor for Bronze Helm, the central room for Bronze Armor and the room near the exit for 600 gil. Use Fire on Red Mousse instead of attacking.',
        ],
      },
      {
        area: 'Crystal Temple upper floors',
        details: [
          'On 3F circle the stairs to the Potion room, then go northwest for Pointy Hat and down the side stair for Tent. Use the east stairs to 4F: Rod in the north room, Metal Claw on the second north branch from the westward corridor. Backtrack to the first branch, climb to the save room, then approach the crystal. Let Elgo use Fira until Watchbeast ends this first battle with Soul Despair.',
        ],
      },
    ],
    pickups: [
      {
        id: 'job-jobless',
        name: 'Jobless (Starting Class)',
        location: 'Automatic at Prologue start — starting class able to equip any weapon or armor',
        category: 'job',
      },
    ],
    boss: {
      name: 'Watchbeast',
      hp: '~1,600 HP (Prologue scripted end)',
      weakness: 'Fire',
      threats: 'Soul Despair (drops party to critical HP, ending Prologue battle) and Roar (Stun).',
      strategy: [
        'Use Fire / Fira via Elgo and have Sol, Aigis, and Glaive attack while Diana heals with Cure.',
        'Do not waste rare consumables here — Watchbeast concludes the Prologue once it casts Soul Despair.',
      ],
    },
    inlineEnemies: [],
    storyModeEssential: true,
  },
  {
    id: 'wt-02-ch1-reckoning',
    order: 2,
    actId: 'prologue-ch1',
    actLabel: 'Ch. 1: Reckoning (Tome of Dawn)',
    partyBadge: 'Warriors of Light',
    guestSlot: 'Elgo (Red Mage)',
    title: 'Ch. 1: Harmonia, The World Split & Imperial Warship',
    versionDelta: {
      mobileGlobal: '',
      jpFeaturePhone: 'Originally Tome of Dawn (Akatsuki no Shō); awarded Light’s first 5 Job Points at the end of Chapter 1 under a Job Level 5 cap.',
    },
    highlightCallout: {
      label: 'Before boarding the Warship',
      text: 'Loot Mt. Lux before the altar and finish any Liene backtracking before boarding. Once on the Warship, clear its side rooms before unlocking the aft deck with the key.',
    },
    summary:
      'Cross Mt. Lux with Nacht’s group, then switch back to Sol for the first job unlocks and the siege of Liene.',
    steps: [
      'Board at Harmonia, cross Mt. Lux and win the second Watchbeast fight. Examine the shards after the split to unlock the seven base jobs and Sylph.',
      'Rest in Liene, cross Mt. Liene, and free the prisoners at Castle Liene. Finish the castle sweep and any backtracking before boarding the Warship.',
    ],
    routeSections: [
      {
        area: 'Harmonia',
        details: [
          'Search the northeast house’s left pot for Antidote, then the adjacent house’s outside pot for Potion and inside pot for Tent. The second house west has Phoenix Down in its pot; the next house west has Antidote. In the house north of that, check the fireplace pot and the nearest barrel outside for a Potion each. Board at the dock; speak to the people in the cabin and open the equipment chest. Sarah joins before the climb; put her in the back row and heal or shop with the soldier by the recovery pot.',
        ],
      },
      {
        area: 'Mt. Lux ascent',
        details: [
          'Take the right stairs at the first fork for Iron Bangle, backtrack and follow the west spur past the other stairs for Potion, then take those stairs north. Next screen: left steps for Antidote; at the next fork take the closer branch for Tent, then the other route. Past the second steps, detour west then south for Iron Bow before heading north.',
        ],
      },
      {
        area: 'Mt. Lux descent',
        details: [
          'At the save screen take Leather Shoes nearby, Hi-Potion north and Kenpogi west. On the return loop take the steps to Ether, the east spur to Phoenix Down and the middle descending stairs for Spear. On the last screen take the Iron Shield dead end first, then the other path to the world map and head south to the temple.',
        ],
      },
      {
        area: 'Crystal Temple (Nacht’s route)',
        details: [
          'Use the southeast healing pot. Take the east door upstairs to Iron Helm, then the other route onward. Tap the unlit candle for the south passage to Iron Armor. On the next floor use the down stairs first for Tent and Phoenix Down; come back up and take the west stairs. At the three doors, loot west (Ether), middle then upstairs east (Main Gauche), and east (Headband); save before the altar.',
        ],
      },
      {
        area: 'Watchbeast and Jobs',
        details: [
          'Have Dusk cast Slow and keep a Potion ready for Soul Despair; Alba uses Fire. This time you must finish the fight after recovering. The crystal shatters and splits the world in two — Sol, Aigis, Sarah, and Dusk become the Warriors of Light, while Nacht’s group is separated on the Dark side and you will alternate between both parties in the chapters ahead.',
          'Speak to Elgo, Sarah, Dusk, and Elgo again, then examine each shining shard and talk to Elgo to unlock your first seven Jobs (plus the Sylph summon). Winning battles earns Ability Points (AP) that raise your current Job Level (capped at Job Level 3 for now) and teach new commands and passive skills. Open the Ability menu to equip learned skills into another Job’s Ability Slots so you can mix and match roles — good early picks are Summoner for Sylph’s party heal, Thief Job Level 3 for Flee, and Red Mage Job Level 3 for HP +20%.',
        ],
      },
      {
        area: 'Road to Liene',
        details: [
          'Leave the temple south, loop around the divider walls and head downstairs to the world map. After the bridge scene, take the narrow west/north spur to the Chocobo Forest. Touch the yellow chocobo for the summon; white refills MP. Continue south through the raised Checkpoint gate.',
        ],
      },
      {
        area: 'Liene',
        details: [
          'Use the east steps: the north pot has Antidote and the south pot has Golden Needle. At street level pass under the east arch for Hi-Potion; check the right barrel north of the magic shop for 10 gil. Rest at the inn for the story. Buy Slow, Silence or Poison if you haven’t learned them; stock Echo Grass and Maiden’s Kisses. If you need a weapon upgrade, compare the Iron Sword and Spear first; use the iron gear you just found before buying armor. Leave west around the mountains for Mt. Liene.',
        ],
      },
      {
        area: 'Mt. Liene ascent',
        details: [
          'Speak to the man blocking the path. On the first screen detour east for Potion and then follow the western trail. On the next screen grab Oak Staff to the east; use the north exit for the bridge to Ether and the east exit for the upper trail. Cross west, climb, and take the south spur for Tent before entering the save room. Exit west for the story scene that introduces Fusion Abilities (F-Abilities) and teaches Magic Missile automatically.',
          'How Fusion Abilities work: put both required skills on the same hero (built into their current Job or equipped in an Ability Slot), then use either skill in battle until the combined Fusion Ability triggers and is permanently learned. Once learned, that hero can cast it from the F-Ability command in any Job — try learning Magic Bomb (Cure + Fire) right away by having a Red Mage cast Cure or Fire in battle.',
        ],
      },
      {
        area: 'Mt. Liene descent',
        details: [
          'Take the ladder after the scene. Get Antidote on the east/south spur, then descend the opposite way past Golden Needle. Outside, take the south branch for Metal Rod and circle west for Hi-Potion before the door. At the next ladder go west for Headband, then south to the last screen; take the west/north cul-de-sac for Kenpogi before exiting south. Steal Hi-Potions from Lamias or Lesser Lopros here while healing stock is scarce.',
        ],
      },
      {
        area: 'Castle Liene entry',
        details: [
          'Defeat the gate soldiers. First take the east room for Bard’s Tunic and Tent; use the healing pot and shop. Ignore the locked doors, go upstairs and check the pot right of the throne for Elixir. Use the south exit, climb either stair and enter the side room for Baghknakhs before descending north. Thunder takes out physical-resistant Yellow Jellies; Gargoyles are a good Hi-Potion steal.',
        ],
      },
      {
        area: 'Castle Liene cells',
        details: [
          'Dodge or fight the walking soldiers. Take the south/west rooms (right pot: Phoenix Down), then the east/north spur for Main Gauche. East stairs give Longsword; the door between pillars gives Iron Helm and Iron Armor. Head north and downstairs to save and fight Hell Minion and Butch. Slow both, use Sylph and Magic Bomb; if you kill Butch first, reapply Slow when his owner Hastes himself. Release the gnome and prisoner and take Ether from the prisoner’s pot.',
        ],
      },
      {
        area: 'Castle Liene secret route',
        details: [
          'Backtrack to the entrance hall and follow the soldier through the newly unlocked west door. Optional: lead with Elgo and check the bed twice for a Dirty Magazine (not unique). Scoop water from the pot between two others and immediately water the flowers to open the wall behind the bookcase. Follow the passage, unlock the door south as a shortcut, then go north for the scene and leave. Detour to the northwest Black Chocobo Forest for backtracking or board the nearby Warship.',
        ],
      },
      {
        area: 'Warship upper hold',
        details: [
          'Climb the deck ladder and beat the soldiers. Enter the first door to save and shop with the moogle. Climb from its room; the east room’s right switch reveals Battleaxe and Ether, and the west room has Iron Bangle. Return to the entry side, go north and down the ladder. Take Iron Shield west and Crossbow east; reverse your rows before opening the Crossbow chest, which triggers a back attack, then restore them.',
        ],
      },
      {
        area: 'Warship lower hold',
        details: [
          'The next hall’s northeast room has Iron Armlet and the southeast room has Hi-Potion. Use the southwest room’s switch to unlock the next ladder. Downstairs go left past Phoenix Down and Star Pendant, then east and south for Wizard’s Hat. The west room has a save point. Beat the soldiers in the north room for the Aft Deck Key. The east passage by the earlier patrolling soldier holds Chain Whip and Hi-Potion.',
        ],
      },
      {
        area: 'Warship exit (one visit)',
        details: [
          'Backtrack to the moogle save room once the hold is clear. Unlock the north door with the Aft Deck Key, then beat the deck soldiers. Against the Captain, take out his Battlemage and Phalanx first; use Elgo’s -ra spells or Magic Bomb on the Captain and cure Toad immediately. Save rare supplies when Baugauven follows: that encounter is scripted and cannot be won.',
        ],
      },
    ],
    pickups: [
      { id: 'job-warrior', name: 'Warrior', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-monk', name: 'Monk', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-thief', name: 'Thief', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-red-mage', name: 'Red Mage', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-white-mage', name: 'White Mage', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-black-mage', name: 'Black Mage', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'job-summoner', name: 'Summoner', location: 'Crystal Temple (Base 7 Jobs unlock)', category: 'job' },
      { id: 'eid-sylph', name: 'Sylph (Eidolon)', location: 'Automatic upon unlocking Summoner', category: 'eidolon' },
      { id: 'eid-chocobo', name: 'Chocobo (Eidolon)', location: 'Inspect a yellow Chocobo in any Chocobo Forest', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Watchbeast',
      hp: '~2,200 HP (Ch. 1 true fight)',
      weakness: 'Fire',
      threats: 'Soul Despair (critical HP to all), Roar (Stun).',
      strategy: [
        'Immediately heal everyone out of danger after Soul Despair with Potions and Cure.',
        'Land Slow early and focus Fire / Fira casts while keeping Aigis covering low-HP allies.',
      ],
    },
    inlineEnemies: [],
    storyModeEssential: true,
  },
  {
    id: 'wt-03-ch2-dragoon',
    order: 3,
    actId: 'ch2',
    actLabel: 'Ch. 2: The Dragoon (Light)',
    partyBadge: 'Warriors of Light',
    guestSlot: 'Barbara (Dragoon, Lv. 20)',
    title: 'Ch. 2: A Dragon’s Love — Deist, Ramuh & Highwind Tower',
    versionDelta: {
      mobileGlobal: 'Light’s first 5 Job Points arrive right here at the start of Chapter 2 (+9 JP during this chapter = 14 JP total); per-chapter Job Level caps and Challenge Dungeons are removed.',
      jpFeaturePhone: 'Tome of Light 1: Dragoon; Light received its first 5 JP at the end of Chapter 1, with a Job Level 8 cap and a chapter-locked Challenge Dungeon here.',
    },
    summary:
      'Cross into Deist and bring Barbara to Highwind Tower. The summit unlocks Dragoon; Ramuh’s cave is an optional side trip before the climb.',
    steps: [
      'Get Abel’s Spear in Deist, gather Dragonweed, and cross the valley to Dragon Roost.',
      'Recruit Barbara at Highwind Tower’s entrance. Detour to the Cave of Fulmination for Ramuh if ready, then climb Highwind Tower and defeat Vata.',
    ],
    routeSections: [
      {
        area: 'Braska and job prep',
        details: [
          'How Job Points (JP) work: you begin Chapter 2 with your first 5 JP. Every Job starts capped at Job Level 3, and spending 1 JP permanently raises one Job’s level cap by 1 (up to Job Level 20, costing 17 JP to master a Job). Spent JP cannot be refunded, so invest mainly in Jobs and skills you plan to keep using.',
          'Buy status cures in Braska and wait to replace weak gear until after opening the chests ahead. Search the left house’s shelf for Hi-Potion, the crate in the trees further west for Phoenix Down, the pot above the gear shop for 50 gil, and the crate east of that house for Potion. The Cave to Deist is west of town.',
        ],
      },
      {
        area: 'Cave to Deist descent',
        details: [
          'Grab Hi-Potion near entry, then loop west/south for Silver-spun Robe. At the next split take east for Bandana before going south. In the lower chamber take Phoenix Down to the east, Healing Staff south past the west ladder, and Tent past the second bridge. Return to cross that bridge; take the south Steel Shield detour at the next fork, then head west/south.',
        ],
      },
      {
        area: 'Cave to Deist exit',
        details: [
          'In the last chamber climb the first ladder and take the east/south spur for 1,000 gil. Descend the next ladder for Poison Knuckles, then climb back and loop west/south for Ether. Save and survive the scripted Drake encounter; you can steal a Hi-Potion before it ends. If you run into a rare Chimera on B1F, skip farming it for now — it is much easier to hunt for rare drops in Chapter 4.',
        ],
      },
      {
        area: 'Deist',
        details: [
          'Inspect Abel’s tomb west of the entrance. Cross the bridge and take the first grass underpass south for 300 gil; check the lower house shelf for Potion. At Ricard’s house check pot and spear rack for Antidote and Spear, then speak to him. The underpass to the southeast hides Silver Bangle. Pull the town cave chain for the optional Avenger room (return from Capo if underpowered); the cave’s south exit has a Hi-Potion pot. Check the pot in the house south of the gear shop for Golden Needle and Ebba’s shelf for Drowsy Ring. Say Yes to Ebba for Abel’s Spear.',
        ],
      },
      {
        area: 'Spell and Fusion prep',
        details: [
          'Buy Cura and the -ra spells in Deist before heading northwest; for Magic Bomb 2, put Cura and Fira on the same hero, then use a component spell in battle until it fuses. To carry both spells into other jobs, train Red Mage to Job Level 11 or White Mage and Black Mage to Job Level 7 each. Ordinary Fira, Blizzara, or Sylph work fine until your build is ready. The nearby white chocobo tops up MP.',
        ],
      },
      {
        area: 'Dragonweed Gardens',
        details: [
          'Kill the two Ensigns first so they cannot stack Blizzara on the Lieutenant’s Body Slam. Cross the damaging grass to take the Dragonweed from the center, then return south and head east past Deist for Dragon Valley.',
        ],
      },
      {
        area: 'Dragon Valley',
        details: [
          'Speak to the drake. Take the steps west, then the south branch for Antidote. Next junction south holds Phoenix Down; survive the Drake to the north and take Ether west before leaving east. Grab Hi-Potion south and Bronze Armlet on the southeast spur. Next screen: pass west under the overpass for Slasher, loop north for Chainmail, then take the southwest spur for Echo Grass before the save point. Refuse to leave at the next scene to fight Barbara briefly. Beyond the encounter, take 500 gil west and Dry Ether north before exiting east to Dragon Roost. Ogres and Zuus are Hi-Potion steals.',
        ],
      },
      {
        area: 'Dragon Roost',
        details: [
          'Check the shop barrel for Potion and the house’s pot and spear rack for Antidote and Halberd. Speak to Barbara and follow her to the tower to the north. She joins at the entrance and Abel’s Spear becomes usable; the playable Dragoon job comes after the summit. For Ramuh, leave the tower and go east of the Roost first.',
        ],
      },
      {
        area: 'Cave of Fulmination (optional)',
        details: [
          'From the west loop skip the south door just long enough for Phoenix Down, then enter and circle the wall to Magician’s Hat. Next floor go west past the door for Thunder Rod. Follow the descent to Ether, then Remedy; cross the long bridge for X-Potion and retrace it to the ladder. Thunder Harpies carry Hi-Potions. In the lower corridor take the down ladder for Man-Eater and the east up-ladder for Cat Claws, then return to the upper fork and use the other route to the save room.',
        ],
      },
      {
        area: 'Ramuh',
        details: [
          'Equip HP +20% and put a Drowsy Ring on a vulnerable mage. Thunderbolt hits hard, and Sleep can counter physical attacks. Keep Barbara on Healing Breath when needed, use Sylph or Cura for Judgment Bolt, and attack with non-Lightning spells or Magic Bomb 2 if learned. Talk to the old man past the save room, win and use the escape tile. The forest southeast of the cave has a black chocobo for the return.',
        ],
      },
      {
        area: 'Highwind Tower lower floors',
        details: [
          'Pull the east switch to open the west room; take Silver Hauberk and follow the northeast wall passage to a second switch. Take the north stair, grab the left Hi-Potion, and go outside on the other side. Climb back in; check the east branch for Golden Needle, then take the stairs. Next floor: Greatsword west, Golden Needle east. On the south balcony take Magician’s Robe at the east end before climbing.',
        ],
      },
      {
        area: 'Highwind Tower upper floors',
        details: [
          'Pick up Mage’s Staff on the right and use the south carpet for a hidden save room. Take the north door and follow the spiral past the stairs for Echo Grass. Upstairs, check the west Hi-Potion and east Ether before climbing outside. Inside again take the near route for Trident and the other for Great Bow and the save-room Tent. On the last balcony, take the left/north spur to Elixir before the rooftop.',
        ],
      },
      {
        area: 'Highwind Tower roof',
        details: [
          'Survive the scripted Drake scene, then fight Vata. Use Barbara’s Jump and magic rather than trusting normal attacks against his evasion. Keep two sources of healing ready for Buffet’s Stun and for the combination of Sap and Tornado. Finish the scene to unlock Dragoon, your first Light-exclusive Job. Start one Light hero toward Dragoon Job Level 6 for Healing Breath, which pairs with Monk’s Chakra (Job Level 13) for the party-healing White Wind Fusion Ability.',
        ],
      },
    ],
    pickups: [
      { id: 'job-dragoon', name: 'Dragoon (Light-Exclusive)', location: 'Deist story unlock (Ch. 2)', category: 'job' },
      { id: 'eid-ramuh', name: 'Ramuh (Eidolon)', location: 'Cave of Fulmination boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Vata',
      hp: '~9,300 HP (1st encounter)',
      weakness: 'None',
      threats: 'Buffet (party-wide + Stun), Howling Gale (Sap), Tornado, high evasion.',
      strategy: [
        'Keep Protect and Cura flowing with two reliable healers so Buffet Stun locks never snowball.',
        'Rely on Barbara’s Jump, Magic Bomb 2, and non-Wind physical attacks to bypass Vata’s evasion.',
      ],
    },
    inlineEnemies: ['Ramuh'],
    storyModeEssential: true,
  },
  {
    id: 'wt-04-ch2-ranger',
    order: 4,
    actId: 'ch2',
    actLabel: 'Ch. 2: The Ranger (Dark)',
    partyBadge: 'Warriors of Darkness',
    guestSlot: 'Gramps / Freyr (Ranger, Lv. 15)',
    title: 'Ch. 2: Second Sight — Verde, Alfheim, Titan & Yggdrasil',
    summary:
      'Nacht’s group unlocks the base jobs and sets out for Yggdrasil with Gramps. Ranger unlocks at the end of the chapter.',
    steps: [
      'Unlock the jobs in the Crystal Temple, then sail through the Sunken Ship and cross Mt. Verde. Follow Verde’s route clue through Mazewood to meet Gramps.',
      'Open the cave under Northern Mountain and unlock the Yggdrasil shortcut. Take the optional Titan detour, then return to the top of the tree for Asmodai.',
    ],
    routeSections: [
      {
        area: 'Crystal Temple (Dark)',
        details: [
          'You now control Nacht’s Warriors of Darkness on the Dark side of the split world — their gear, Jobs, and Job Points stay separate from Sol’s party until both groups reunite later. Speak to all three allies, then touch the shards near the north opening for the seven base Jobs, Sylph, and 5 JP. Use the northern save room, descend by the second stair rather than the first, and circle through the west and north rooms to the next stairs. Use the healing pot on the last floor, then go north to the Sunken Ship.',
        ],
      },
      {
        area: 'Sunken Ship',
        details: [
          'Below deck loot west (1,500 gil and Antidote) and east (Ether, Potion, Phoenix Down). Rest in a bed, set up Jobs and turn the wheel to sail. Use physical attacks and healing on the two Blood Suckers; offensive spells can draw Constrict. After landing walk north to Mt. Verde.',
        ],
      },
      {
        area: 'Mt. Verde ascent',
        details: [
          'Spend the ship gil with the entrance moogle on missing defensive gear, healing supplies and spells later in town. Take the left ladder below the first climb for Tent, then climb the other ladder and take the left bridge for Bard’s Tunic. On the next screen pick up Eye Drops, detour up the south ladder for Longsword, cross the bridge and go south for Ether, then take the upward ladder to the summit save point. Gargoyles can supply Hi-Potions via Steal; use Thunder on Yellow Jellies.',
        ],
      },
      {
        area: 'Mt. Verde descent',
        details: [
          'Cross the south bridge and ladder for Oak Staff, then take the northeastern bridges with an east detour for Star Pendant. Take the south bridge onward. At the next fork go east for Battleaxe, then descend the southern ladders; pick up Eye Drops on the south spur and 500 gil to the northeast. Near town, follow the narrow grass strip west to a forest for Chocobo and the white chocobo’s MP refill.',
        ],
      },
      {
        area: 'Verde and Forest Hut',
        details: [
          'The north pot in the west cluster holds Ether; use the big house’s underpass to reach the 150-gil pot. Upstairs check the left room’s right shelf (200 gil), downstairs the elders’ pot (Eye Drops). The northern house has Hi-Potion in the left barrel and Golden Needle in the lower box. Talk to the running child for the maze directions. Leave north; at the hut to the east check the side barrel for Maiden’s Kiss, and optionally have Glaive inspect the rear shelf for a Dirty Magazine.',
        ],
      },
      {
        area: 'Mazewood first loop',
        details: [
          'Cross the bridge and beat the two Scouts. Take 800 gil north, then sweep the east loop for 1,000 gil and Bandana before coming back to the chest and exiting north. In the repeating clearing take east → north → west → north. At the scene agree to Alba’s suggestion and continue north.',
        ],
      },
      {
        area: 'Mazewood second loop and guest',
        details: [
          'Check the west Slasher and north Chainmail before leaving on the western trail. Grab Hi-Potion, pick up Orichalcum by the save point, and return one screen south. Examine the fallen wolf to recruit Gramps, then head north with him. If a Dark Wolf appears in the clearing, you can Steal a Cottage. A tough rare Torosaurus spawns in the side clearing off the save route — skip it for now if it hits too hard, since you can hunt it much more safely in Chapter 4. Re-enter the wolf scene clearing to check its visible beasts for the one-time Skull Eater and its Elven Bangle.',
        ],
      },
      {
        area: 'Mazewood exit and Alfheim',
        details: [
          'North of the save point, the east room has Steel Shield and across the bridge is 1,500 gil. Return to the large clearing, take Sacred Candle on the south spur, then leave northeast over the bridge. In Alfheim: entrance crate (10 gil), weapon shop barrel (Eye Drops), house beside the stove (Ether), garden bush (Echo Grass), barrel past the elf (Maiden’s Kiss) and item shop (Hi-Potion). Speak to the guards at the north gate, then walk back toward the main entrance to trigger the scene. Buy Cura and -ra magic; Thief Job Level 3 and Red Mage Job Level 3 remain inexpensive first targets.',
        ],
      },
      {
        area: 'Cave to Yggdrasil',
        details: [
          'Examine the discolored face of Northern Mountain to open the entrance. Take Eye Drops west of entry, descend; pass the south door to Silver Bangle, then return through it. Take Antidote, cross for Dry Ether and take the north branch for Tamer’s Whip. On the next floor follow the discoloration into the Man-Eater alcove; take Sacred Candle east and Tent through the hidden east wall in the next room. Sweep the west Eye Drops and southwest Bronze Armlet before saving.',
        ],
      },
      {
        area: 'Green Keeper and first Yggdrasil pass',
        details: [
          'Remove Wind weapons before going up the ladder; the Keeper absorbs Wind and heals every turn. Slow early, then use Fira and heavy hits after it Hastes itself; keep Ethers ready for Osmose. On the southward exit through Yggdrasil, take Mage’s Staff in the first east side room and Golden Needle plus Echo Grass in the next. Leave south to unlock the direct route from Alfheim.',
        ],
      },
      {
        area: 'Cave of Convulsion (optional)',
        details: [
          'Go west of Alfheim. After the frog drop, climb east past Hi-Potion to reach the entrance level and grab Large Shield west of the hole. From the bottom climb’s foot take the south path past the water, get Trident and catch the corner frog. Return to the fork and follow the new path; examine that frog again for Silver Spectacle. One Elf Toad can supply a stolen Hi-Potion; Dark Mages carry Ice Rods.',
        ],
      },
      {
        area: 'Titan',
        details: [
          'On the lower loop catch the west/south frog and the next frog on the path it opens. Detour east for Phoenix Down, then take the northwest route past Greatsword. Chase the last frog into the water; take Tent east and go past Greatsword to the save point. Slow Titan and keep Protect up. Use -ra magic or Wind weapons; he counters frequently and switches to Gaia’s Wrath as he weakens. Talk to the frog near him to start the fight, then exit by the shortcut afterward.',
        ],
      },
      {
        area: 'Yggdrasil lower trunk',
        details: [
          'Take the west branch and fight Green Keeper again (stronger regen). Beyond it take the west door for Ether. In the large room enter the thin northwestern wall for Magician’s Hat and the northeastern wall for Magician’s Robe. Go southeast for Hi-Potion, outside for Sallet, then back inside and south to pull the chain; climb the new central ladder and take Sacred Candle at the save room. Black Widows carry Phoenix Downs.',
        ],
      },
      {
        area: 'Yggdrasil canopy',
        details: [
          'Burn the third Keeper with Fira before its regen drags out the fight. Take Remedy along the west route, then exit east onto the balcony. The west door’s back ladder leads to Elixir and its other ladder to Ether and Phoenix Down. Get Great Bow in the middle outside, then take the east door: near ladder for Linen Cuirass, west ladder and its branch for Cat Claws, east ladder all the way outside. Climb back into the tree and use the save room east of the pillars; the west spur has Ether. Return to the pillars and head north to speak to the king. After the scripted fights, face Asmodai.',
        ],
      },
      {
        area: 'Asmodai',
        details: [
          'Re-equip your Wind spear or bow; Gramps and Gale Crescent (Kick + Sylph) put Asmodai’s weakness to use. Keep a second healer ready for Caustic Spittle and use Remedies or Esuna against Confuse from Forsaken. Afterward finish the Gramps scene to unlock Ranger (a Dark-exclusive Job); Monk Job Level 4 + Precise Shot is an optional pairing for the Smash Fusion Ability, not a requirement.',
        ],
      },
    ],
    pickups: [
      { id: 'job-ranger', name: 'Ranger (Dark-Exclusive)', location: 'Alfheim story unlock (Ch. 2)', category: 'job' },
      { id: 'eid-titan', name: 'Titan (Eidolon)', location: 'Cave of Convulsion boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Asmodai',
      hp: '~7,700–9,000 HP (1st encounter)',
      weakness: 'Wind',
      threats: 'Caustic Spittle (Sap/Slow/Poison), Forsaken (MP drain + Confuse).',
      strategy: [
        'Exploit his Wind weakness with Gale Crescent and Aero/Wind bows via Gramps.',
        'Pack Esuna / Remedies for Confuse from Forsaken and re-haste anyone slowed by Caustic Spittle.',
      ],
    },
    inlineEnemies: ['Titan'],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-ch2-bard',
    order: 5,
    actId: 'ch2',
    actLabel: 'Ch. 2: The Bard (Light)',
    partyBadge: 'Warriors of Light',
    guestSlot: 'Eduardo (Bard, Lv. 30)',
    title: 'Ch. 2: An Enchanting Reverie — Rusalka, Shiva & Underwater Temple',
    highlightCallout: {
      label: 'Styx’s Lightning counter',
      text: 'Use Lightning weapons or Thunder Slash, not Thunder magic or Ramuh. Spells can trigger Discharge and Stun the party.',
    },
    summary:
      'Sail with the pirates to Rusalka, recruit Eduardo, and obtain the bottle that opens the Underwater Temple. Shiva and the Gypsy Chests are optional.',
    steps: [
      'Defeat Bikke, then clear Mt. Rusalka and get Eduardo in the sewers. Rescue the child at the Forest of the Fey spring for Bubbly Water.',
      'Use the bubbles by the Rusalka dock to enter the temple. Take the Coral Sword, solve the candle room, and defeat Styx to unlock Bard.',
    ],
    routeSections: [
      {
        area: 'Deist to Capo',
        details: [
          'Take the world map rift back to Dragon Roost if you want the Deist cave chests now: use the black chocobo to fly back to Deist, enter the wall-chain cave you opened earlier, and defeat the two Avengers guarding Sleep Blade and Protect Bangle (watch their final-attack Quake; Flee from random Avengers with Thief Job Level 3). Back in Capo loot northwest crate (Potion), house right shelf (Tent), item-shop barrel (Hi-Potion), tavern pot (Ether), lone crate by the southernmost house (Echo Grass), and that house’s pot farthest from the clock (Eye Drops).',
        ],
      },
      {
        area: 'Capo tavern and Pirate Island',
        details: [
          'Fight the four Pirates in Capo’s tavern, shop, then speak to the red-bandana pirate at the port, turn the ship’s wheel and talk to the sailor below deck. In Pirate Island’s cave take the south branch first for Mythril Bangle, then north/west for Echo Grass. Collect 1,000 gil with the Echo Grass. From the southern hall enter the wall gap on the north side; grab Green Beret at the east end before taking the ladder to the hideout. Steal Hi-Potions from Vicious Clams or Tents from Devourers.',
        ],
      },
      {
        area: 'Pirate Hideout and Bikke',
        details: [
          'Search the inn’s southeast right barrel (Mallet), the west-of-stairs left barrel (Hi-Potion), the upstairs pot (Eye Drops), and the bottom pot in Bikke’s quarters (1,500 gil). Beat the four Pirates, then slow Bikke and clear his reinforcements with Ramuh or focus him down. Rest at the hideout inn, return to the dock, and sail with Bikke to Rusalka.',
        ],
      },
      {
        area: 'Rusalka',
        details: [
          'Check the south pier pot (Tent), the hidden east passage past the stairs (4,000 gil), the north-left house pot (Hi-Potion), the pot between the two houses (Maiden’s Kiss), the top pot right of the tavern (Antidote), the tavern right barrel (Mallet), the top barrel left of the inn (Sacred Candle) and the inn’s middle barrel (Ether). Talk to the bartender so the guard clears the exit. Buy Teleport, Basuna and Bio before leaving for Mt. Rusalka. Jewelry and Mythril weapons are useful, but prioritize spells over gear you’ll find in the mountain.',
        ],
      },
      {
        area: 'Mt. Rusalka',
        details: [
          'Follow the west cave past Eye Drops to the southern exit, climb the ladder and stairs, grab Hi-Potion west and descend east for Remedy in the barrel, then take the next room’s east branch for Mythril Armlet before exiting west. Outside take Ether, climb to the bridge for Mythril Spear, pass through the next cave, take Cottage on the east upper ledge and save. Weresoldier resists Slow and counters with Smash to Bits; heal through Thwack with Cura/Sylph and use Bio or Ramuh. Teleport out to Rusalka.',
        ],
      },
      {
        area: 'Rusalka Sewers',
        details: [
          'Stay free at the inn, examine the frog at the docks, then inspect the narrow opening north of the inn next morning to enter as frogs. Grab Hi-Potion on the stepped platform, then Silver Spectacle and Elixir in the west room off the next hall. Speak to the frog in the southern chamber to recruit Eduardo (3 JP) and walk back out. Speak to tavern patrons about the bubbling spot at the dock, then head north past Mt. Rusalka to Forest of the Fey.',
        ],
      },
      {
        area: 'Forest of the Fey and Gypsy Chests',
        details: [
          'Go west for Mythril Axe, backtrack and take the first west spur for Hi-Potion and Potion, then follow the trail past the save point to the spring. Speak to the father and examine the boy in the water to defeat three Vorteces for the Bottle of Bubbly Water. Optional Gypsy Chests (not missable; still open in Chapter 4): leave and re-enter the clearing to find both fee chests by the man.',
          'Left chest (100 gil): Repeat this cheaper chest for Mini Dagger.',
          'Right chest (1,000 gil): Target Golden Harp, Swift Shoes, or Faerie Ring with this chest. Other prizes include White Cape, Star Pendant, Drowsy Ring, and Small Fang. Neither chest guarantees its rare prize; save at the nearby save point before playing. From the save point go east and north for Lightning Bow (east) and Remedy (west), then exit to the world map.',
        ],
      },
      {
        area: 'Glacial Cave (optional — Shiva)',
        details: [
          'Refill MP at the north Chocobo Forest. Inside take Echo Grass east, Phoenix Down northwest, then cross to stairs. Go west for Cleric’s Staff and down the ladder for Ether and Hi-Potion. Return, cross south, descend and take Golden Needle east before taking the south bridge past the door for Kris. Enter that door past Cleric’s Hat, go down and up the second east ladder for Cottage, then climb the skipped ladder to reach the save room and Shiva (12,000 HP, reported). Use Fira to end the fight before her self-Blizzara boosts make Diamond Dust stronger.',
        ],
      },
      {
        area: 'Glacial Cave thaw treasures',
        details: [
          'After Shiva melts the ice, re-enter the previous room and step down into the water for Prism Rod, enter the nearby waterfall for Brigandine, then backtrack northwest through the small room across the west bridge and behind the north waterfall for Partisan. Return to Rusalka and inspect the dock bubbles.',
        ],
      },
      {
        area: 'Underwater Temple',
        details: [
          'Go north and center for Coral Sword (keep it for Styx), west for Tower Shield, and east to 2F. Pick up Dream Harp, beat the first Nereid (watch Temptation Confuse), and talk to the mermaid. On 3F grab Mallet in the pot, loop past the Nereid for Cottage (pot) and Hell Claws (chest), defeat the Nereid, and talk to the mermaid. On 4F skip farming the rare Aqua Rex for now (it is much easier to hunt in Chapter 4); take X-Potion down the east stairs and Barbut down the west stairs, defeat the south Nereid, and talk to the mermaid.',
        ],
      },
      {
        area: 'Underwater Temple candle puzzle and Styx',
        details: [
          'In the lit chamber pick up the west, east, and south candles and place all three in the empty northern holders to open the path past the fourth Nereid. On the bottom floor take Pinwheel east and Dry Ether west before saving. Against Styx do not cast Lightning spells or summon Ramuh (she counters with party-wide Stun Discharge) — equip Coral Sword with Warrior’s Strike or Thunder Slash physical hits instead, heal after Undine Cry, and carry Maiden’s Kisses and Mallets for Toad and Mini. Take the escape tile, surface, and survive the scripted Lorelei’s Tears rematch to unlock Bard (a Light-exclusive support Job; raising Bard to Job Level 14 learns Swift Shanty, which later pairs with Haste for party-wide Hastega).',
        ],
      },
    ],
    pickups: [
      { id: 'job-bard', name: 'Bard (Light-Exclusive)', location: 'Rusalka arc story unlock (Ch. 2)', category: 'job' },
      { id: 'eid-shiva', name: 'Shiva (Eidolon)', location: 'Glacial Cave boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Styx',
      hp: '~10,000 HP (1st encounter)',
      weakness: 'Lightning (use physical weapons, NOT Lightning spells!)',
      threats: 'Discharge counter (party-wide Stun vs. Lightning magic), Undine Cry (party-wide + Sap), Temptation (party-wide Confuse).',
      strategy: [
        'Never cast Thundara or Ramuh unless you want Discharge Stun counters; equip Coral Sword / Thunder Slash physical hits instead.',
        'Use Eduardo’s songs for buffs/regen and cure Confuse immediately if Temptation lands.',
      ],
    },
    inlineEnemies: ['Shiva'],
    storyModeEssential: true,
  },
  {
    id: 'wt-06-ch2-dark-knight',
    order: 6,
    actId: 'ch2',
    actLabel: 'Ch. 2: The Dark Knight (Dark)',
    partyBadge: 'Warriors of Darkness',
    guestSlot: 'Graham (Dark Knight, Lv. 30)',
    title: 'Ch. 2: A Blessing in Disguise — Falgabard, Ifrit & Mount Gulg',
    highlightCallout: {
      label: 'Graham must finish Hecatoncheir',
      text: 'In the Cave of Dread, attack through Regenerate and Hyper Regenerate so Graham joins. Let his Darkness deliver the killing blow. Heal him between casts.',
    },
    summary:
      'Meet Graham in the Cave of Dread, reclaim Castle Falgabard and climb Mt. Gulg. Ifrit is an optional detour before Gulg.',
    steps: [
      'Cross Kurgis and Umberwood to Aulë. Defeat Hecatoncheir with Graham in the Cave of Dread, then cross Mt. Falgabard and clear the castle and Passage.',
      'Take the optional Ifrit detour, then finish the Mt. Gulg treasure sweep before the Baugauven fight and Dark Knight unlock.',
    ],
    routeSections: [
      {
        area: 'Kurgis',
        details: [
          'From Alfheim head north to Kurgis. Search the inn pot (Phoenix Down), second barrel east of the inn (Ether), end-of-trail house right shelf (Antidote), bottom crate outside that house (Hi-Potion), left barrel inside the house left of the magic shop (Sacred Candle) and the lone pot behind that house (500 gil). Upgrade gear/consumables and head north to Umberwood.',
        ],
      },
      {
        area: 'Umberwood',
        details: [
          'Go west for 2,000 gil, then east into the side screen for Mythril Armlet. Return north for Ether (left) and Phoenix Down (northeast), then west past the scene. At the fork go east for Hi-Potion, south for Gaia Gear, and west to Remedy before moving on. Cross the east bridge for Mythril Knife, take the north spur for Sacred Candle, cross the west bridge for Cottage, and take the northwest branch on the next screen for an X-Potion — keep one X-Potion in your bag for a Chapter 3 side request. Continue northeast out to Aulë.',
        ],
      },
      {
        area: 'Aulë and prep',
        details: [
          'Search the west pot by two barrels (Remedy), the far-east house (east barrel: Sacred Candle; middle pot: Ether; top pot: Antidote), the raised central house’s bottom pot (4,000 gil), the top-right barrel beside the magic shop (Phoenix Down) and the tavern’s bottom barrel (Hi-Potion). Speak to Kokkol to open shops and Cave of Dread and ask about his ore recipes. Keep any ore found while exploring the caves for Dwarven Axe, Mythril Bow, Horned Hat or Demon’s Axe. Buy Teleport, Basuna, Bio and Mythril Bangles (Curse protection) for Hecatoncheir, and bring a Red or Black Mage for magic-only kills in Cave of Dread.',
        ],
      },
      {
        area: 'Cave of Dread',
        details: [
          'Talk to the dwarf to enter. Enemies like Outcasts require magic (or a Jobless hero with a Dark Sword) for the killing blow. Grab Hi-Potion east, climb down for Echo Grass, use the north healing pot on the next floor, grab Cottage west, climb east for Mythril Spear, take Phoenix Down southwest, save, and grab the Dark Sword chest past the robed boss before engaging.',
        ],
      },
      {
        area: 'Cave of Dread: Hecatoncheir',
        details: [
          'Equip Mythril Bangles to block Curse Breath, keep Protect up for his repeated hits and heal after Quake. Slow does not work. Attack through Regenerate and Hyper Regenerate to bring Graham into the fight. Then put the other four on support and let Graham’s Darkness land the killing blow. Darkness costs him HP, so keep healing him. Rest at the save room (3 JP earned) before exiting north to Mt. Falgabard.',
        ],
      },
      {
        area: 'Mt. Falgabard',
        details: [
          'Climb the first ladder and cross the discolored hidden passage for X-Potion. Detour west past the steps for Echo Grass, take Dry Ether, then head east for Hi-Potion. Climb two ladders and cross the west bridge for Hell Claws, then advance to the scene screen for Ether (east) and Remedy (west) before exiting to Castle Falgabard.',
        ],
      },
      {
        area: 'Castle Falgabard',
        details: [
          'Enter the right wing’s second room for the healing pot and moogle shop, then inspect the west room for a scene. Optional monster-in-a-box towers: east tower 2F (2 Horned Devils → Elixir) and west tower 2F (3 Souls of Hate → Cleric’s Hat). Take the west basement stairs, beat three Bandits in the center room, save, and defeat Dundoth & 3 Bandits (Graham’s Onyx Wave clears Bandits fast; watch Dundoth’s Confuse Whack counters to physicals). Loot Justaucorps, X-Potion, Barbut and the barrel Ether (3 JP), rest and enter the Passage.',
        ],
      },
      {
        area: 'Passage and Black Chocobo',
        details: [
          'Grab Hi-Potion in the northwest pot, wade south for Tent, cross the bridge for Ice Bow, and continue to Cottage before saving. Take the west hidden passage near Dundoth for Kris, beat the Commander and 2 Lancers, unlock the east shortcut back to the castle healing pot, and exit north. The Chocobo Forest northeast of here has a Black Chocobo that flies over shallow water; if you spot the rare Gorging Bunny on the circular strip of land west of Umberwood, skip farming it until Chapter 4 when it is much safer.',
        ],
      },
      {
        area: 'Cave of Perfervidity (optional — Ifrit)',
        details: [
          'Ride the Black Chocobo south over shoals and north up the river to the volcano cave. Grab Hi-Potion west, then pull the wall chains in sequence to create steps and drain the lava across three rooms (picking up Tower Shield east and Antidote down the first ladder along the way). Once the lava stops, backtrack to the drained chamber: west for X-Potion, ladder room for Hi-Potion and Brigandine, east ladder for Ice Knuckles (equip on a Monk!) and Cleric’s Staff, and inner cave for Ether. Save and fight Ifrit (16,000 HP, reported): top everyone off when he uses Heat Up; Hellfire follows. Attack with Blizzara and Ice Knuckles. Leave with Teleport and fly north of the Chocobo Forest to Gulg.',
        ],
      },
      {
        area: 'Mt. Gulg (one-visit dungeon)',
        details: [
          'Finish the sweep before the chapter-ending fight; this map closes when the chapter ends. Outside: west (Hi-Potion), west ladder/west (Echo Grass), left steps/ladder (Phoenix Down), north bridge (Remedy), ladder north (Prism Rod), then climb inside. Interior: east/north (Phoenix Down), past stairs south (Officer’s Hat), downstairs east (Cottage), west room (Ether), east pot (Hi-Potion), lower floor west stairs (Cleric’s Robe), center-west passage (Pinwheel) and far-east passage (Dry Ether). Check the interior ore spots before leaving if you’re forging. Horned Devils carry Golden Needles; Sorcerers carry Mythril Rods. Save at the center-north room, beat the Commander, and exit to Baugauven.',
        ],
      },
      {
        area: 'Baugauven rematch',
        details: [
          'Use Blizzara and Ice Knuckles. Keep a second healer available for Burning Slash and Heat Wave. Deal damage until Final Backdraft ends the fight; no need to spend rare supplies on Graham’s scripted solo stand. The chapter awards Graham’s Sword, Sigurd’s Armor, and the Dark-exclusive Dark Knight Job. On a Dark hero, train Dark Knight to Job Level 3 for Curse and pair it with Cura to learn the Dark Fusion Ability.',
        ],
      },
    ],
    pickups: [
      { id: 'job-dark-knight', name: 'Dark Knight (Dark-Exclusive)', location: 'Castle Falgabard story unlock (Ch. 2)', category: 'job' },
      { id: 'eid-ifrit', name: 'Ifrit (Eidolon)', location: 'Cave of Perfervidity boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Hecatoncheir',
      hp: '6,000 (reported)',
      weakness: 'Dark',
      threats: 'Regenerates until Graham lands Darkness; immune to Slow, 3× physical hits, Curse Breath, Quake.',
      strategy: [
        'The listed HP does not include regeneration. Equip Mythril Bangles (Curse protection), keep Protect up, and attack through Regenerate and Hyper Regenerate until Graham steps in.',
        'Finish Hecatoncheir with Graham’s Darkness command to halt its regeneration loop.',
      ],
    },
    inlineEnemies: ['Ifrit', 'Hecatoncheir', 'Baugauven'],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-ch3-memorist',
    order: 7,
    actId: 'ch3',
    actLabel: 'Ch. 3: The Memorist (Light)',
    partyBadge: 'Warriors of Light',
    guestSlot: 'Argy (Android, Lv. 40)',
    title: 'Ch. 3: Forgotten Memories — Fabrica, Phoenix & Heliogabalus',
    summary:
      'Recruit Argy in Ashmonte, optionally fight Conqueror for Phoenix, then clear the underground ship and Heliogabalus. The last scenes unlock Memorist.',
    steps: [
      'Travel through Mathel, Ashmonte and Hierro Cave to Fabrica. See the inn scene, then take the optional Phoenix detour.',
      'Beat Vata below Fabrica and clear Heliogabalus. Equip Memorist once it becomes available; the return route below puts the first 15 Memories in reach.',
    ],
    routeSections: [
      {
        area: 'Mathel and Ashmonte',
        details: [
          'Head north from Rusalka to Mathel: grab Hi-Potion in the inn crate and Antidote in the magic shop’s middle crate, then continue north to Ashmonte. Take the east branch for X-Potion, follow the scenes past Hi-Potion until the party splits. With Sol & Sarah grab 2,500 gil and Ether, beat two Lancers to recruit Argy (4 JP), then with Aigis & Dusk grab Antidote (west) and Cottage (around stumps). Reunite via Sol’s north Maiden’s Kiss → west scene → south screen, loot Cypress Pole and exit.',
        ],
      },
      {
        area: 'Hierro Cave',
        details: [
          'Cross the first bridge for Hi-Potion, pass the stairs after the second bridge for Eye Drops, descend, climb the second ladder for Phoenix Down, then take the lower/upper stairs for Red Scorpio. Next room: Cottage in the crate, west spur for 2,000 gil, save point, southwest spur for Hi-Potion, then southeast to the lower floor and north Antidote before exiting east to Fabrica.',
        ],
      },
      {
        area: 'Fabrica sweep and shops',
        details: [
          'Search the west barrel (Remedy), moogle-house barrel (Hi-Potion), north large house pot (Mallet), west wall crate (Dry Ether), house right of magic shop barrel (Golden Needle) and weapon/armor shop pot (3,000 gil). Inspect the gnome doll in the west house, the red Espilia flower south of the gear shop and rest at the inn for Sarah’s dream scene. Buy Curaja, Shell and Cottages; Gold-spun Robes are a defensive upgrade for casters. Examining the flower here is not required for the Chapter 4 summon. Unlock the Black Chocobo southeast.',
        ],
      },
      {
        area: 'Anima Grove (optional — Phoenix)',
        details: [
          'Fly south over shoals and land south of the forest clearing. Loot Phoenix Down (east, north, then west), X-Potion (west then north), Phoenix Down (northwest), and Faerie Robe (east) before saving. A rare Great Avian can appear here, though it is much easier to hunt in Chapter 4. Against Conqueror (weak to Fire), favor Fire and Fira to limit Poison/Confuse Bite counters, have Argy open with War Cry if using melee, and refresh Protect after DEF-down Pox. After winning Phoenix, Teleport out and re-enter: the fallen bird no longer blocks the east path to the Fey Staff chest.',
        ],
      },
      {
        area: 'Fabrica Cave and Ship',
        details: [
          'Head north of Fabrica into Fabrica Cave; take the right hidden passage for Death Sickle before boarding the underground ship. On the ship: climb down the near ladder for Burning Knuckles, go west for 4,000 gil, descend south and take the west ladder for Dark Hat and north ladder for Eye Drops. Next level: far-east ladder for Cottage, near ladder for Phoenix Down, west ladder + west up-ladder for Power Sash, then take the narrow walkway beneath the left machine to a ladder for Amphibian Rod. Save on the top platform, descend to beat three Sentries, then fight Vata.',
        ],
      },
      {
        area: 'Vata (Shipyard) and Heliogabalus (one-time map)',
        details: [
          'Vata absorbs Wind from this battle onward (unequip Spears, Bows and Pinwheel) and hits hard with Jump, Thunder Breath and Buffet (Stun); keep a dedicated White Mage and use Argy as a backup when you need heals. Take the elevator to Heliogabalus, save, beat the gate guards and loot Golden Needle before flipping switches in sequence: east room (Hi-Potion + return switch), north switch/door + chest switch (Squall Lance), west room (south save shortcut + north Eye Drops), down ladder (Tent, east room Ether, south Close Helm, east/north switch + Rune Bangle).',
        ],
      },
      {
        area: 'Heliogabalus lower deck and Argy-2',
        details: [
          'From the save shortcut loot the northeast room’s top pot (Hi-Potion), south room (Close Armor), lower deck (Phoenix Down, X-Potion, Cottage) and the 1F shortcut switch before entering the Engine Room. Auto through the two scripted battles, then revive Argy immediately against Argy-2: maintain Shell against -aga spells and heal through Smash after Omega Boost. Completing this arc unlocks the Light-exclusive Memorist job (+5 JP).',
        ],
      },
      {
        area: 'First Memory sweep',
        details: [
          'How Memorist & Memories work: Memorist has zero Ability Slots of its own, but keeping a Memorist in your active party reveals glowing blue three-star Memories on the ground at key story locations. Using a Memory from your Items menu adds bonus stat points (Small +3, Lovely +5, Valuable +10) to STR, SPD, VIT, INT, or MND for any Memorist — and once you reach Memorist Job Level 20, you can equip Recollect to carry those custom stats into other Jobs (you can also reset spent points for free later).',
          'After the last Heliogabalus scenes, put a Light hero in Memorist in an active slot, re-enter each screen below, and tap the blue sparkle. Backtrack through the chapter rifts when available; if a route has closed, you can revisit by airship in Chapter 4 — none of the 46 Memories can be permanently missed.',
        ],
      },
      {
        area: 'Dragoon chapter revisits',
        details: [
          'In Deist check south of Abel’s tombstone for Memory #1 (Small +3). In Dragonweed Gardens return to the middle of the damaging ground where the plant grew for Memory #2 (Small +3). In Dragon Valley use the exit near Dragon Roost and check Barbara’s first duel spot for Memory #3 (Small +3). Climb Highwind Tower to the rooftop before Vata’s arena for Memory #4 (Lovely +5).',
        ],
      },
      {
        area: 'Bard chapter revisits',
        details: [
          'Land on Pirate Island in Chapter 4 if the boat route is unavailable, then enter Bikke’s quarters for Memory #5 (Valuable +10). In Rusalka use the bubbles north of the bridge, not the temple entrance at the dock, and return to Eduardo’s singing spot for Memory #6 (Small +3). Revisit the Forest of the Fey spring where you rescued the child, beside the chest game, for Memory #7 (Small +3).',
        ],
      },
      {
        area: 'Ashmonte and Anima Grove revisits',
        details: [
          'In Ashmonte go to Argy’s recruitment spot for Memory #8 (Lovely +5) and Sarah’s wolf attack spot for Memory #9 (Small +3). In Anima Grove check where Conqueror’s first Phoenix fell for Memory #10 (Small +3) and the boss arena for Memory #11 (Lovely +5).',
        ],
      },
      {
        area: 'Fabrica and shipyard revisits',
        details: [
          'Use the southeast Espilia flower for Memory #12 (Small +3), the doll in the western house for Memory #13 (Small +3) and Sarah’s lower-left inn bed for Memory #14 (Small +3). All three spots remain in the ruined town. Return down Fabrica Cave to the bottom-level locked-door area where you fought Vata for Memory #15 (Valuable +10).',
        ],
      },
      {
        area: 'Using Memories',
        details: [
          'Use each Memory as an item to assign its points to one stat. All Light heroes with Recollect use the same allocation. Argy in the Chapter 4 airship cabin can refund spent Memories; wait for Chapter 4 if you’d rather sweep them all in one trip.',
        ],
      },
    ],
    pickups: [
      { id: 'job-memorist', name: 'Memorist (Light-Exclusive)', location: 'Fabrica / Argy arc completion (Ch. 3)', category: 'job' },
      { id: 'eid-phoenix', name: 'Phoenix (Eidolon)', location: 'Anima Grove after defeating Conqueror', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Conqueror',
      hp: '21,000 (reported)',
      weakness: 'Fire',
      threats: 'Bite physical counter (Poison + Confuse), Pox (~600 dmg + DEF Down).',
      strategy: [
        'Lead with Fire / Fira / Firaga magic to minimize physical Bite counters.',
        'Reapply Protect immediately whenever Pox strips Defense.',
      ],
    },
    inlineEnemies: ['Conqueror', 'Vata'],
    storyModeEssential: true,
  },
  {
    id: 'wt-08-ch3-dancer',
    order: 8,
    actId: 'ch3',
    actLabel: 'Ch. 3: The Dancer (Dark)',
    partyBadge: 'Warriors of Darkness',
    guestSlot: 'The Mask (brief) → Matoya (Dancer, Lv. 40)',
    title: 'Ch. 3: A Dance with Death — Gardenia, Odin & Underground Fort',
    versionDelta: {
      mobileGlobal: 'Matoya arrives holding the Dancing Dagger (redistributed from the removed 2010 Challenge Dungeon).',
      jpFeaturePhone: 'Dancing Dagger was originally gated behind the chapter-locked Challenge Dungeon.',
    },
    highlightCallout: {
      label: 'Gardenia bonus and temporary guest gear',
      text: 'Turn in the fifth favor before leaving for Imperial Camp if you want the Elixir. If you want The Mask’s equipment, remove it before triggering his final camp fight with Glaive. Neither reward is unique gear.',
    },
    summary:
      'Complete favors in Gardenia Slums, rescue allies at Imperial Camp and take Matoya into the Underground Fort. Odin is optional.',
    steps: [
      'Cross Kaklim Desert and complete four favors to gain access to Azhar. Complete all five before advancing if you want the bonus Elixir.',
      'Infiltrate Imperial Camp, then use the tavern clock. After Beneath Gardenia, go back through the camp’s unlocked door for Odin’s Castle and the Underground Fort.',
    ],
    routeSections: [
      {
        area: 'Kaklim Desert & Oasis',
        details: [
          'From the starting camp, head southeast into Kaklim Desert. Take the north branch for Cottage, drop down the first and right sandfalls, grab Wind Spear south, drop again, and climb the west walkways past Hi-Potion to the Oasis (full shops and inn). Beyond the Oasis grab Golden Needle south, take the nearest sandfall to Poison Rod, and drop again for 2,000 gil. Take the northeast side room for Rune Bangle, then go southeast to Ether and down the walkway for Eye Drops before exiting north to Gardenia.',
        ],
      },
      {
        area: 'Gardenia town & Casino',
        details: [
          'Loot right house pot (4 Casino Coins), inn top pot (Phoenix Down), house left of item shop pot (1,000 gil), top-left stacked crate upstairs west (1 Casino Coin), top house wall crate (8 Casino Coins) and its west exit crate (Cottage). Speak to the cloaked man and bartender in the tavern, buy Cottages at the item shop, then head west to Gardenia Slums. (Casino note: Damascus Ore costs 2,000 coins for Kokkol’s Demon’s Axe; Pink Tail costs 50,000 coins = 1,000,000 gil.)',
        ],
      },
      {
        area: 'Gardenia Slums: earn the residents’ trust',
        details: [
          'Speak to all five residents. Any four favors earn 4 JP and advance the story; do the fifth before leaving for Imperial Camp if you want the bonus Elixir.',
          '1) Sand Pearl (mother in left tent near entrance): enter Kaklim Desert south of town, inspect the sparkling spot and defeat Antlion (weak HP, watch Earthquake/Bite) for Sand Pearl.',
          '2) Pickaxe (man by western exit): enter Gardenia Casino via upper-left door → talk to the man → exit east door → buy Carobo from the man by the tree → trade Carobo to the boy in the house left of the item shop for Ocarina → trade Ocarina to the orange-haired man in the tavern for Gear → trade Gear to the Casino man for Pickaxe.',
          '3) X-Potion (downed man at the north end): hand over the free X-Potion saved from Umberwood (or buy for 300 Casino Coins = 6,000 gil).',
          '4) White Dress (girl in tent right of old man): buy at Gardenia Casino prize counter for 500 Casino Coins (= 10,000 gil).',
          '5) Cactuar Needle (old man by tent cluster — optional 5th task for bonus Elixir): encounter rare Cactuar King in Kaklim Desert and Steal its needle before it flees, or defeat it for a chance at the drop. Skip this hunt if you only want the four required favors.',
        ],
      },
      {
        area: 'Desert Moon Hideout',
        details: [
          'After handing in the favors, speak to the guard at the main tent. Follow him downstairs, take the hidden passage left and enter the north-center door to speak to Azhar. Return to the Gardenia tavern and speak to Matoya, then head north through Forest Hut to Imperial Camp.',
        ],
      },
      {
        area: 'Imperial Camp & The Mask Unequip',
        details: [
          'Follow the west tree gap for Golden Needle, enter the building and beat two waves. During Glaive’s solo escape use the healing pot, loot Ether (west/north) and Gold Shield (before the Unit Captain). The Mask (Lv. 50) joins mid-fight! Grab X-Potion north and Ether east, enter the next building, and stop at the doorway. If you want his gear, open Equipment and unequip The Mask before stepping forward to trigger the fight that removes him. This gear is not returned automatically and none of it is unique.',
          'After the party reunites, save and sweep Shadow Blade (south), Dark Bow (northeast), 2,500 gil (southwest), Gauntlet, Dry Ether (north), 2,500 gil (south), Remedy and the Cottage in the building before defeating the Base Captain (Matoya joins + 4 JP).',
        ],
      },
      {
        area: 'Beneath Gardenia',
        details: [
          'Return through Forest Hut to Gardenia Slums, then Gardenia (top-tier shops are now open; buy Curaja and Shell.). Check the sparkling clock in Matoya’s tavern room and take the south, west, north route to Beneath Gardenia. Loot Drowsy Ring south, flip the north switch, wade west for switch #2, then loot south (Maiden’s Kiss), north (Golden Needle) and south (2,800 gil). In the next wing flip the water corner switch, grab Tiger Mask, flip the south room switch and grab Air Knife west. From the NW door cross N→E→N→E bridges for Golden Needle, backtrack two bridges and go W→N for the final switch, grab Remedy SE, then take the newly opened path past Tiger Mask to save and beat Owner? and two Weresoldier Xs. Talk to Azhar, then backtrack out through the Slums.',
        ],
      },
      {
        area: 'Odin’s Castle (optional — Odin)',
        details: [
          'Return through Imperial Camp’s newly unlocked north door and head east to Odin’s Castle. 1F east/south: Ether; upstairs: Remedy and Amphibian Rod (Teleport out & re-enter to save steps). Main climb: left Antidote, west Sacred Candle & X-Potion; next floor take the hidden passage by the last pillar for Bastard Sword; next floor south room for 2,800 gil and north second door for Hi-Potion; upper floor Close Helm (west), Close Armor (other side), Cottage (left pot) and Golden Needle (right pot) before the save point. Odin has 30,000 HP (reported) and is weak to Lightning. Heal after Gungnir and hold Matoya or a White Mage ready as the 5-count approaches zero. Heal or revive immediately after Zantetsuken; the countdown drops to three after the second cast. Attack with Thundara. Exit with Teleport and unlock the black chocobo southwest of the castle.',
        ],
      },
      {
        area: 'Underground Fort & Asmodai',
        details: [
          'Enter the cave west of Odin’s Castle. Grab Remedy near entry, Sacred Candle west, and Scholar’s Hat in the west alcove before descending. Next floor: east/north room for Baleen, chest at split for Elixir, follow past the save point, take the west hidden passage for Burning Knuckles, skip the first east ladder to take the second ladder down for Greataxe, then use the first ladder for Golden Needle, Ether, and east room Fey Staff. Cross the obstacle room to save. Against Asmodai (weak to Wind): keep Shell up and heal through Upheaval with Curaja. Keep Matoya free of long dances so she can cast Third Eye whenever Return to Darkness cloaks him. Clearing unlocks Dancer (+5 JP; aim for Dancer Job Level 20 Trance later for Phantom Rush).',
        ],
      },
    ],
    pickups: [
      { id: 'job-dancer', name: 'Dancer (Dark-Exclusive)', location: 'Gardenia arc story unlock (Ch. 3)', category: 'job' },
      { id: 'eid-odin', name: 'Odin (Eidolon)', location: 'Odin’s Castle boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Asmodai',
      weakness: 'Wind',
      threats: 'Return to Darkness (untargetable cloak until Matoya uses Third Eye), Upheaval (~1,400 party-wide).',
      strategy: [
        'Keep Matoya free of multi-turn dances so she can trigger Third Eye the instant Asmodai cloaks.',
        'Keep HP above 1,500 with Cura / Cure Waltz for Upheaval and punish him with Wind attacks.',
      ],
    },
    inlineEnemies: ['Odin', 'Asmodai'],
    storyModeEssential: true,
  },
  {
    id: 'wt-09-ch3-paladin',
    order: 9,
    actId: 'ch3',
    actLabel: 'Ch. 3: The Paladin (Light)',
    partyBadge: 'Warriors of Light',
    guestSlot: 'Gawain (Paladin, Lv. 55)',
    title: 'Ch. 3: Pride Regained — Burtgang, Unicorn & Castle Siege',
    highlightCallout: {
      label: 'Meet the drunkard first',
      text: 'Speak to the man by the bottle in Berth’s tavern before climbing Mt. Wells. Otherwise Vata will not appear at the bridge.',
    },
    summary:
      'Separate for Sarah’s mountain crossing and the trio’s Underwater Cave, then reunite in Burtgang and clear the castle with Gawain.',
    steps: [
      'Speak to the drunkard in Berth before Mt. Wells. Rest at the inn afterward to start Sarah’s solo climb and the party’s underwater route.',
      'Speak to Unicorn in Divine Forest if desired, then open both tower switches and defeat Styx at Castle Burtgang for Galantine and Paladin.',
    ],
    routeSections: [
      {
        area: 'Heliogabalus to Berth (activate Memorist)',
        details: [
          'Climb out of Heliogabalus (5 JP + Memory tutorial) and put one hero in Memorist (or swap temporarily after cutscenes) so you spot blue sparkles immediately. In Berth loot north pot (Ether), house bottom barrel (Antidote), pot nearest water (Golden Needle), inn bottom pot (Sacred Candle), barrel right of inn (3,000 gil), middle pot across bridge (Phoenix Down) and top barrel left of tavern (Eye Drops). Talk to the drunkard at the bottle table in the tavern; he must be spoken to before Vata will appear on Mt. Wells. Re-enter the pub with a Memorist and check the table for Memory #16 (Small +3). Shop upgrades and head NE to Mt. Wells.',
        ],
      },
      {
        area: 'Mt. Wells & Vata Ambush',
        details: [
          'Slip west through the trees before the door for X-Potion. Inside take the west path for Diamond Bangle; outside grab 2,800 gil and west Antidote. The ladder by Antidote leads back to the base for Diamond Shield; return to the main trail. Back inside grab north Eye Drops, pass under the first stairs for Cottage, climb the second stairs for Ether, then climb the first stairs across the bridge and slip into the hidden passage right before the door for Swordbreaker. Save and fight Vata on the bridge (2 healers + HP +20% strongly recommended — Jump can knock out lightly armored casters, and he acts quickly). Cross to Gawain’s hut, check the hut for Dry Ether, finish Gawain’s flashback fights, and grab Memory #18 (Mt. Wells bridge [Small +3]) and Memory #19 (summit near Gawain’s hut [Small +3]) when revisiting with a Memorist.',
        ],
      },
      {
        area: 'Berth Split & Solo Sarah Mt. Burtgang',
        details: [
          'Rest at Berth Inn for the split (re-enter later with a Memorist and check the bottom-left bed for Memory #17, Small +3), then talk to Dr. Lugae twice at the docks. If Sarah is a fragile caster, temporarily switch her to Monk or Warrior, or Flee battles with Thief Job Level 3. Inside Mt. Burtgang: grab Cottage near entry, Glass Hauberk on the next level, use the healing pot (revisit with a Memorist for Memory #20 [Lovely +5]), climb past the flashback, enter the door, head west, and climb the second steps for X-Potion before descending the first steps to exit. Walk to Castle Burtgang and go inside for the scene, then switch to the trio.',
        ],
      },
      {
        area: '3-Hero Underwater Cave',
        details: [
          'Assign a backup healer if Sarah was your main healer. On B3F check the right-side chest for X-Potion before using the first two currents. On B1F take the north branch for Diamond Armlet before going south into the next current. Check the upper branch on B2F for Antidote, then use the west current and the northwest branch to Lamia’s Tiara. Return and take the other current into Castle Burtgang. Coralites and Sea Flowers are vulnerable to Lightning; the former carry Maiden’s Kisses. Pull the wall chain for the hidden passage, reach Sarah’s hall, and survive until Gawain (Lv. 55) arrives with Wide Slash (+5 JP). Exit south and re-enter the main hall with a Memorist for Memory #21 [Lovely +5] (if missed here, it can still be collected later in Chapter 4).',
        ],
      },
      {
        area: 'Burtgang town sweep & Haste',
        details: [
          'Loot the moogle tower’s top crate (White Cape), far-east barrel (2,000 gil), north-center house pots (Phoenix Down by bed, Golden Needle 3rd from left), magic shop back pot (Echo Grass) and right barrel (Ether), small house south of magic shop (Mallet), and SW house pot (Sacred Candle). Buy Haste and tier-three attack spells if you can afford them. Haste + Swift Shanty (Bard Job Level 14) teaches Hastega. Unlock the Black Chocobo NW of town.',
        ],
      },
      {
        area: 'Divine Forest (Unicorn, no boss fight)',
        details: [
          'Head east of Burtgang. Talk to the creature south (Memory #22 spawns near this entrance [Small +3]), go east/west for Platinum Helm, south/west for Dry Ether (east chest), cross the bridge, detour east for X-Potion, then go west/north to speak with Unicorn directly to unlock the Unicorn summon immediately with no boss fight (party heal plus cures for Sleep, Confuse, Paralyze, Berserk and Curse). Backtrack two screens and take the lower-west trail for Platinum Armor and Cottage before Teleporting out.',
        ],
      },
      {
        area: 'Castle Burtgang Towers & Skull Secrets',
        details: [
          'From Sarah’s hall climb the east tower (outside steps: Remedy; top: defeat Ghost Knight and flip switch; Teleport out to rest), then climb the west tower (Elixir inside, Ether on outside steps; optional Magic Pots offer extra EXP or AP if given the requested items; top: defeat Ghost Rider and flip switch). Pass the save point to loot SW Sacred Candle, NW top pot Eye Drops, SE Gaia’s Hammer, and NE X-Potion. Pull both wall chains (left and right) to open the northern passage. In the next hall’s side rooms, tap both skulls on the walls to unlock secret doors to the two chests from the prior hall: Rising Sun (west) and Gold Hairpin (east). A rare Gold Dragon can spawn here, though it is much easier to hunt in Chapter 4.',
        ],
      },
      {
        area: 'Styx Rematch & Paladin Unlock',
        details: [
          'Save and fight Styx: open with Gawain’s Mighty Guard (Protect + Shell) and Haste your healer, summon Unicorn whenever Temptation Confuses the party, and stick to physical Lightning strikes (no Lightning magic) to avoid Discharge counters. Receive Galantine — do not sell it, because you can upgrade it into a stronger sword in Chapter 4 — survive the scripted exit fight, and unlock Paladin (+5 JP; key milestones: Job Level 7 Mighty Guard for Mighty Wall with Warrior Job Level 15 War Cry, and Job Level 14 Doublehand).',
        ],
      },
    ],
    pickups: [
      { id: 'job-paladin', name: 'Paladin (Light-Exclusive)', location: 'Burtgang story unlock (Ch. 3)', category: 'job' },
      { id: 'eid-unicorn', name: 'Unicorn (Eidolon)', location: 'Divine Forest (no boss)', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Styx',
      weakness: 'Lightning (physical weapons only)',
      threats: 'Temptation (party-wide Confuse), Undine Cry (Sap), Discharge counter vs. Lightning magic.',
      strategy: [
        'Counter Temptation Confuse cleanly with the newly acquired Unicorn summon.',
        'Rely on Gawain’s Cover/Holy Blade and non-spell Lightning strikes to avoid Discharge counters.',
      ],
    },
    inlineEnemies: ['Vata', 'Styx'],
    storyModeEssential: true,
  },
  {
    id: 'wt-10-ch3-ninja',
    order: 10,
    actId: 'ch3',
    actLabel: 'Ch. 3: The Ninja (Dark)',
    partyBadge: 'Warriors of Darkness',
    guestSlot: 'Jinnai (Ninja, Lv. 55)',
    title: 'Ch. 3: Honor Among Thieves — Hagakure, Leviathan & Tower of Trials',
    highlightCallout: {
      label: 'Waterfall Ogrekiller & Dance of Veils',
      text: 'Walk through the center of the Underwater Tunnel’s second waterfall for the Human-Killer Ogrekiller before Mind Parasite. The four-town Dance of Veils circuit (Hagakure → Gardenia → Aulë → Verde → Hagakure) has no cutoff and can be done now or by airship in Chapter 4.',
    },
    summary:
      'Meet Jinnai at the Tower of Trials. Detour for Dance of Veils or Leviathan before the tower’s switch and tile puzzles.',
    steps: [
      'Visit Hagakure, cross Moonlight Wood and Akame Valley, and clear Jinnai’s flashback at the tower.',
      'Get Ogrekiller behind the Underwater Tunnel waterfall and optionally fight Leviathan, then return to the tower for the Mind Parasite and Ninja unlock.',
    ],
    routeSections: [
      {
        area: 'Alba’s Ship & Hagakure',
        details: [
          'Speak to Nacht and Glaive, go below deck to check the left pot (Echo Grass), talk to Diana, grab the top pot (Ether), squash all mice, rest in the north cabin and report on deck. Sail SW to Hagakure: inn outside barrel (Phoenix Down), north house outside top pot (Shuriken) and inside bottom barrel (Antidote), SW house top pot (Golden Needle), huge north house west room (leftmost pot: X-Potion; right 2nd-row 2nd shelf: Shuriken) and east room (bottom right barrel: 1,500 gil). Speak to the Elder to open Moonlight Wood.',
        ],
      },
      {
        area: 'Optional Dance of Veils tavern circuit',
        details: [
          'Use this now for Leviathan and the tower, or do the four taverns by airship in Chapter 4.',
          'Speak to the man at Hagakure’s tavern stage and agree to dance. Take the moored ship’s rift to Imperial Camp; use the black chocobo to reach Gardenia and dance at its tavern.',
          'Fly to the campsite where the Dancer chapter began (north of the Coliseum) and take the rift to Passage. Fly to Aulë and dance at its tavern.',
          'Take the rift in Kurgis to Alfheim, then fly to Verde and dance there. Reverse the rifts back to Hagakure and speak to the same stage NPC to learn Dance of Veils (party evasion).',
        ],
      },
      {
        area: 'Moonlight Wood & Matagi',
        details: [
          'Speak to the man, take the south tree path for Antimage Bow, then follow the north trail (west spur: Remedy). Cross bridges for Shuriken (1st trail) and Diamond Armlet (east of white flower on 2nd trail) before saving. Next screen: X-Potion past bridge, Ether south, White Robe across east bridge/north, and Athena’s Mirror on the upper-east ridge. Survive the scripted battle after the second save point (+5 JP) and exit north to Matagi. In Matagi loot west-of-inn house barrel (Phoenix Down), pot outside nearby house (X-Potion), inside shelf (Dry Ether) and pot behind gear shop (2,000 gil). Talk to the red-haired man, buy Haste and tier-three spells, and head NE.',
        ],
      },
      {
        area: 'Akame Valley & Tower of Trials Visit 1',
        details: [
          'Follow the north split (Wizard’s Rod), east dead end (Shuriken), first stairs + near stairs (Heavy Lance), past the save point east (Diamond Bangle), past Jinnai SE steps (Cottage), next screen Ether, and west lower path (Shuriken) before exiting south to Tower of Trials. A rare Silver Dragon can spawn here, though it is much easier to hunt in Chapter 4. Beat 4 Lesser Ninjas, clear Jinnai’s solo flashback (use Healing Pill against the Knight) to recruit Jinnai (+5 JP), then unlock the Black Chocobo NW of the Tower before heading SW to Underwater Tunnel.',
        ],
      },
      {
        area: 'Underwater Tunnel and the hidden Ogrekiller',
        details: [
          'Climb down for SE Remedy, then go north. Take the first steps into the water west for Shuriken. Return, pass the first steps, enter the water at the second steps and walk north straight through the center of the waterfall into a hidden cavern for the Ogrekiller (Human Killer; strong against Mind Parasite). Take the skipped steps north to grab X-Potion (NW) and Platinum Helm (south of island), then exit right to Abyssal Shrine.',
        ],
      },
      {
        area: 'Abyssal Shrine (optional — Leviathan)',
        details: [
          'Descend the steps and loot both sides of the platform: Asura (west; second Human-Killer weapon) and Happo Shuriken (east), then wade around the rocks to fight Leviathan (36,000 HP, reported). Come in at full HP for the opening Tidal Wave. Use items while your healer sets Haste; keep Remedies ready for Binding Attack. Thundaga exploits its weakness without triggering the physical Slow counter. Blast Knuckles are an option for Monks. Take the south shortcut back to Tower of Trials.',
        ],
      },
      {
        area: 'Tower of Trials Revisited',
        details: [
          'Climb to 2F. In the west chain room pull left to open half the gate and right once for Remedy. The southwestern and southeastern chests each trigger fights for Blackbelt Vest and Elixir. In the east chain room pull right once for Dry Ether and middle to open the center save door.',
          '3F: Grab Shuriken west of the pillar. Against the scripted Tobikage back attack, hold out until Jinnai can use Smoke Bomb. On 4F avoid the spots that were cracked on 3F. Read the directions below as tile counts (R right, L left, U up, D down).',
          'To Asura chest: 3R, 8D (to pillar) → 1D, 1R, 5D, 2R → 1D, 3R, 4U (beat the enemies guarding Asura, then drop through a weak tile to restart).',
          'To exit: from start 3R, 8D → 9L, 1D, 3L, 1U → 4L, 7D, 4R, 2D → 3R, 1U, 3R, 6D → 2R, then south outside.',
        ],
      },
      {
        area: 'Arrows and jump tiles',
        details: [
          'On 5F, enter the left door after the outside steps. Walk or time your steps past the wall arrows for Happo Shuriken and X-Potion. On 6F an incorrect tile sends you back to the arrow room. Follow this route:',
          'Down 1, Right 1, Down 1 → Right 1, Down 2, Left 2 (defeat the Helios pair for Rising Sun) → Up 1, Right 2, Up 2 → Left 1, Up 2, Right 2 → Down 1, Right 1, Down to save point.',
        ],
      },
      {
        area: 'Tobikage ×4 & Elder / Mind Parasite',
        details: [
          'Outside, hit all four Tobikages together to expose the real one between Displacements. Each clone can counter; hold Curaja or Cure Waltz ready before using the area attack and use a strong single-target move on the survivor. Next floor: take the east path, climb the first chain rope, and hit the switch; backtrack to the west path and climb the rope for Platinum Armor; then return east and climb the second rope to the final save point. Equip Ogrekiller and Asura (Human Killer), keep Shell up, heal immediately after the Elder’s Great Gale and Mind Parasite’s Soul Purge, and cure Forsaken Confuse and Mind Blast Paralyze. After the fight unlock Ninja: its built-in Dual Wield works right away, and Job Level 20 lets other jobs equip Dual Wield. For Midareyuki, train Ninja to Job Level 18 and Ranger to Job Level 20 on the same Dark hero and use Assassinate or Spreadshot.',
        ],
      },
    ],
    pickups: [
      { id: 'job-ninja', name: 'Ninja (Dark-Exclusive)', location: 'Hagakure / Tower of Trials unlock (Ch. 3)', category: 'job' },
      { id: 'eid-leviathan', name: 'Leviathan (Eidolon)', location: 'Abyssal Shrine boss', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Mind Parasite',
      hp: '20,000 (reported)',
      weakness: 'None (vulnerable to Human-Killer weapons)',
      threats: '2-phase fight — Phase 1 Great Gale (critical HP); Phase 2 -aga spells, Forsaken, Mind Blast counters, Soul Purge (1,500+ party-wide).',
      strategy: [
        'The listed HP is for Mind Parasite, not the Elder you fight first. Equip Human-Killer weapons like Ogrekiller and Asura to deal with both fights.',
        'Maintain Shell and Cura/Cure Waltz to stabilize immediately after Great Gale and Soul Purge.',
      ],
    },
    inlineEnemies: ['Leviathan', 'Mind Parasite'],
    storyModeEssential: true,
  },
  {
    id: 'wt-11-ch4-mysidia-lufenia',
    order: 11,
    actId: 'ch4',
    actLabel: 'Ch. 4: Twilight (Part 1 — Mysidia & Lufenia)',
    partyBadge: 'Shared',
    guestSlot: 'Sophia (Seer, Lv. 60) / The Mask (Magus, Lv. 60)',
    title: 'Ch. 4: Mysidia & Lufenia — Seer, Magus, Diabolos & Alexander',
    summary:
      'Alternate between Mysidia and Lufenia to unlock Seer and Magus, then reunite both parties. Diabolos and Alexander are optional fights.',
    steps: [
      'On Light, clear the Heliogabalus return and Mysidia Cavern. On Dark, defeat the Rosetta Tower Guardian and socket the three jewels in Lufenia Ruins.',
      'Finish Massive Cavern and the reunion sequence. The optional Alexander route starts behind the Mysidia Cavern crystal, not in Massive Cavern.',
    ],
    routeSections: [
      {
        area: 'Airship & Mysidia (Light)',
        details: [
          'Beat two Trooper waves aboard the Airship (+5 JP) and sail to Mysidia. With an active Memorist, check the middle of the deck just north of the wheel for Memory #23 (Valuable +10) and the cabin spot in front of Argy for Memory #24 (Lovely +5) once you can enter her room. In Mysidia loot inn bottom barrel (Dry Ether), item shop middle box (Remedy), main hall west room top pot (Phoenix Down), east room right shelf (X-Potion) and center room right shelf (White Cape). Stock X-Potions at the item shop, speak to the Great Elder upstairs, and grab Memory #25 (Great Elder’s Room lower-left before 2nd stairs [Valuable +10]) and Memory #26 (lower-right before 2nd stairs [Lovely +5]).',
        ],
      },
      {
        area: 'Heliogabalus Return (Light)',
        details: [
          'Talk to Dr. Lugae to board Heliogabalus. Inside save/shop at the moogle, descend past the guard for Ether (Terminators are weak to Lightning; steal Phoenix Down), grab Golden Needle SE, pass the gate and skip the first turn for Assassin Dagger. Take west Dry Ether, climb for Cottage and unlock the save shortcut, beat the Geo Armament (steal Tent) for X-Potion, descend past the door for Dragon Armlet, survive the gate ambush and defeat Vata (adds Holy Breath; Haste your healer and use non-Wind weapons or magic). After the scripted Engine Room clash, grab Dragon Shield north, then backtrack past Vata for Phoenix Down (north) and Elixir (east) before flying away.',
        ],
      },
      {
        area: 'Lufenia & Rosetta Tower (Dark)',
        details: [
          'The Mask (Lv. 60, Flare!) joins (+5 JP); sail south and walk SW to Lufenia. Loot gear-shop top pot (Remedy), stairs lone pot (Ether), downstairs bottom pot (X-Potion) and rightmost shelf (Silver Spectacle), then speak to the elder woman. Inside Rosetta Tower grab X-Potion, flip the north room switch to open 1F, descend east stairs for Assassin Dagger & Remedy (Teleport out & re-enter). Take the new passage for Dragon Shield and Gold Hairpin; upstairs take west/SW room (Flame Whip; nearby room warps back), east path (Wonder Wand, center door Shuriken, right door warp tile), pull the far-east wall chain for Chouchou, then save and defeat Guardian (Protect and Shell against Quake and Pox; use The Mask’s Flare and -aga spells).',
        ],
      },
      {
        area: 'Mysidia Cavern & Holy (Light)',
        details: [
          'Sophia (Seer Lv. 60) joins (+5 JP). Buy Curaga, Comet and Esuna from the newly expanded Mysidia shops. Descend the unsealed cavern: Golden Needle near entry, Flame Whip west, Sacred Candle down ladder, Muse’s Harp west past ladder (steal Poison Rods from Alchemists to sell), Coronet next floor, save, Defender in room down ladder, Valkyrie Coat before next ladder, Sledgehammer through side rooms, then save and beat Protector (strong vs. Holy — swap off Holy swords; heal through Soul Despair and Holy Breath with Sophia). Claim Holy (unlocks Light White Magic Lv. 8), grab Memory #27 by the giant crystal [Valuable +10], and note the newly opened passage behind the crystal leading to Castle of the Protector (Alexander).',
        ],
      },
      {
        area: 'Barrier Grove & Lufenia Ruins',
        details: [
          'Diabolos (Dark) — Teleport out of Rosetta Tower (+5 JP), speak to Dr. Unne and the white-shirt girl by Lufenia’s statues, shop expanded stock, then cross Barrier Grove south: Remedy west, Sagittarius Bow south/west/north, Dragon Helm south. In Lufenia Ruins use the stone tablet (free recovery) and collect three jewels:',
          'Left Jewel: East stairs (Phoenix Down), west stairs → Coronet → Dry Ether → south Ruffian’s Knife → north/second room south (Deathbringer) → east (Elixir) → gold button room → south (Dragon Mail) → hidden passage for Jewel #1 (Teleport & socket left).',
          'Middle Jewel: Upstairs (Tiger Fangs), dodge flames/soldiers for Valkyrie Coat (north), X-Potion (1st room east), Sledgehammer (west), Dragon Armlet (south) and Jewel #2 upstairs (Teleport & socket middle).',
          'Right Jewel & Diabolos: East room (Stoneblade), west path → discolored west hidden passage for Kiku-ichimonji, descend into Hall of Demons, then save and fight Diabolos (40,000 HP, reported). He is weak to Holy, which this party cannot easily use yet. Keep Shell up, cure Mind Blast’s Paralyze with Remedies or Basuna, and use Flare or Comet. Exit east stairs up to a second discolored hidden passage for Jewel #3 (Teleport, socket right, enter Mirror Room).',
        ],
      },
      {
        area: 'Massive Cavern (Light — Seer Unlock)',
        details: [
          'Field Sophia for healing + a White Mage for Holy/buffs. Loot Phoenix Down (west) and Remedy (south), defeat mandatory Behemoths (top off before finishing them because they cast Comet on defeat; steal X-Potions), grab Judgment Staff (west narrow spur), Gae Bolg (past ladder), Dragon Mail (east of save), Chouchou (past ladder after 2nd Behemoth), Dragon Helm (west past ladder), Tiger Fangs (east up-ladder), Ruffian’s Knife (south), Cottage (down ladder) and Stoneblade (around ladder) before touching the crystal for Seer (+6 JP).',
        ],
      },
      {
        area: 'Alexander (Castle of the Protector) & World Merger',
        details: [
          'Survive the scripted Cocytus battle to receive Meteor and Magus. As the Light party, speak to Sophia in Mysidia and leave through the east gate. As the Dark party, enter Lufenia and beat four Imperial Elites. Ask Lugae to fly, then enter Lufenia again and defeat the four Weresoldier Zs. Fly back to Mysidia to merge the rosters and inventory. Put five characters in the active slots; reserve characters earn no EXP or AP. Alexander Route: re-enter Mysidia Cavern back to the Crystal Room and descend the opened rear ladders to Castle of the Protector (easier with five heroes and Dark swords or Diabolos after the merger). Alexander acts 2×/turn, strips buffs with Dispelga and counters magic with Shell & physicals with Protect — skip buffs, wear Confuse protection (Body Slam), heal promptly after Divine Wrath and burst with Dark swords, Diabolos, Flare and high-tier F-Abilities.',
        ],
      },
      {
        area: 'After recruitment: start the endgame Fusions',
        details: [
          'On a Light hero with Monk Job Level 20, pair Earthshatterer with Holy on Seer or on a Light White Mage with Lv. 8 magic for Final Heaven. On Dark heroes, pair Meteor with Ebony Slash (Dark Knight Job Level 20) for Dark Star, or cast Flare for neutral damage. Take the escape tile by Alexander’s save point to finish the detour.',
        ],
      },
    ],
    pickups: [
      { id: 'job-seer', name: 'Seer (Light-Exclusive)', location: 'Mysidia story unlock (Ch. 4)', category: 'job' },
      { id: 'job-magus', name: 'Magus (Dark-Exclusive)', location: 'Lufenia story unlock (Ch. 4)', category: 'job' },
      { id: 'eid-diabolos', name: 'Diabolos (Eidolon)', location: 'Lufenia Ruins (Hall of Demons) boss', optional: true, category: 'eidolon' },
      { id: 'eid-alexander', name: 'Alexander (Eidolon)', location: 'Castle of the Protector (beyond Mysidia Cavern Crystal Room)', optional: true, category: 'eidolon' },
    ],
    boss: {
      name: 'Alexander',
      hp: '48,000 (reported)',
      weakness: 'Dark',
      threats: 'Acts 2×/turn, Dispelga, Protect/Shell counters, Divine Wrath (~2,200 party-wide).',
      strategy: [
        'Do not waste turns stacking long buffs that Dispelga wipes; keep Cura/Curaga ready for Divine Wrath.',
        'Burst with Dark attacks, Flare, and high-tier F-Abilities.',
      ],
    },
    inlineEnemies: ['Diabolos', 'Alexander'],
    storyModeEssential: true,
  },
  {
    id: 'wt-12-ch4-world-of-dusk',
    order: 12,
    actId: 'ch4',
    actLabel: 'Ch. 4: Twilight (Part 2 — World of Dusk)',
    partyBadge: 'Merged (8 Heroes)',
    guestSlot: 'None (Pick any 5 of 8 Heroes)',
    title: 'Ch. 4: World of Dusk, Argy, 8 Tails, Coliseum & Castle Avalon',
    versionDelta: {
      mobileGlobal: '7 finite Moogle Coins scattered across World of Dusk (plus 3 in The Void = 10 total = +30 JP to all 8 heroes).',
      jpFeaturePhone: 'Only 3 World of Dusk Moogle Coins (the other 9 came from removed per-chapter Challenge Dungeons).',
    },
    highlightCallout: {
      label: 'Moogle Charm & Avalon 4-Switch Rule',
      text: 'Clear the desert shrine west of Castle Avalon early for Moogle Charm (disables random encounters while sweeping Memories and Moogle Coins). Inside Castle Avalon’s east-wing 4-switch room, open all four corner chests BEFORE pulling any switches.',
    },
    summary:
      'Use the airship to collect all eight Dark Matter pieces and open Castle Avalon. The route also covers Argy, the ten-coin JP sweep’s seven overworld coins, tails and Memories.',
    steps: [
      'Clear Deist Forest, get the world map from Lugae, and buy the Fabrica Dark Matter. Use Moogle Cave to trade coins, fangs and tails.',
      'Clear the six remaining Dark Matter locations. In Avalon, open the courtyard locks, complete both wings and take the central path into the Void.',
    ],
    routeSections: [
      {
        area: 'Deist Forest (Dark Matter 1/8) & Moogle Cave',
        details: [
          'Fly west from Mysidia to Braska and Deist Forest: loot Remedy (left), Elixir (center), 12,800 gil (south), and Large Fang (west), enter the rift (Teleport is disabled inside rifts), beat Imperial Elites and Weresoldier Zs for Dark Matter #1, and return to Dr. Lugae for full World Map airship control. Fly to Moogle Cave (northwest of Castle Avalon — selectable on the World Map) to buy the best shop gear, Dry Ethers, and Remedies. Reserve 100,000 gil for Fabrica, or grab the 100,000-gil chest in Mathel before shopping.',
          'How Moogle Coins & Moogle Cave trades work: Moogle Coins are rare collectible coins hidden across the world — giving 1 Moogle Coin to the Moogle here permanently grants +3 Job Points (JP) to all eight heroes at once (10 coins are hidden before the ending for +30 JP per hero). The same cave also holds the Fang Gnome (trade Small/Regular/Large/Giant Fangs for 10/20/30/40 points toward Expertise Band for AP [300 pts] or Treasure Band for rare drops [200 pts]) and the Tail Collector (trade the 8 rare Colored Tails for exclusive weapons).',
        ],
      },
      {
        area: 'Argy summon (not missable) and Dark Matter 2/8',
        details: [
          'Fly to ruined Fabrica: inspect the camouflaged red Espilia flower on the east side, then speak to the tan-bandana man near the entrance. Pay him 100,000 gil for Dark Matter #2. Back in the airship cabin, speak to Argy for her summon, Espilia (party heal plus a random buff). Argy can also return spent Memories to inventory.',
        ],
      },
      {
        area: 'World of Dusk overworld treasures and three hidden shrines',
        details: [
          'Sweep these high-value spots right away:',
          'Deist (west chest): Holy Lance. Crystal Temple: Tetra Bangle. Mathel (back chest): 100,000 gil. Harmonia (NW chest): Bunny Ears (the locked northeast house opens after you clear the main story). Lufenia (back): free character-rename Moogle.',
          'Hidden Shrine #1 (NE of Harmonia): land on the tiny NE sliver of land on Harmonia’s island and walk until entering the shrine; beat Talos for Reflect Bangle.',
          'Hidden Shrine #2 (West of Castle Avalon): land on grass by the mountain-ringed desert directly west of Castle Avalon and walk the desert; beat Earth Eater (clear its Absorb Magic with a cheap spell before casting heals) for Moogle Charm (turns off random encounters; useful for the Memory and coin sweep).',
          'Hidden Shrine #3 (East of Burtgang Checkpoint): land by the scattered trees east of Burtgang Checkpoint and step into the clearing 2 tiles south of the lone tree; beat Elder Dragon (watch Pandemonium) for Regen Bangle.',
        ],
      },
      {
        area: 'All seven World of Dusk Moogle Coins',
        details: [
          'Collect all 7 (the final 3 are in The Void = 10 total = +30 JP) and trade at Moogle Cave:',
          '1) Dragon Roost — inside the inn/item shop.',
          '2) Capo — far western side by the mini dock.',
          '3) Kurgis — back area by the grass.',
          '4) Verde — extreme NW corner through the big house’s underpass.',
          '5) Mount Verde (South) — near the southern entrance.',
          '6) Unmarked Campsite — small clearing north of the Coliseum / NW of Kaklim Desert (where Dark started Ch. 3 Dancer).',
          '7) Northern Cave (North) — near the northern entrance (last cavern).',
        ],
      },
      {
        area: 'World of Dusk Memory sweep',
        details: [
          'Keep a Memorist in an active slot. Equip the Moogle Charm while backtracking, but remove it if you still need EXP and AP.',
          'Memory #28 (Valuable +10): outside the Great Elder’s house in Mysidia after Massive Cavern. Memory #29 (Valuable +10): between the inn and armor shop where the groups met in Lufenia.',
          'Lux: Memory #30 (Small +3) near Sol’s northwest house; Memory #31 (Small +3) in the center near Aigis/Glaive’s house; Memory #32 (Lovely +5) by the entrance near Diana’s house after leaving and re-entering following the scene.',
          'Memory #33 (Valuable +10) near the Crystal Temple entrance; Memory #34 (Lovely +5) by the rocks in northwest Liene; Memory #35 (Small +3) between three trees on the southeast side of Castle Liene.',
          'Harmonia: Memory #36 (Small +3) at the westernmost pot; Memory #37 (Small +3) in the northwest corner; Memory #38 (Lovely +5) by the northeast wall.',
        ],
      },
      {
        area: 'AP Farming, Coliseum & All 8 Colored Tail Trades',
        details: [
          'Farm Cactuar Island (island west of Coliseum: 100 AP per Cactuar; Flan Princess also spawns here for Pink Tail, or buy Pink Tail at Gardenia Casino for 50,000 coins = 1,000,000 gil). Enter the Coliseum west of Kaklim Desert’s north entrance (1,000 gil for three consecutive bouts, full recovery after a clear). Rare prizes depend on which Battle 3 boss appears — Orochi carries the Colored Tail and Giant Fang pool, while Djinn and Nue hold one-time rare gear. For specific tails, hunt the following overworld encounters and equip Treasure Hunter or a Treasure Band to improve rare monster drops (they do not change the Coliseum prize wheel): Chimera (Deist → Red/Blood Lance), Aqua Rex (Rusalka → Blue/Mermaid’s Harp), Great Avian (Fabrica → Yellow/Rocket Punch), Torosaurus (Alfheim/Yggdrasil → Green/Auto Crossbow), Gorging Bunny (Castle Falgabard → Grey Tail → Valhalla, a Dark Sword that breaks the 9,999 damage cap), Silver Dragon (Hagakure → Silver/Yoto-Muramasa), Gold Dragon (Burtgang → Gold/Ultima Blade), Flan Princess (Coliseum island/Casino → Pink/Axel Dagger). Take each tail to the yellow-haired Tail Collector in Moogle Cave, not the brown-haired Fang Collector, and trade it for its matching weapon.',
        ],
      },
      {
        area: 'Remaining 6 Dark Matter Gates (3/8 → 8/8)',
        details: [
          'Clear in any order (Teleport disabled inside rifts):',
          '#3 Yggdrasil: enter rift → east steps/north → defeat Undead Asmodai (weak Wind, 2–3× turns, Comet counters, Sickly Miasma — bring status cures; buffs stick!).',
          '#4 Rusalka: grab right pot (Fang), cross west bridge into rift → defeat Undead Styx (weak Lightning; cure Temptation/Siren Song).',
          '#5 Castle Falgabard: enter rift → defeat Undead Baugauven (weak Ice; Firaga counters and Roar Stun; keep Shell active for Final Backdraft).',
          '#6 Gardenia Slum Ruins: defeat all 3 visible Generals (west, north, east cliff; they open with Protect/Shell/Haste).',
          '#7 Burtgang: loot Save the Queen (north/west/north), then east/down steps around right of houses straight north for Dark Matter #7 (no boss fight).',
          '#8 Hagakure: loot Murasame (west/north by trees), then defeat Void Prisoner in center (resists Holy; Comet/Gravity).',
        ],
      },
      {
        area: 'Avalon party prep',
        details: [
          'Give one hero Hastega (Swift Shanty at Bard Job Level 14 + Haste), one Mighty Wall (Warrior Job Level 15 War Cry + Paladin Job Level 7 Mighty Guard), and a high-HP Light hero White Wind (Monk Job Level 13 Chakra + Dragoon Job Level 6 Healing Breath). Bring a second healer for Shellshock; keep Dark and Holy weapons in your bag for the center fight. Take your best Fusions, such as Final Heaven from Stop 11, or Phantom Rush (Monk Job Level 17 Dropkick + Dancer Job Level 20 Trance).',
        ],
      },
      {
        area: 'Castle Avalon courtyard and gate switches',
        details: [
          'Touch gate to enter. Climb SE courtyard tower for Asura’s Rod and SW courtyard tower for Sage’s Staff (Teleport between towers). To unlock the central gate: enter the upper-right room for Thor’s Hammer, go outside/up into the lever room — pull left chain (ambush by 2 Generals → Dry Ether) and right chain (opens east lock); then enter the upper-left room for Dry Ether, go south to the lever room — pull right chain (ambush by 2 Weresoldier Zs → Black Garb) and left chain (opens west lock). Pass through the unlocked gate to the main hall save point.',
        ],
      },
      {
        area: 'Castle Avalon west wing: ice and Cocytus',
        details: [
          'Loot Remedy west, upstairs grab Murasame north, then take the 4th ice chute from the right → slide top/left for X-Potion and descend. Climb to the large sliding ice room. A fall sends you back just one floor.',
          'Ice room — Leg 1 (Elixir): Stand on the northwest entrance ledge’s left launch spot (beside the western chasm) and slide Down → Right → Up, then walk right onto the northeast carpet for Elixir. Drop off the ledge and climb back up to the northwest entrance ledge to start Leg 2.',
          'Ice room — Leg 2 (Dragon Claws): Stand on the northwest entrance ledge’s right launch spot and slide Down → Left → Down → Right → Down → Right → Down to land on the Dragon Claws carpet.',
          'Ice room — Leg 3 (Misty Whip): From the Dragon Claws carpet, slide Up → Right → Down → Right to reach the solid southeast stone landing. Climb the southeast stairs, slide Up to open Misty Whip, then slide Down and head back down the stairs to the southeast landing.',
          'Ice room — Leg 4 (Exit to Yoichi Bow): Walk to the northwest stone corner of the southeast landing and step Up onto the ice tile left of the pillar under the stairs, then slide Left → Up → Left → Down → Right → Down → Left → Up → Left → Down → Left to land on the solid southwest exit landing. Climb those stairs to Yoichi Bow, a save point, and Cocytus.',
          'Cocytus: weak Fire (absorbs Ice); use Fire. Shellshock strips Shell and lowers RES before Arctic Reverb, so run two fast healers; Benumb can Stop one. Restore Shell when it drops.',
        ],
      },
      {
        area: 'Castle Avalon east wing: cells, lightning and Shango',
        details: [
          'From the main hall Save Point go east/north: take the first open cell (it shuts behind you). Continue north and up for Kaiser Armor, descend and go southwest through an open cell to Aegis Shield. Exit south to the start; re-enter the first cell and turn south for Dry Ether. Backtrack, take the northeast cell, then climb to the lightning balcony (Kaiser Helm far west, X-Potion far east; equip Gold Hairpins/Dragon Helms to halve Lightning). Inside: pull upper-right lever → loot Rainbow Robe SE → pull bottom-left lever → loot Sniper NW → re-pull bottom-left lever to exit north. 4-Corner Switch Room: The switches can block access to the chests — Loot all four chests first (Elixir NW, Naglering NE, Zorlin Shape SW, Apollo’s Harp SE), then pull all four switches to open the center path. Defeat Shango (absorbs Lightning; repeated physicals, Voltage Cross and Divine Storm; maintain Protect, Shell and Haste).',
        ],
      },
      {
        area: 'Castle Avalon central hall: Imperio, Gehenna and the Emperor',
        details: [
          'Return to the main hall Save Point; the center path is now open. Unequip Holy weapons before starting, but keep them ready in inventory: Imperio acts 2×/turn with Shellshock → Divine Shot/Flare (weak Dark — hit with Dark swords/Valhalla/Diabolos), then Gehenna immediately takes over with Comet counters, Blindga and Dark Star (weak to Holy, so switch to Holy swords, Holy or Alexander). Recover HP before the transition. Attack the Emperor until the scripted battle ends; inspect the portal afterward to enter The Dark Gate.',
        ],
      },
    ],
    pickups: [
      { id: 'eid-argy', name: 'Argy (Eidolon)', location: 'Inspect Espilia flower in ruined Fabrica, then talk to Argy on Airship', optional: true, category: 'eidolon' },
      { id: 'tail-red', name: 'Red Tail → Blood Lance', location: 'Chimera around Deist / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-blue', name: 'Blue Tail → Mermaid’s Harp', location: 'Aqua Rex around Rusalka / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-yellow', name: 'Yellow Tail → Rocket Punch', location: 'Great Avian around Fabrica / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-green', name: 'Green Tail → Auto Crossbow', location: 'Torosaurus around Alfheim/Yggdrasil / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-grey', name: 'Grey Tail → Valhalla (Breaks 9,999!)', location: 'Gorging Bunny around Castle Falgabard / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-silver', name: 'Silver Tail → Yoto-Muramasa', location: 'Silver Dragon around Hagakure / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-gold', name: 'Gold Tail → Ultima Blade', location: 'Gold Dragon around Burtgang / Coliseum (Orochi) → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
      { id: 'tail-pink', name: 'Pink Tail → Axel Dagger', location: 'Flan Princess west of Coliseum or 50,000 Gardenia Casino coins → Moogle Cave Tail Collector (yellow-haired Gnome)', optional: true, category: 'gear' },
    ],
    boss: {
      name: 'Four Divine Generals',
      hp: 'Cocytus ~65k · Shango ~70k · Imperio ~40k → Gehenna ~40k',
      weakness: 'Cocytus: Fire · Shango: None · Imperio: Dark · Gehenna: Holy',
      threats: 'Cocytus Shellshock + Arctic Reverb (~2,500+ party-wide) & Benumb (Stop); Shango 2–3× hits & Divine Storm; Imperio Shellshock → Gehenna Dark Star & Comet counters.',
      strategy: [
        'Bring two Hasted healers (Hastega + Mighty Wall) to immediately reapply Shell after Cocytus or Imperio uses Shellshock.',
        'Swap from Dark weapons (Imperio) to Holy weapons (Gehenna) mid-battle during the final Avalon duo.',
      ],
    },
    inlineEnemies: ['Asmodai', 'Styx', 'Baugauven', 'Four Divine Generals'],
    storyModeEssential: true,
  },
  {
    id: 'wt-13-ch4-the-void-anguish',
    order: 13,
    actId: 'ch4',
    actLabel: 'Ch. 4: Twilight (Part 3 — The Void)',
    partyBadge: 'Merged (8 Heroes)',
    guestSlot: 'None (Pick any 5 of 8 Heroes)',
    title: 'Ch. 4: The Void — Four Realms, World of Anguish Cutoff & Excalibur',
    cutoffWarning:
      'PERMANENT MISSABLE CUTOFF — WORLD OF ANGUISH: Entering the Void Castle Burtgang throne portal leads to World of Anguish. Once you defeat Anguish and step onto the post-boss escape tile, World of Anguish PERMANENTLY SEALS! Loot Genji Helm, Genji Armor, Moogle Coin, AND the Masamune chest right behind Anguish BEFORE stepping on the exit tile!',
    versionDelta: {
      mobileGlobal: 'The Excalibur King-ghost vanish bug from the original 2012 iOS launch version was patched in Oct 2012, though speaking to the King twice immediately with Galantine unequipped remains best practice.',
      jpFeaturePhone: 'All 4 Void Realms and the 3 Void Moogle Coins follow the same seal rule in World of Anguish.',
    },
    summary:
      'Clear Despair to open the other three Void realms. Take the four one-time Anguish chests before leaving and collect the sword upgrades on the way back.',
    steps: [
      'Start southwest for Despair. Afterward, southeast leads to Suffering, northwest to Misery and northeast to Anguish.',
      'Read the four-chest Anguish route before entering. After Anguish, talk to the King twice for Excalibur before returning to the Dark Gate.',
    ],
    routeSections: [
      {
        area: 'Dark Gate hub',
        details: [
          'The south rift returns to Castle Avalon. Use the orb by the teleporter to refill HP/MP. Cross the bridge and talk to Vata to open the southwest portal. Clearing Despair opens the southeast passage to Suffering, northwest to Misery and northeast to Anguish. Equip a Memorist before visiting the settlements if you want their Memories now.',
        ],
      },
      {
        area: 'Despair approach: southwest portal',
        details: [
          'At the first split, use the south bridge for Moogle Coin #8. Backtrack and cross the western bridge, then turn north for Elixir and enter the portal to the south. Walk north to Void Castle Lux. At the gate, examine the empty statue pedestal to the west to open Below Castle Lux.',
        ],
      },
      {
        area: 'Below Castle Lux (optional)',
        details: [
          'Take the entry pad, then take the forward pads rather than the ones that send you back. At the second fork, use the south pad to Ribbon. The other pad at Ribbon leads to a staircase bridge; take its lower pad to the Gladius building. Get Gladius before using the return pad.',
          'From entry repeat the first two pads, then take the upper branch to Elixir. Take the lower pad from the Elixir walkway to the building. Enter and speak to Sworddancer for Saber Dance. She opens with a 10-count Doom; use high burst damage or revive fallen allies to clear their timers. The outside pad returns to the entrance.',
        ],
      },
      {
        area: 'Void Castle Lux and World of Despair',
        details: [
          'In the hall before the throne take the northwest hidden room for Memory #39 (Small +3). Speak to Biggs in the throne room. In the northeast save room choose Rest Here?, then leave and return with a Memorist for Memory #40 (Small +3).',
          'Leave the castle and cross the east bridge to World of Despair. Beat the four [[SPOILER:Void Cultists|Followers of Nil]], follow the bone road, then take the south spur for Genji Shield and the east trail past Genji Armlet. Save, then beat Despair. Treat Sap and Poison after Caustic Spittle and heal after Quake. Open Durandal and return to Castle Lux’s pad for the Dark Gate.',
        ],
      },
      {
        area: 'Suffering: southeast portal via Void Alfheim',
        details: [
          'Follow the corridor to the overworld and walk north across the bridges into Alfheim. Use Rest Here? at its campfire save point, then leave and re-enter the screen with a Memorist for Memory #41 (Small +3). Exit north to World of Suffering.',
          'Second clearing: before taking the bone road, loop to the northwest corner for Tetra Bangle. At the island junction take the upper bridge for Dry Ether and the left fork beyond the island for Fuuga Shuriken.',
          'Third clearing: take the northeast spur for Glass Mask, backtrack to the other branch and use its first bone road to Mirage Vest. Take the last spur before the exit for Cottage and save. Use Shell/Baraero against Enaero and carry protection against Blaster’s Instant Death. Use magic or accurate ranged Fusions rather than normal attacks. Open Earthbreaker after the fight.',
          'Optional: return to Alfheim, put a mastered Bard (Job Level 20) at the head of the party, and speak to the elf by the unlit campfire for Heroic Hymn. Outside the north exit, walk west then south to the Forest of the Spirits to fight Soul Eater for Miracle Shoes; Final Heaven can make it split. Return via Alfheim’s teleporter.',
        ],
      },
      {
        area: 'Misery: northwest portal via Void Falgabard',
        details: [
          'Follow the corridor to the overworld, then go west and north to Mt. Falgabard. Take Elixir near entry, cut east then south through the hidden passage after the first steps for Sage’s Hat, then go up to the save point. Take Cat Ear Hood from the lower trail past the save; the next screen’s chest before the steps holds Moogle Coin #9.',
          'Enter Castle Falgabard, then its throne portal. Follow the short route north to Misery; keep Protect active for Bite and Roar and heal through Pox as he weakens. Open Wyvern Lance. Back in the castle, use Rest Here? in the west save room off the throne hall and re-enter with a Memorist for Memory #43 (Small +3). Take its newly open back-wall passage down to the ornate grave to upgrade Graham’s Sword to Graham’s Will. Return to the entry teleporter.',
        ],
      },
      {
        area: 'Anguish approach: northeast portal via Void Castle Burtgang',
        details: [
          'Follow the corridor, then walk east and north to Castle Burtgang. In the hall, take the right save room and choose Rest Here?. Leave and re-enter with a Memorist to take Memory #42 (Small +3). The main-hall Memory from the Paladin route can also be collected here. Go through the throne portal only once ready for the one-time chest sweep.',
        ],
      },
      {
        area: 'World of Anguish: four chests before the escape tile',
        details: [
          'Save in a separate slot if you want a way back.',
          '1) Genji Helm: take the northeast bone road in the first clearing, then turn onto the next right-hand spur for the chest. Take the portal after you have it.',
          '2) Moogle Coin #10: in the second clearing take the southernmost bone road to its chest. Return to the junction and take the northernmost road.',
          '3) Genji Armor: at the next three bone roads, go to the farthest road for the chest, then backtrack and take the middle road north to the portal and save point.',
          '4) Masamune: defeat Anguish with Haste on your healer and Shell against Dark Breath. Walk to the chest directly behind the boss and open it. Confirm all four items before walking south onto the new escape tile. It returns you to the entrance; go through the southern portal to the castle. You cannot revisit the realm after taking the exit.',
        ],
      },
      {
        area: 'Burtgang King and the JP exchange',
        details: [
          'Before leaving the throne room, unequip Galantine and speak to the King’s ghost twice to upgrade it to Excalibur. Then head south to the Dark Gate teleporter. Trade any of the three Void coins at Moogle Cave for 3 JP each on all eight heroes. The Dark Gate center fight opens after all four seals are cleared.',
        ],
      },
    ],
    pickups: [
      {
        id: 'pk-anguish-genji-masamune',
        name: 'World of Anguish Missables (Genji Helm, Genji Armor, Moogle Coin, Masamune)',
        location: 'The Void — World of Anguish (loot ALL 4 BEFORE stepping on the post-Anguish exit tile!)',
        missable: true,
        category: 'gear',
      },
      {
        id: 'pk-excalibur-upgrade',
        name: 'Excalibur Upgrade (Galantine → Excalibur)',
        location: 'Void Castle Burtgang Throne Room — unequip Galantine & speak to the King’s ghost TWICE after Anguish',
        optional: true,
        category: 'gear',
      },
    ],
    boss: {
      name: 'Void Guardians',
      weakness: 'None',
      threats: 'Despair Quake/Caustic Spittle; Suffering Enaero (3,000+ Aero) & Blaster Instant Death; Anguish Claw counters & Dark Breath; Misery Bite/Roar/Pox.',
      strategy: [
        'HP is not confirmed for the four Void Guardians. Keep Mighty Wall (Protect + Shell + ATK Up) and Hastega running in every duel.',
        'Against Suffering, lean on magic/ranged F-Abilities and Instant-Death protection; against Anguish, bring heavy healing and double-check all 4 chests before exiting.',
      ],
    },
    inlineEnemies: ['Void Guardians'],
    storyModeEssential: true,
  },
  {
    id: 'wt-14-ch4-dark-gate-bahamut',
    order: 14,
    actId: 'ch4',
    actLabel: 'Ch. 4: Twilight (Dark Gate & Mountain of the Father)',
    partyBadge: 'Merged (8 Heroes)',
    guestSlot: 'None (Pick any 5 of 8 Heroes)',
    title: 'Ch. 4: The Dark Gate, Nil Vata & Mountain of the Father (Bahamut)',
    spoilerTitle: 'Ch. 4: The Dark Gate Guardian & Mountain of the Father (Bahamut)',
    highlightCallout: {
      label: 'Pre-Bahamut Two-Healer Setup & Memory #44',
      text: 'Before climbing Mountain of the Father, assign two Hasted healers: one on Curaga/Full Cure and a second dedicated to immediately reapplying Shell/Mighty Wall after Devil Claw dispels and inflicts RES Down. After [[SPOILER:the Dark Gate Guardian|Nil Vata]], enter the center portal and step 1 tile south with a Memorist for Memory #44.',
    },
    summary:
      'Break all four Void seals, defeat [[SPOILER:the Dark Gate Guardian|Nil Vata]], and use the newly opened north portal for Bahamut.',
    steps: [
      'Use the Dark Gate recovery orb and fight at the center. Enter the new center portal, then step back south for the new Memory.',
      'Take the north portal for Bahamut if desired. Set two healers before you climb so Shell can go back up while the party recovers.',
    ],
    routeSections: [
      {
        area: 'The Dark Gate center',
        details: [
          'From a realm’s return pad, head across the bridge to the central orb and save point. Heal, then examine the vortex. Trade blows through the scripted [[SPOILER:first encounter|Dark Flow]] intro. Against [[SPOILER:the Dark Gate Guardian|Nil Vata]], attack while he changes colors and uses Gravity, but save enough MP for the finish: he cannot die until the final shift. Heal immediately after the stronger Jump and Buffet, and finish with your high-damage Fusions.',
        ],
      },
      {
        area: 'Post-fight Memory and route split',
        details: [
          'Enter the newly opened center portal once to view the [[SPOILER:final dimension|World of Nil]] introduction. Step one tile south to re-enter the Dark Gate; with a Memorist in the active party, check just south of the portal for Memory #44 (Valuable +10). The center portal continues the story, the south rift returns to Avalon and the northernmost portal leads to Bahamut.',
        ],
      },
      {
        area: 'Before the Bahamut climb: two healers',
        details: [
          'Set a fast Seer or White Mage to party healing and revives (Curaga, Phoenix Down, Full Cure if learned). Give a second hero Shell or Mighty Wall so they can overwrite RES Down and put Shell back on whoever Devil Claw strips. Give your healers HP +20% if fragile and stock Dry Ethers. Haste both healers; use neutral attacks on the other three heroes.',
        ],
      },
      {
        area: 'Mountain of the Father and Bahamut (optional)',
        details: [
          'Use the north portal. Either side path leads straight to the summit; there is no chest detour. Speak to the figure at the top to fight Bahamut (100,000 HP, reported). Use the opening countdown to put up Shell and time healing after Mega Flare. Bahamut keeps attacking during later countdowns; don’t queue everyone on offense. Heal Tri-Breath, replace Shell immediately after Devil Claw, then attack between countdowns. Walk back down to the portal after victory.',
        ],
      },
      {
        area: 'Post-Bahamut Fusions',
        details: [
          'For Mega Raise, train a Light hero to Seer Job Level 20 for Araise and pair it with Bahamut (for example, a Summoner with Araise equipped). For Gigaflare, use Flare + Bahamut on a Dark hero: train Magus to Job Level 18 for equippable Black Magic Lv. 8 or Summoner to Job Level 20 for equippable Summon Lv. 7. Gigaflare targets all foes despite the single-target tooltip and can break 9,999. Return to the Dark Gate and use the center portal.',
        ],
      },
    ],
    pickups: [
      {
        id: 'eid-bahamut',
        name: 'Bahamut (Eidolon)',
        location: 'Mountain of the Father (Dark Gate north portal after [[SPOILER:the Dark Gate Guardian|Nil Vata]])',
        optional: true,
        category: 'eidolon',
      },
    ],
    boss: {
      name: 'Nil Vata',
      spoilerAlias: 'Dark Gate Guardian',
      hp: '~110,000 HP',
      weakness: 'None',
      threats: 'Scripted multi-turn color-shift Gravity phase (unkillable until final shift), post-shift Jump (4,000+) & Buffet (3,000 party-wide + Stun).',
      strategy: [
        'Conserve MP and keep buffs steady during the scripted Gravity color-shift phase — do not panic when attacks stall.',
        'Once the final shift completes, unleash Final Heaven, Phantom Rush, and Midareyuki while keeping Full Cure / Argy ready for Buffet.',
      ],
    },
    inlineEnemies: ['Nil Vata', 'Bahamut'],
    storyModeEssential: true,
  },
  {
    id: 'wt-15-ch4-final-dimension',
    order: 15,
    actId: 'ch4',
    actLabel: 'Ch. 4: Finale',
    partyBadge: 'Merged (8 Heroes)',
    guestSlot: 'None (Pick any 5 of 8 Heroes)',
    title: 'Ch. 4 Finale: World of Nil & Chaos Elgo',
    spoilerTitle: 'Ch. 4 Finale: The Final Dimension & Final Boss',
    highlightCallout: {
      label: 'Save Point Rest Memories #45/#46 & Movers',
      text: 'Trigger Rest Here? at both the Forest and Castle save points, then leave and re-enter each screen with a Memorist active for Memories #45 and #46 (completing all 46 Memories / 235 pts). Rare Castle Movers (~10,000 HP, 100 AP, 0 EXP) are optional AP targets, not a required detour.',
    },
    summary:
      'Enter [[SPOILER:the Final Dimension|World of Nil]] and follow the forest, castle and edge routes to the Throne. Collect the last two Memories and save your Clear Game File after the finale.',
    steps: [
      'Use Rest Here? at both the forest and castle save points; re-enter each screen with a Memorist. Defeat the castle’s two guarded chests for Stardust Rod and Zeus Mace.',
      'Make your final detours at the escape portal before the throne. Beat both final encounters and watch through the credits to save a Clear Game File.',
    ],
    routeSections: [
      {
        area: '[[SPOILER:Final Dimension|World of Nil]] approach and forest',
        details: [
          'Follow the bone roads south, then take the east bridge and north spur for Royal Crown before the forest.',
          'Hug the left forest edge to two grey flowers. Walk through them and head north to the Dragon Beard chest. It starts a Red Dragon and Blue Dragon fight; focus one down before the pair can stack breath attacks.',
          'Go northeast from the flowers past the lone green tree for Wing Edge, then southeast. Follow the path around to the next split, take its eastern branch for Hermes’ Sandals, then go north and check the west spur for Brave Suit before the save room.',
          'Choose Rest Here? at the Forest save point. Cross the bone road west to open the entrance shortcut, leave the screen and re-enter with a Memorist for Memory #45 (Valuable +10).',
        ],
      },
      {
        area: 'Edge of the forest and image fights',
        details: [
          'From the Forest save point go north, then west into the fixed Electric Image fight. Use the first jump tile; climb and use the next jump tile for Sage’s Robe. Climb the steps for Elixir, go east and beat Frozen Image.',
          'The broken ladder drops to the save point. For the route forward, go southeast, jump west at the bottom for Lordly Robe, then jump east to the next area. Go west past the first steps, jump across for Murakumo, then backtrack to the ladder. Hop north across the missing steps to the castle teleporter.',
        ],
      },
      {
        area: '[[SPOILER:Final castle|Castle of Nil]] and save balcony',
        details: [
          'Take the path south inside and look left for the partially hidden Force Shield chest. Fight the fixed Light Avatar at the stairs (use Dark attacks). Go downstairs to the northwest room for Grand Helm, then turn south, go upstairs and step onto the balcony save point.',
          'Choose Rest Here?, step into the castle, then step back onto the balcony with a Memorist for Memory #46 (Valuable +10). If you’ve picked up the previous 45, that completes the 235-point set.',
          'Rare Movers in the castle are an AP opportunity, not a requirement. Don’t wait for a spawn just to progress; go straight to the towers when ready.',
        ],
      },
      {
        area: 'Castle towers and exit',
        details: [
          'Flip the inside switch and go west to the Stardust Rod chest. Beat the [[SPOILER:castle protector|Nil Protector]] inside. Cross the save balcony to the east tower, flip its switch and beat the second protector for Zeus Mace. Both chests start a battle; protect your casters from repeated attacks. Go downstairs from the west side and take Maximillian from the room you skipped. Exit the gate and use Holy attacks against the fixed Dark Avatar.',
        ],
      },
      {
        area: 'Edge and Throne approach',
        details: [
          'Jump into the void south of Dark Avatar, use the eastern trail and pass through the portal. There is a save point and escape portal before the throne. Finish equipment and Eidolon detours now: after beating the throne boss you cannot return to World of Dusk until after the finale.',
          'Bring two healers, Shell, Haste, a source of party-wide healing and revival, and Dry Ethers or Elixirs. Full Cure (Curaga + Dragoon Job Level 20 Dragon Soul), White Wind, or Argy are good emergency recovery. The Hermes’ Sandals you just picked up help keep a key character fast.',
        ],
      },
      {
        area: 'First throne fight',
        details: [
          'Use Shell and neutral damage against [[SPOILER:the throne boss|Elgo]]. Don’t let Slow counters delay all your heavy hitters. Heal often after the transformation; watch for Pandora’s Box, Ultima and Axion’s Stop. Afterward, go south to the recovery orb and save point before touching the center of the void again.',
        ],
      },
      {
        area: 'Final fight and clear save',
        details: [
          'Against [[SPOILER:the final boss|Chaos Elgo]], buff before the scripted [[SPOILER:party-drain|Dark Flow]]; the scene restores the party. Normal form uses Grand Wall and Eclipse. Reapply Shell and Haste after Dark form’s Black Hole; Argy can heal while helping restore a buff. Use Holy against the Dark form and Dark against the Light form, or stay with neutral attacks. When 10000 G’s takes the party to critical HP, heal before Big Bang. Escape south when control returns, let the credits finish and save a Clear Game File.',
        ],
      },
    ],
    pickups: [
      {
        id: 'ms-01',
        name: 'Clear Game Save Unlocked ([[SPOILER:Final Boss|Chaos Elgo]] Defeated)',
        location: '[[SPOILER:Final Dimension: Throne|World of Nil: Throne]] — save after credits',
        category: 'boss',
      },
    ],
    boss: {
      name: 'Chaos Elgo',
      spoilerAlias: 'Final Dimensional Boss',
      hp: 'Phase 1 [[SPOILER:the Betrayer|Elgo]]: 131,072 HP → Final Form: 200,000 HP',
      weakness: 'Varies by form (Dark form: Holy · Light form: Dark · Normal: Neutral)',
      threats: 'Grand Wall (~3,000), Eclipse (Curse/Gradual Petrify), Black Hole (party dispel), White Form (5,000 heal + Pandora’s Box), <50% HP 10000 G’s (single-digit HP) into Big Bang (~4,500 party-wide + Sap).',
      strategy: [
        'Field 2 dedicated healers (Seer w/ Full Cure & Mega Raise + Summoner w/ Argy to heal and immediately re-buff after Black Hole dispels).',
        'Bring neutral weapons (or swap between Holy/Dark weapons) and unload Final Heaven, Phantom Rush, Midareyuki, and Gigaflare.',
        'At <50% HP, heal instantly after 10000 G’s before Big Bang hits — Full Cure or White Wind saves the party cleanly.',
      ],
    },
    inlineEnemies: ['Chaos Elgo'],
    storyModeEssential: true,
  },
  {
    id: 'wt-16-postgame-gladiators-hall',
    order: 16,
    actId: 'postgame',
    actLabel: 'Postgame: Dev Room & Gladiators’ Hall',
    partyBadge: 'Merged (8 Heroes)',
    guestSlot: 'None (Pick any 5 of 8 Heroes)',
    title: 'Postgame: Harmonia Developers’ Room & Gladiators’ Hall Trifecta',
    versionDelta: {
      mobileGlobal: 'Mastering all 12 levelable jobs (204 JP via Gigantuar Moogle Coins) unlocks the 2012-exclusive 6-slot Jobless!',
      jpFeaturePhone: 'Gladiators’ Hall and Developers’ Room are present, but Jobless remains capped at 4 ability slots.',
    },
    highlightCallout: {
      label: 'Permanent Lv. 1 → Lv. 6 Scaling & Farm Order',
      text: 'All three Gladiators’ Hall bosses permanently level up and cannot be reset (Adamantoise & Ω Weapon +1 Lv / 2 wins; Gigantuar +1 Lv / 3 wins). Grab Ultima Weapon (breaks 9,999!) and Heroic Shield from early Ω wins, forge Adamant armor, and farm Gigantuar Moogle Coins toward 204 JP before tackling Lv. 6.',
    },
    summary:
      'Load a Clear Game File to visit the Developers’ Room and the three scaling superbosses of Gladiators’ Hall.',
    steps: [
      'The northeast house in Harmonia leads to the Developers’ Room; use the rear moogle in Void Castle Lux’s northwest room to enter Gladiators’ Hall.',
      'Fight Adamantoise for forging, Gigantuar for JP and Ω Weapon for one vault reward per win. Pick your priority rewards before the fights scale up.',
    ],
    routeSections: [
      {
        area: 'Clear save and Harmonia',
        details: [
          'Load your Clear Game File and take the portal to the Dark Gate, then return via Castle Avalon to the airship. Land in Harmonia and go down the stairs inside the northeast house to reach the Developers’ Room.',
          'Upstairs, find the Programmer in the back of the left room. Answer Yes to every question for the Dirty Magazine; a No starts a gag fight. Check the frozen tester group in the same wing for the non-playable Tester gag job. Talk to the staff upstairs, in the tavern and on the lower floor to see the optional encounters. Nothing here is required for the arena.',
        ],
      },
      {
        area: 'Gladiators’ Hall approach and service loop',
        details: [
          'How Gladiators’ Hall works: this postgame arena houses three repeatable superboss doors that permanently grow stronger from Lv. 1 to Lv. 6 as you defeat them. Winning drops Adamantite for ultimate armor, infinite Moogle Coins (letting you reach 204 JP to master every Job and unlock 6-slot Jobless on 2012 mobile), and one Vault treasure per Ω Weapon victory.',
          'Return to the Dark Gate and take the southwest teleporter next to the Despair portal to Void Castle Lux. In the castle’s main hall take the northwest room, speak to the rearmost of the three moogles, and agree to warp.',
          'The central moogle explains the arena; heal at the pot and save. The south pad returns to Castle Lux. The southeast supplies vendor has Elixirs and Fuuga Shurikens for 50,000 gil each, plus Dry Ethers, X-Potions, Cottages, status cures, and cheaper shurikens. Mog beside the vendor trades 1 Moogle Coin for +3 JP for all eight heroes.',
          'Visit the southwest dwarf with Adamantite. Armlet and Bangle cost 1 each; Shield, Helm, Hat, and Tiara cost 2 each; Armor, Vest, and Robe cost 3 each (19 pieces total for all nine). Start with protection for the tank and the most fragile healer.',
        ],
      },
      {
        area: 'Level scaling',
        details: [
          'All three bosses start at Lv. 1. Repeat wins permanently raise their levels to Lv. 6. Adamantoise and Ω Weapon go up every two wins (Lv. 6 after ten wins); Gigantuar every three wins (Lv. 6 after fifteen). Item drops remain one to three regardless of level. Take key Ω rewards and exchange the early Gigantuar coins before trying to finish an undertrained team at Lv. 6. Farm the coins for 204 JP if aiming for six-slot Jobless on 2012 mobile.',
        ],
      },
      {
        area: 'Left door: Adamantoise',
        details: [
          'Equip the Dark Knight on Draw Attacks with a Ribbon or Heroic Shield and use a pair of fast healers. Physical hits draw Bite (Poison/Confuse), spells draw Brain Crush (Berserk/Confuse). Refill HP before Temblor and leave one healer ready after its Stun. Use magic to bypass its hard shell or boost heavy hitters with War Cry. Take the 1–3 Adamantite to the dwarf between fights.',
        ],
      },
      {
        area: 'Right door: Gigantuar',
        details: [
          'Use the back row and Protect for Knockdown; Shell will not help against it. Two fast healers prepare for repeated 1000 Needles and the possibility of back-to-back Knockdowns. Use accurate attacks such as Final Heaven, Phantom Rush or Midareyuki instead of relying on normal hits against its late-level evasion. Trade the 1–3 Moogle Coins with Mog and spend JP on the jobs you use most before farming the next level.',
        ],
      },
      {
        area: 'Center door: Ω Weapon',
        details: [
          'Bring two healers/revivers, a Draw Attacks tank and two attackers; take status protection and MP items. In its first phase prioritize Shell against Ultima, Holy and Meteor. At higher levels, heal as soon as Soul Despair signals the change, then prepare for Light Pillar → Terra Break → Omega Drive → Dispelga → two attacks. Use Draw Attacks on the big single-target windows; switch to Protect and consider Defend after Terra Break for Omega Drive. Restore buffs after Dispelga.',
          'Vault: Open or claim exactly one reward after a win. Start with Ultima Weapon for the raised damage cap, then Heroic Shield for status protection. Pick Ribbon or Hermes’ Sandals on early wins if your healers need them. The other one-time alcoves are Longinus, Ragnarok, Apocalypse, Mutsunokami, God Hands, Artemis’ Bow and Loki’s Harp; choose the weapons your jobs can use first. Ribbon, Hermes’ Sandals and Megalixir chests can each be chosen again on later wins.',
        ],
      },
    ],
    pickups: [
      {
        id: 'ms-02',
        name: 'Developers’ Room Cleared (Dirty Magazine & Gag Battles)',
        location: 'Harmonia NE House (Postgame Clear Save)',
        optional: true,
        category: 'gear',
      },
      {
        id: 'ms-10',
        name: 'Adamantoise Lv. 6 Defeated (270,000 HP)',
        location: 'Gladiators’ Hall — reaches Lv. 6 after 10 wins (+1 Lv / 2 wins)',
        optional: true,
        category: 'boss',
      },
      {
        id: 'ms-11',
        name: 'Gigantuar Lv. 6 Defeated (200,000 HP)',
        location: 'Gladiators’ Hall — reaches Lv. 6 after 15 wins (+1 Lv / 3 wins)',
        optional: true,
        category: 'boss',
      },
      {
        id: 'ms-12',
        name: 'Ω Weapon Lv. 6 Defeated (360,000 HP)',
        location: 'Gladiators’ Hall — reaches Lv. 6 after 10 wins (+1 Lv / 2 wins)',
        optional: true,
        category: 'boss',
      },
    ],
    boss: {
      name: 'Ω Weapon',
      hp: '360,000 HP (Max Lv. 6; scales Lv. 1 → Lv. 6)',
      weakness: 'None',
      threats: 'Phase 1 (>50% HP): chaotic 2–3× Ultima, Holy, Meteor, Blaster (Paralyze/Death). At 50% HP: Soul Despair (<10 HP to all) → Phase 2 fixed physical loop: Light Pillar (9,999 KO) → Terra Break (16 random hits) → Omega Drive → Dispelga.',
      strategy: [
        'Recommended Lv. 99 with Heroic Shield / Ribbons and Hermes’ Sandals; use a Dark Knight with Draw Attacks to soak Phase 2 Light Pillar and Terra Break.',
        'Prioritize Shell in Phase 1 and Protect + Defend ahead of Omega Drive in Phase 2; burst past 9,999 with Ultima Weapon + War Cry + Final Heaven (or Doublehand / Recollect on 6-slot Jobless).',
      ],
    },
    inlineEnemies: ['Adamantoise', 'Gigantuar', 'Ω Weapon'],
    storyModeEssential: false,
  },
];
