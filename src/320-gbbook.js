const GB_BOOK = {
  title: "The Witch of Punish",
  start: "start",
  items: {
    charm: ["Hesk's Charm", "🧿", "A knot of red thread and rowan. It will turn one curse aside."],
    locket: ["Tarnished Locket", "📿", "Engraved inside: “Agnes, our light. P, ”. The rest is worn away."],
    poppet: ["Pin-stuck Poppet", "🪆", "A straw doll stuck with blackthorn pins. It is warm to the touch."],
    register: [
      "Torn Register Page",
      "📜",
      "A burnt page from the town rolls. One line survives: “PUNISH: struck from the rolls by order of the Council.”",
    ],
    cryptkey: ["Iron Crypt Key", "🗝️", "A heavy key on a loop of black ribbon."],
    crowfeather: ["White Crow Feather", "🪶", "Pure white. The witch’s crows are all black, except one."],
    note: ["Hanged Man's Note", "✉️", "“She does not want gold. She wants them to REMEMBER.”"],
    map: [
      "Drowned Map",
      "🗺️",
      "Waterlogged, but a village is marked across the marsh where no village should be. A map-maker's mark in the corner: a compass rose with a tower in it, and the initials Y. M.",
    ],
    ring: ["Mother's Ring", "💍", "A plain iron wedding ring. Agnes's mother wore it until the end."],
    clapper: ["Bell Clapper", "🔔", "The iron tongue of Punish church bell. It once called a village that never came."],
    doll: ["Willow Doll", "🧸", "Agnes's doll, worn smooth by small hands."],
    hutkey: ["Blue Door Key", "🔑", "Wat's key to Agnes's old home."],
    wisppick: ["Marsh Thief's Picks", "🪝", "Slender steel picks, a little rusty. They never break.", { pick: 12 }],
    skelpick: ["Thief's Skeleton Pick", "🦴", "A lock pick carved from a finger bone. It bends, but it never breaks.", { pick: 15 }],
    whkey: ["Warehouse Key", "🔑", "Tobin’s spare key to the Council warehouse on the docks."],
    pass: ["Ferryman's Token", "🪙", "A bone disc with a heron carved on it. Crane’s promise of passage."],
  },
  s: {
    start: {
      t: "Friday night at the Drunken Boar. The fire is warm, the ale is cheap and your purse is lighter than you'd like. Then the door crashes open and a woman stumbles in, mud to her knees, eyes wild. “The Witch of Punish!” she screams. “She's come for us! She's come for my boy!” The room goes silent. A mug hits the floor.",
      c: [
        { t: "Run outside after her", to: "outside" },
        { t: "Stay seated and listen to the whispers", to: "listen" },
      ],
    },
    listen: {
      t: "The drinkers lean together. “Third one this week,” mutters a farmer. “Tobin's barley rotted black overnight. The well tastes of graves. And now the children won't wake.” An old man spits into the fire. “The Witch of Punish. My father said she'd come back.” Nobody asks what Punish means. Everybody knows it means trouble.",
      set: ["gossip"],
      c: [
        { t: "Go outside", to: "outside" },
        { t: "Ask the old man what he knows", to: "oldman" },
      ],
    },
    oldman: {
      t: "The old man squints at you. “Father said there was a girl, once. A witch-girl. Said the Council punished her people, and she swore she'd punish us back.” He drains his cup. “That's all I know. That's all anybody's allowed to know.” He won't say another word.",
      set: ["oldman"],
      c: [{ t: "Go outside", to: "outside" }],
    },
    outside: {
      t: "Lanterns bob in the square. A crowd has gathered around the woman, who is on her knees by the dry fountain, sobbing. A big man in a miller's apron is shouting about the Council. Above the rooftops, against the moon, a flock of crows circles the church tower without a sound.",
      c: [
        { t: "Comfort the woman", to: "martha" },
        { t: "Watch the crows", to: "crows" },
        { t: "Look around the square", to: "square" },
      ],
    },
    martha: {
      t: "Her name is Martha. “My Pip,” she sobs. “He went to sleep last night and he won't wake. He's cold, so cold. And there's a mark on his wrist: a crooked letter, like a P with a tail.” She grips your arm. “Mother Hesk says it's a curse. Please. Nobody else will help us.”",
      set: ["martha", "mark"],
      c: [
        { t: "Promise to help her", to: "promise" },
        { t: "Say nothing and walk to the square", to: "square" },
      ],
    },
    promise: {
      t: "“I'll find who did this,” you hear yourself say. Martha presses something into your hand: three silver coins, all she has. “For your trouble,” she whispers. You feel braver already.",
      gold: 3,
      luck: 1,
      set: ["promised"],
      c: [{ t: "Go to the square", to: "square" }],
    },
    crows: {
      t: "You watch the crows. They circle the tower once, twice, then every head turns towards you at once. A hundred black eyes. One crow among them is white as bone. It drops a feather, and the whole flock flies off east, towards the river and the marsh beyond.",
      c: [
        { t: "Chase the falling white feather", to: "feather", luck: ["feather", "featherlost"] },
        { t: "Let it go and look around the square", to: "square" },
      ],
    },
    feather: {
      t: "You snatch the white feather out of the air just before it hits the cobbles. It is cold, and when you hold it you hear, very faintly, a woman humming a lullaby. You tuck it safely away.",
      give: ["crowfeather"],
      c: [{ t: "Go to the square", to: "square" }],
    },
    featherlost: {
      t: "The feather twists in the wind and drifts into a rain barrel. By the time you fish it out it has gone black and crumbles to soot in your fingers.",
      c: [{ t: "Go to the square", to: "square" }],
    },
    square: {
      t: "Millbrook's square: the tavern behind you, the chapel on the hill, the healer's house with its green door, the well in the middle and the lane down to the docks. Out past the houses, the miller's fields stretch dark under the moon. Where will you go?",
      c: [
        { t: "Mother Hesk's house (the healer)", to: "healer", not: "healer" },
        { t: "The town well", to: "well", not: "well" },
        { t: "Tobin's fields", to: "fields", not: "fields" },
        { t: "The chapel on the hill", to: "chapel", not: "chapel" },
        { t: "The docks", to: "docks" },
      ],
    },
    healer: {
      t: "Mother Hesk's house smells of smoke and sage. Five children lie on straw mats, pale as candles, each with the same crooked mark on the wrist. Hesk is ancient and fierce. “Another hero,” she sniffs. “Well? Are you going to stand there or are you going to be useful?”",
      set: ["healer"],
      c: [
        { t: "Offer her holy water", to: "hwater", tool: "holy_water", use: 1 },
        { t: "Ask her about the witch", to: "heskwitch" },
        { t: "Look at the children more closely", to: "children" },
        { t: "Leave", to: "square" },
      ],
    },
    hwater: {
      t: "Hesk takes the flask and sprinkles it on the children's marks. They hiss and smoke. Pip, Martha's boy, opens his eyes for one heartbeat and whispers “Agnes...” before he sinks back. Hesk stares at you. “That's a name. That's something.” She ties a charm of red thread around your wrist.",
      give: ["charm"],
      set: ["agnes"],
      luck: 1,
      c: [
        { t: "Ask her about the witch", to: "heskwitch" },
        { t: "Leave", to: "square" },
      ],
    },
    children: {
      t: "You lean over the nearest child. The mark on her wrist moves. It crawls like ink in water. Before you can pull back, a cold thread of shadow leaps from the mark into your own hand.",
      c: [{ t: "Shake it off", to: "childcurse", skill: ["childok", "childcurse"] }],
    },
    childok: {
      t: "You snatch your hand back and the shadow snaps like a cobweb. Hesk nods, impressed. “Quick hands. You might live yet.”",
      c: [
        { t: "Ask her about the witch", to: "heskwitch" },
        { t: "Leave", to: "square" },
      ],
    },
    childcurse: {
      t: "The shadow sinks into your skin and leaves a faint crooked mark. You feel suddenly old and tired.",
      stam: -3,
      set: ["cursed"],
      c: [
        { t: "Ask her about the witch", to: "heskwitch" },
        { t: "Leave", to: "square" },
      ],
    },
    heskwitch: {
      t: "“The Witch of Punish,” Hesk says slowly, as if tasting the words. “That's what they call her. My grandmother would never say that word: Punish. She'd cross herself and change the subject.” She hands you a heel of bread. “If you want answers, the chapel keeps the old town rolls. And Father Odo keeps secrets.”",
      stam: 2,
      set: ["heskclue"],
      c: [{ t: "Leave", to: "square" }],
    },
    well: {
      t: "The well in the middle of the square has a rope with no bucket. The water far below is black and still, and it smells of wet earth and something older. As you lean closer you think you see a pale shape, deep down, looking back up at you.",
      set: ["well"],
      c: [
        { t: "Climb down on your own rope", to: "wellrope", tool: "gb_rope" },
        { t: "Lean in for a closer look", to: "wellglint", luck: ["wellglint", "wellgrab"] },
        { t: "Leave it alone", to: "square" },
      ],
    },
    wellrope: {
      t: "You tie your rope to the winch and lower yourself into the dark. Halfway down, a ledge: a little hollow in the stones, and in it, wrapped in rotten cloth, a tarnished silver locket. Something below the water stirs, but lets you go.",
      give: ["locket"],
      c: [{ t: "Climb back up", to: "square" }],
    },
    wellglint: {
      t: "Far below, something glints: silver, caught on a ledge just above the waterline. You could reach it with a rope. Or you could stretch very, very far.",
      c: [
        { t: "Climb down on your own rope", to: "wellrope", tool: "gb_rope" },
        { t: "Stretch for it", to: "wellstretch", skill: ["wellstretch", "wellgrab"] },
        { t: "Leave it", to: "square" },
      ],
    },
    wellstretch: {
      t: "You hook a leg over the wall and stretch until your shoulder screams. Your fingertips close around a tarnished silver locket. You scrape your arm raw on the stones hauling yourself back up.",
      stam: -2,
      give: ["locket"],
      c: [{ t: "Back to the square", to: "square" }],
    },
    wellgrab: {
      t: "A white hand shoots out of the black water and grabs your wrist. It pulls. You brace against the wall as a DROWNED THING hauls itself up the shaft towards you.",
      fight: { n: "Drowned Thing", sk: 6, st: 6, win: "wellwin" },
    },
    wellwin: {
      t: "The drowned thing lets go and slides back into the dark with a sigh like a child's. Clutched in its fingers when it fell was a tarnished silver locket, now lying on the well wall.",
      give: ["locket"],
      c: [{ t: "Back to the square", to: "square" }],
    },
    fields: {
      t: "Tobin's barley stands black and rotten under the moon. In the middle of the field, a scarecrow. You're almost sure it was facing the other way when you arrived.",
      set: ["fields"],
      c: [
        { t: "Walk up to the scarecrow", to: "scarecrow" },
        { t: "Search the field edges", to: "fieldedge" },
        { t: "Go back to town", to: "square" },
      ],
    },
    scarecrow: {
      t: "Its head creaks round. Straw arms rise. The SCARECROW lurches off its pole with a sickle in its hand.",
      fight: { n: "Scarecrow", sk: 7, st: 8, win: "scarewin", flee: "square" },
    },
    scarewin: {
      t: "The scarecrow collapses into a heap of rags. Stuffed inside its chest is a little straw doll, stuck all over with blackthorn pins. It is warm, like something alive.",
      give: ["poppet"],
      c: [
        { t: "Burn the poppet with a torch", to: "burn", tool: "gb_torch", use: 1 },
        { t: "Keep it", to: "square" },
      ],
    },
    burn: {
      t: "The poppet shrieks as it burns. Across the field, the barley rustles, and for a moment it looks golden again. Somewhere far to the east, someone screams in rage. The witch felt that.",
      take: ["poppet"],
      set: ["burned"],
      luck: 2,
      c: [{ t: "Back to town", to: "square" }],
    },
    fieldedge: {
      t: "At the edge of the field you find Tobin the miller, drunk and furious, kicking at a fence post. “Forty years!” he shouts at nobody. “Forty years and the Council still won't say it! My grandfather built that bridge, and they made him burn it!”",
      c: [
        { t: "“What bridge?”", to: "tobin" },
        { t: "Leave him to it", to: "square" },
      ],
    },
    tobin: {
      t: "Tobin glares at you, then sags. “The old bridge over the marsh. Burned the night of the fever, so nothing could cross. Grandad never slept right after.” He waves at the dark. “Ask Old Crane at the docks. He was there. He was a boy.”",
      set: ["bridge"],
      c: [
        { t: "“And the Council warehouse on the docks?”", to: "tobinkey" },
        { t: "Back to town", to: "square" },
      ],
    },
    tobinkey: {
      t: "“Full of MY grain, while the town starves!” Tobin fumbles at his belt and throws you a key. “Spare. Go and look for yourself. Then tell the town what you saw.”",
      give: ["whkey"],
      c: [{ t: "Back to town", to: "square" }],
    },
    chapel: {
      t: "The chapel on the hill is dark except for one candle. Father Odo, thin and grey, flinches when you enter. “We are closed,” he says, which is not something chapels say. Behind the altar, a stair leads down to an iron door: the crypt.",
      set: ["chapel"],
      c: [
        { t: "Ask Father Odo about the witch", to: "odo" },
        { t: "Try the crypt door", to: "cryptdoor" },
        { t: "Leave", to: "square" },
      ],
    },
    odo: {
      t: "“There is no witch,” Odo says too quickly. “There are only… sins. Old ones. The Council decided long ago that some things are better forgotten.” His hands are shaking. He keeps glancing at the crypt stair.",
      c: [
        { t: "Show him the locket", to: "odolocket", has: "locket" },
        { t: "Press him harder", to: "odopress", skill: ["odopress", "odothrow"] },
        { t: "Leave", to: "square" },
      ],
    },
    odolocket: {
      t: "Odo goes white when he sees the locket. “Agnes,” he breathes. “Where did you… no. Don't tell me.” He takes a key from his robe and presses it into your hand. “The rolls are in the crypt. I can't look at them any more. You do it.”",
      give: ["cryptkey"],
      c: [
        { t: "Go down to the crypt", to: "crypt" },
        { t: "Leave", to: "square" },
      ],
    },
    odopress: {
      t: "You lean close. Odo crumbles. “Fine! The crypt. The old rolls. Take the key and leave me be.” He shoves an iron key at you.",
      give: ["cryptkey"],
      c: [
        { t: "Go down to the crypt", to: "crypt" },
        { t: "Leave", to: "square" },
      ],
    },
    odothrow: {
      t: "Odo straightens up. “Out,” he says, in a voice much bigger than he is, and two burly bell-ringers appear from the vestry to see you to the door.",
      c: [
        { t: "Back to the square", to: "square" },
        { t: "Sneak back in and try the crypt door", to: "cryptdoor" },
      ],
    },
    cryptdoor: {
      t: "The crypt door is solid iron, with a big old lock thick with rust.",
      c: [
        { t: "Use the crypt key", to: "crypt", has: "cryptkey" },
        { t: "Pick the lock", pick: "crypt", to: "crypt", fail: "cryptdoor" },
        { t: "Give up", to: "square" },
      ],
    },
    crypt: {
      t: "The crypt is dry and still. Shelves of mouldering ledgers line the walls: the town rolls, a hundred years of births and deaths. One volume has been burned, its spine charred black. A single page survives at the back.",
      c: [
        { t: "Read the burnt page", to: "register" },
        { t: "Search the tombs", to: "tombgold", luck: ["tombgold", "tombrat"] },
      ],
    },
    register: {
      t: "The surviving line, in a careful clerk's hand: “PUNISH: struck from the rolls, all souls, by order of the Council, in the year of the fever.” Punish. Not a punishment. A place. A whole village, wiped out with a stroke of a pen.",
      give: ["register"],
      set: ["twist1"],
      c: [
        { t: "Search the tombs", to: "tombgold", luck: ["tombgold", "tombrat"] },
        { t: "Leave the crypt", to: "square" },
      ],
    },
    tombgold: {
      t: "In a cracked tomb you find a purse of old coins, left as an offering to someone long forgotten, and the skeleton of a thief still clutching a pick carved from bone. They won't mind. Probably.",
      gold: 12,
      give: ["skelpick"],
      c: [{ t: "Leave the crypt", to: "square" }],
    },
    tombrat: {
      t: "A tomb lid shifts, and a GIANT RAT the size of a dog boils out of the dark.",
      fight: { n: "Giant Rat", sk: 5, st: 5, win: "ratwin" },
    },
    ratwin: { t: "The rat lies still. You decide the tombs can keep their secrets.", c: [{ t: "Leave the crypt", to: "square" }] },
    docks: {
      t: "The docks are quiet. A single ferry, flat and black, is tied up at the end of the jetty. Its owner, a stooped old man with a heron's neck, is mending a net by lantern light. A sign: FERRY TO THE MARSH LANDS, DAWN. A warehouse stands dark behind you, its door chained.",
      c: [
        { t: "Talk to the ferryman", to: "crane" },
        { t: "Try the warehouse door", to: "warehouse" },
        { t: "Go back to the square", to: "square" },
        { t: "Leave town by the causeway road on foot", to: "causeway", need: "readyleave" },
      ],
    },
    crane: {
      t: "“Old Crane,” he says without looking up. “Ferry's at dawn. Where are you headed?” You tell him: to find the Witch of Punish. His needle stops. “Punish,” he says. “You'll not find it on any map, son. They made sure of that.”",
      set: ["crane", "readyleave"],
      c: [
        { t: "Show him the locket", to: "cranelocket", has: "locket" },
        { t: "Show him the register page", to: "cranereg", has: "register" },
        { t: "Offer to pay for passage (10 gold)", to: "cranepay", gold: 10 },
        { t: "Leave", to: "docks" },
      ],
    },
    cranelocket: {
      t: "Crane takes the locket and turns it over in his old hands for a long time. “Agnes,” he says at last. “I knew an Agnes. A little girl with a laugh like a bell.” He gives it back and presses a bone token into your palm. “Be here at dawn. I'll take you. No charge.”",
      give: ["pass"],
      set: ["cranefriend"],
      c: [{ t: "Wait for dawn", to: "dawn" }],
    },
    cranereg: {
      t: "Crane reads the burnt line twice. His jaw sets. “So they wrote it down after all. Cowards.” He hands you a bone token. “Dawn. I'll take you. And I'll tell you what that page doesn't.”",
      give: ["pass"],
      set: ["cranefriend"],
      c: [{ t: "Wait for dawn", to: "dawn" }],
    },
    cranepay: {
      t: "You count out ten gold. Crane pockets it without a word and hands you a bone token. “Dawn. Don't be late. I don't wait.”",
      give: ["pass"],
      c: [
        { t: "Wait for dawn", to: "dawn" },
        { t: "Look around the town a little more", to: "square" },
      ],
    },
    warehouse: {
      t: "The warehouse door is chained, the padlock new and heavy. Through a crack you see crates stamped with the Council's seal.",
      c: [
        { t: "Use Tobin's key", to: "whinside", has: "whkey" },
        { t: "Pick the padlock", pick: "warehouse", to: "whinside", fail: "warehouse" },
        { t: "Leave it", to: "docks" },
      ],
    },
    whinside: {
      t: "Inside: grain. Sacks and sacks of good grain, while the town goes hungry. And on a desk, a waterlogged map, as if someone fished it from the river. Across the marsh, someone has drawn a little village and scratched it out in angry ink. In the corner, half washed away, is a map-maker's mark: a little compass rose with a tower in the middle of it, and the initials Y. M.",
      give: ["map"],
      gold: 5,
      c: [{ t: "Leave quietly", to: "docks", luck: ["docks", "whguard"] }],
    },
    whguard: {
      t: "A COUNCIL GUARD with a cudgel steps out of the shadows. “Thief!”",
      fight: { n: "Council Guard", sk: 7, st: 7, win: "docks", flee: "square" },
    },
    dawn: {
      t: "You doze on a coil of rope until the sky turns grey. The crows come back at first light, a black river of them heading east. Crane unties the ferry. “Step aboard,” he says, “if you're sure.”",
      set: ["bm1"],
      c: [
        { t: "Board the ferry", to: "ferry", has: "pass" },
        { t: "Change your mind and take the causeway road", to: "causeway" },
      ],
    },
    ferry: {
      t: "The ferry slides out into the river mist. For a long while Crane says nothing. Then: “There was a village across the marsh, forty years back. Punish, it was called. Good people. Basket-weavers, eel-catchers.”",
      c: [{ t: "Let him tell it", to: "story" }],
    },
    story: {
      t: "“Then the fever came. Punish got it first. Millbrook's Council panicked. They burned the bridge, sank the boats, posted guards on the road. Nobody in, nobody out. They let a whole village die so the fever couldn't cross.” He spits into the water. “And then they struck Punish off the rolls, so nobody would ever have to remember.”",
      set: ["twist"],
      c: [{ t: "“And the witch?”", to: "story2" }],
    },
    story2: {
      t: "“One girl lived. Agnes. Her mam was the wise-woman. She taught Agnes the old ways before the end.” Crane's eyes are wet. “She's been out there forty years with the eels and the ghosts. Now she's come back to make Millbrook remember. The Witch OF Punish. Not the witch who punishes.” He laughs bitterly. “Though she does that too.”",
      luck: 1,
      c: [{ t: "Look out over the water", to: "river" }],
    },
    river: {
      t: "The river widens into the marsh. Reeds close in on both sides. Something big moves under the boat, and Crane grips his pole. “Eel,” he says. “Big one. She's not happy we're here.”",
      c: [
        { t: "Help Crane push on", to: "eel", skill: ["rivercalm", "eel"] },
        { t: "Throw some food overboard to distract it", to: "rivercalm", tool: "food", use: 1 },
      ],
    },
    eel: {
      t: "A GIANT EEL rears out of the water, jaws wide enough to swallow you whole.",
      fight: { n: "Giant Eel", sk: 8, st: 9, win: "rivercalm" },
    },
    rivercalm: {
      t: "The water goes still. Crane poles you through a gap in the reeds to a rotten landing stage. “This is as far as I go,” he says. “The marsh is hers. Mind the lights. And mind the Hermit. He's half mad, but he knows the paths.”",
      c: [{ t: "Step onto the landing", to: "swampedge" }],
    },
    causeway: {
      t: "The causeway road runs east out of Millbrook along a raised bank of earth, with black water on both sides. It is a long walk. By midday you are tired, by dusk you are hungry, and you have the feeling you are being followed.",
      stam: -2,
      c: [
        { t: "Press on through the night", to: "wolves" },
        { t: "Make camp at the old waystone", to: "waystone" },
      ],
    },
    wolves: {
      t: "Eyes in the dark. A pack of BOG WOLVES, thin and grey, slinks onto the causeway ahead of you. The biggest one steps forward.",
      fight: { n: "Bog Wolf", sk: 7, st: 7, win: "gibbet", flee: "waystone" },
    },
    waystone: {
      t: "You make camp in the lee of an old waystone carved with a heron, the same heron as Crane's token. Someone has scratched beneath it: “P, 3 MILES” and then, in fresher scratches, “NO PASSAGE BY ORDER”.",
      c: [
        { t: "Eat and rest", to: "rest", tool: "food", use: 1 },
        { t: "Sleep without eating", to: "sleepcold" },
      ],
    },
    rest: {
      t: "You eat and sleep well, back against the warm stone. In your dream a girl with a laugh like a bell shows you the way across the marsh.",
      stam: 4,
      set: ["dream"],
      c: [{ t: "Set off at first light", to: "gibbet" }],
    },
    sleepcold: { t: "You sleep badly, cold and hungry, and wake stiff.", stam: -1, c: [{ t: "Set off at first light", to: "gibbet" }] },
    gibbet: {
      t: "Where the causeway meets the marsh, a crossroads, and on it an old gibbet. A skeleton in rags hangs there, swaying, though there is no wind. Pinned to its chest is a note.",
      c: [
        { t: "Take the note", to: "note" },
        { t: "Walk past quickly", to: "tollman" },
      ],
    },
    note: {
      t: "You unpin the note. It reads: “She does not want gold. She wants them to REMEMBER.” As you step back, the skeleton's jaw drops open and it whispers, “thank you”. Then it is still again.",
      give: ["note"],
      luck: 1,
      c: [{ t: "Go on", to: "tollman" }],
    },
    tollman: {
      t: "Beyond the crossroads a huge, mossy BRIDGE-KEEPER squats in the middle of the path: half man, half tree stump, with a lantern on a pole. “Toll,” it grunts. “Five gold. Or a fight.”",
      c: [
        { t: "Pay five gold", to: "swampedge", gold: 5 },
        { t: "Fight", to: "tollfight" },
        { t: "Show it the heron token", to: "swampedge", has: "pass" },
      ],
    },
    tollfight: { t: "The Bridge-Keeper grins with a mouth full of moss.", fight: { n: "Bridge-Keeper", sk: 8, st: 10, win: "tollwin" } },
    tollwin: {
      t: "The Bridge-Keeper topples into the marsh with a splash and a sigh, and slowly sinks. Its lantern lies on the path, still burning.",
      gold: 6,
      c: [{ t: "Take the lantern and go on", to: "swampedge" }],
    },
    swampedge: {
      t: "You stand at the edge of the marsh. Will-o-wisps drift between dead trees. To the north, smoke rises from a hut on stilts: the Hermit's, it must be. To the east a church tower leans out of the water like a drunk. To the south, the roofs of abandoned huts. Somewhere beyond it all lies the drowned village of Punish.",
      set: ["bm2"],
      c: [
        { t: "Climb up to the Hermit's hut", to: "hermit", not: "hermit" },
        { t: "Wade out to the sunken church", to: "church", not: "church" },
        { t: "Walk to the abandoned huts", to: "huts", not: "huts" },
        { t: "Follow the will-o-wisps", to: "wisps", not: "wisps" },
        { t: "Set out across the Black Mere towards Punish", to: "mere" },
      ],
    },
    hermit: {
      t: "A ladder of lashed branches leads up to the hut. Before you reach the top, an arrow thuds into the rung by your hand. “Far enough,” says a cracked voice. A wild-bearded man glares down at you over a bow. A huge black dog growls beside him. “Millbrook stink on you. What do you want?”",
      set: ["hermit"],
      c: [
        { t: "Show him the white crow feather", to: "hfeather", has: "crowfeather" },
        { t: "Offer him some food", to: "hfood", tool: "food", use: 1 },
        { t: "“I've come to stop the witch.”", to: "hangry" },
      ],
    },
    hfeather: {
      t: "The Hermit lowers the bow. “That's Snowdrop's,” he whispers. “Her crow. She only drops a feather for someone she wants found.” He waves you up. Inside, the hut is full of drying eels and children's toys carved from reed. “Sit. I'm Wat. And Agnes is my sister's girl.”",
      set: ["wat"],
      c: [{ t: "Listen", to: "watstory" }],
    },
    hfood: {
      t: "The Hermit eyes your food, then you. Hunger wins. He wolfs it down at the top of the ladder, the dog drooling beside him. “Well,” he says, wiping his beard, “Millbrook folk don't usually share. Come up.”",
      set: ["wat"],
      c: [{ t: "Go in", to: "watstory" }],
    },
    hangry: {
      t: "“Stop her?” The Hermit laughs like a crow. “Forty years too late for stopping anything.” He whistles, and the dog comes down the ladder at you.",
      fight: { n: "Black Marsh Hound", sk: 7, st: 7, win: "hdog", flee: "swampedge" },
    },
    hdog: {
      t: "The hound limps back up the ladder, whimpering. The Hermit stares at you for a long moment. “You didn't kill him,” he says. “Huh.” He lowers the bow. “Come up, then. Before I change my mind.”",
      set: ["wat"],
      c: [{ t: "Go up", to: "watstory" }],
    },
    watstory: {
      t: "“I was out on the mere the night the fever came,” Wat says. “Came back to find the bridge burned and Millbrook guards on the road. I could do nothing. Nothing. Agnes was nine. She lived because her mother put her in the church tower with the bell, above the bad air.” He rubs his eyes. “She's not evil. She's grieving. Grief and power are a terrible pair.”",
      c: [
        { t: "Show him the locket", to: "watlocket", has: "locket" },
        { t: "Ask how to find Punish", to: "watpath" },
        { t: "Ask how to break the curse", to: "watcurse" },
      ],
    },
    watlocket: {
      t: "Wat holds the locket to his cheek. “My sister's. She gave it to Agnes.” He pulls a plain iron ring from his own finger. “Then take this. Her mother's wedding ring. I took it from her hand when we buried her. Agnes should have it back.”",
      give: ["ring"],
      luck: 1,
      c: [
        { t: "Ask how to find Punish", to: "watpath" },
        { t: "Ask how to break the curse", to: "watcurse" },
      ],
    },
    watpath: {
      t: "“Across the Black Mere. The causeway is sunk. You walk on the old posts, and only the ones with a heron carved on them. Step anywhere else and the mere takes you.” He presses a hut key into your hand. “And go by the eel-catchers' huts. Agnes' old home is the one with the blue door. There's something there she'll want.”",
      set: ["path"],
      give: ["hutkey"],
      c: [
        { t: "Ask how to break the curse", to: "watcurse", not: "curseinfo" },
        { t: "Thank him and leave", to: "swampedge" },
      ],
    },
    watcurse: {
      t: "“A curse like hers is tied to a name and a memory,” Wat says. “Bring her three things from the life she lost: her mother's ring, the bell that kept her alive, the toy she slept with, and say her true name, the one in the church book. Then she might let go.” He looks at you hard. “Or she might kill you. Grief is like that.”",
      set: ["curseinfo"],
      c: [
        { t: "Ask how to find Punish", to: "watpath", not: "path" },
        { t: "Thank him and leave", to: "swampedge" },
      ],
    },
    church: {
      t: "The church stands up to its windows in black water, leaning hard to one side. The belfry is above the waterline; the great door is under it. A green light flickers inside, and you can hear, faintly, someone praying.",
      set: ["church"],
      c: [
        { t: "Climb up and drop into the belfry with your rope", to: "belfry", tool: "gb_rope" },
        { t: "Dive down to the great door", to: "dive", skill: ["dive", "divebad"] },
        { t: "Leave it", to: "swampedge" },
      ],
    },
    dive: {
      t: "You take a deep breath and dive. The water is cold enough to stop your heart. You find the door, haul it open and kick up into the nave, gasping, into a pocket of air beneath the roof.",
      stam: -1,
      c: [{ t: "Look around", to: "nave" }],
    },
    divebad: {
      t: "Weed tangles your legs. Your lungs burn. You tear free at the last moment and burst up into the nave, half drowned.",
      stam: -4,
      c: [{ t: "Look around", to: "nave" }],
    },
    belfry: {
      t: "You tie your rope to the weathervane and lower yourself into the belfry. Up here it is dry. A great cracked bell hangs from a rotten beam, and scratched into the wood beneath it, in a child's hand: “AGNES. I AM STILL HERE. I AM STILL HERE.” Below, a stair leads down into the green-lit nave.",
      c: [
        { t: "Take the clapper from the bell", to: "clapper" },
        { t: "Go down to the nave", to: "nave" },
      ],
    },
    clapper: {
      t: "You work the iron clapper free. It is heavy and cold, and when you hold it you hear the ghost of one great BONG, rolling out over the marsh forty years ago, calling a village that never came.",
      give: ["clapper"],
      c: [{ t: "Go down to the nave", to: "nave" }],
    },
    nave: {
      t: "The nave is half flooded. Pews float. At the altar, a figure in rotten vestments is praying in a voice like water in a drain: the DROWNED PRIEST of Punish. He turns. His eyes are two green lights. “Have you come to ring the bell?” he gurgles. “Too late. Too late.”",
      c: [
        { t: "Sprinkle holy water on him", to: "priestrest", tool: "holy_water", use: 1 },
        { t: "Fight him", to: "priestfight" },
        { t: "Read the font while he prays", to: "font", luck: ["font", "priestfight"] },
      ],
    },
    priestfight: {
      t: "The Drowned Priest rises from the water, arms wide.",
      fight: { n: "Drowned Priest", sk: 8, st: 9, win: "priestwin" },
    },
    priestwin: {
      t: "The priest collapses into a heap of weed and rags, and the green light goes out of him. The water around the altar stills.",
      c: [
        { t: "Read the font", to: "font" },
        { t: "Climb up to the belfry", to: "belfry2", not: "clapper" },
        { t: "Leave the church", to: "swampedge" },
      ],
    },
    priestrest: {
      t: "The holy water hisses on his vestments. The priest stops. “Oh,” he says, in a man's ordinary voice. “Oh, it's Sunday.” He smiles, and fades, and the green light goes with him. Somewhere you hear a bell, once, very far away.",
      luck: 2,
      c: [
        { t: "Read the font", to: "font" },
        { t: "Climb up to the belfry", to: "belfry2", not: "clapper" },
        { t: "Leave the church", to: "swampedge" },
      ],
    },
    belfry2: {
      t: "The stair to the belfry is slick but sound. The great cracked bell hangs above you.",
      c: [{ t: "Take the clapper from the bell", to: "clapper2" }],
    },
    clapper2: {
      t: "You work the heavy iron clapper free and climb back down through the water and out.",
      give: ["clapper"],
      stam: -1,
      c: [{ t: "Back to the marsh", to: "swampedge" }],
    },
    font: {
      t: "The stone font is carved with names: every child baptised in Punish. Near the bottom, newer than the rest: AGNES WREN. And beside it, scratched in by a small hand: “Snowdrop”. Her true name, and her crow's.",
      set: ["truename"],
      c: [
        { t: "Leave the church", to: "swampedge" },
        { t: "Climb up to the belfry", to: "belfry2", not: "clapper" },
      ],
    },
    huts: {
      t: "The eel-catchers' huts stand on stilts over the water, roofs fallen in, nets still hanging. Every door is grey with age, except one, which is painted a faded, careful blue. The crows are here. Hundreds of them, silent on every roof, watching you.",
      set: ["huts"],
      c: [
        { t: "Go to the blue door", to: "bluedoor" },
        { t: "Search the other huts", to: "hutsearch" },
        { t: "Back away", to: "swampedge" },
      ],
    },
    hutsearch: {
      t: "As you step onto the first porch the crows explode off the roofs in a black storm, screaming, clawing at your face.",
      c: [
        { t: "Hold up Hesk's charm", to: "charmcrow", has: "charm" },
        { t: "Fight them off", to: "crowfight" },
      ],
    },
    charmcrow: {
      t: "The red thread on your wrist flares. The crows veer away from you as if from a fire, and the charm crumbles to ash. In the quiet that follows you find, in a fisherman's chest, a little eel-bone whistle and some coins.",
      take: ["charm"],
      gold: 8,
      c: [
        { t: "Go to the blue door", to: "bluedoor" },
        { t: "Back to the marsh", to: "swampedge" },
      ],
    },
    crowfight: { t: "You swing at the beating wings.", fight: { n: "Crow Swarm", sk: 6, st: 8, win: "crowwin", flee: "swampedge" } },
    crowwin: {
      t: "The swarm breaks and flies off over the mere, shrieking. Feathers everywhere. In the quiet you find some coins in a fisherman's chest.",
      gold: 8,
      c: [
        { t: "Go to the blue door", to: "bluedoor" },
        { t: "Back to the marsh", to: "swampedge" },
      ],
    },
    bluedoor: {
      t: "The blue door is locked, and someone has kept the lock oiled. A little carved heron hangs from the handle.",
      c: [
        { t: "Use the Hermit's key", to: "bluein", has: "hutkey" },
        { t: "Pick the lock", pick: "bluedoor", to: "bluein" },
        { t: "Leave it", to: "swampedge" },
      ],
    },
    bluein: {
      t: "Inside, it is as if the family just stepped out. Three cups on the table. A shawl on a hook. A child's cot in the corner, and in it, a doll woven from willow, worn smooth by small hands. There is no dust at all. Someone has been coming here, for forty years, to keep it clean.",
      c: [
        { t: "Take the willow doll", to: "doll" },
        { t: "Leave everything as it is", to: "dollleave" },
      ],
    },
    doll: {
      t: "You lift the willow doll gently. Outside, every crow on every roof turns its head towards the hut at once. But none of them moves.",
      give: ["doll"],
      c: [{ t: "Back to the marsh", to: "swampedge" }],
    },
    dollleave: {
      t: "You back out and close the blue door softly behind you. Out on the roofs, a single white crow tilts its head at you, as if approving.",
      luck: 1,
      c: [
        { t: "Go back in and take the doll after all", to: "doll" },
        { t: "Back to the marsh", to: "swampedge" },
      ],
    },
    wisps: {
      t: "The lights bob away between the trees, always just ahead. You follow them, deeper and deeper, until the path is just tussocks of grass in black water.",
      set: ["wisps"],
      c: [
        { t: "Keep following", to: "wispgood", luck: ["wispgood", "bog"] },
        { t: "Turn back while you can", to: "swampedge" },
      ],
    },
    wispgood: {
      t: "The lights stop and hang over a sunken boat. In its bottom, wrapped in oilcloth, a bundle: a thief's kit left by someone who never came back for it. A ring of slender steel picks, a little rusty but good.",
      give: ["wisppick"],
      c: [{ t: "Find your way back", to: "swampedge" }],
    },
    bog: {
      t: "The lights wink out. The tussock under you gives way and you sink to your waist in sucking black mud.",
      c: [
        { t: "Haul yourself out", to: "bogout", skill: ["bogout", "bogdeep"] },
        { t: "Throw your rope over a branch", to: "bogout", tool: "gb_rope" },
      ],
    },
    bogout: {
      t: "You drag yourself onto firm ground, filthy and shaking, and limp back the way you came.",
      stam: -2,
      c: [{ t: "Back to the marsh", to: "swampedge" }],
    },
    bogdeep: {
      t: "The mud is at your chest. Your arms are tiring. With the last of your strength you heave, and the bog lets go of you with a sound like a kiss.",
      stam: -5,
      c: [{ t: "Crawl back to the marsh", to: "swampedge" }],
    },
    mere: {
      t: "The Black Mere stretches flat and silent to a far shore where broken roofs show against the sky. Rotten posts stick out of the water, the remains of a sunken causeway. Some are carved; most are not.",
      c: [
        { t: "Step only on the heron posts, as Wat said", to: "merecross", need: "path" },
        { t: "Follow the village on the drowned map", to: "merecross", has: "map" },
        { t: "Pick your way across as best you can", to: "meremid", luck: ["meremid", "meresink"] },
        { t: "Go back", to: "swampedge" },
      ],
    },
    meremid: {
      t: "You hop from post to post. Some hold, some wobble horribly. Halfway across, something huge and pale moves under the water beside you: the MERE WYRM.",
      fight: { n: "Mere Wyrm", sk: 9, st: 10, win: "merecross" },
    },
    meresink: {
      t: "A post crumbles under your foot and you plunge into black water. Something brushes your leg, then grabs it.",
      stam: -3,
      c: [{ t: "Fight your way back up", to: "meremid" }],
    },
    merecross: {
      t: "You reach the far shore. Ahead, through the mist, is what is left of a village: roofless cottages, an empty well, a green that has gone to bog. A rotten signpost leans by the path. Most of the letters have rotted away, but you can still read the name. PUNISH.",
      c: [{ t: "Walk into Punish", to: "green" }],
    },
    green: {
      t: "The village green has gone to bog. Around it: the roofless cottages, a well choked with reeds, a little chapel with no roof, and on the far side, a tall house of black timber where a single candle burns. Crows on every chimney. Somewhere, a woman is singing a lullaby.",
      c: [
        { t: "Search the cottages", to: "cottages", not: "cottages" },
        { t: "Look down the well", to: "pwell", not: "pwell" },
        { t: "Enter the roofless chapel", to: "graves", not: "graves" },
        { t: "Go to the black house", to: "door" },
      ],
    },
    cottages: {
      t: "Each cottage is a grave. Bones under blankets, a cradle, a spinning wheel. In the last one, a GHOUL is gnawing at something it should not be gnawing at. It looks up.",
      set: ["cottages"],
      fight: { n: "Ghoul", sk: 8, st: 8, win: "cotwin", flee: "green" },
    },
    cotwin: {
      t: "Under the ghoul's nest of rags you find a soldier's purse with a Millbrook Council seal, and a dagger, black with old blood. A guard came here once, long ago, and never left.",
      gold: 10,
      skill: 1,
      c: [{ t: "Back to the green", to: "green" }],
    },
    pwell: {
      t: "You lean over the reed-choked well. Your reflection looks back, then it isn't you. It's a little girl with a crow on her shoulder. “Why are you here?” she asks. “Did they send you to forget me too?”",
      set: ["pwell"],
      c: [
        { t: "“No. I came to remember you, Agnes.”", to: "pwellgood", need: "truename" },
        { t: "“I came to stop you.”", to: "pwellbad" },
      ],
    },
    pwellgood: {
      t: "The girl in the water smiles, just for a moment. “Nobody has said my name in forty years.” Then she's gone, and the water is just water. You feel lighter.",
      luck: 2,
      stam: 3,
      c: [{ t: "Back to the green", to: "green" }],
    },
    pwellbad: {
      t: "The girl's face twists. Black water surges up out of the well and slaps you across the green.",
      stam: -3,
      c: [{ t: "Back to the green", to: "green" }],
    },
    graves: {
      t: "Inside the roofless chapel, the floor is graves: dozens of them, each marked with a little stone, each stone cleaned and set with fresh marsh flowers. Forty years of flowers. At the front, two stones together: MAM and DA.",
      set: ["graves"],
      c: [
        { t: "Leave a flower of your own", to: "gravegood" },
        { t: "Search for anything of value", to: "gravebad" },
      ],
    },
    gravegood: {
      t: "You pick a marsh marigold and lay it on MAM. Behind you, the crows on the chapel wall bow their heads, every one.",
      luck: 1,
      set: ["respect"],
      c: [{ t: "Back to the green", to: "green" }],
    },
    gravebad: {
      t: "You dig at the graves. A CROW SWARM falls on you from the walls, shrieking.",
      fight: { n: "Grave Crows", sk: 7, st: 9, win: "green" },
    },
    door: {
      t: "The black house's door is carved with herons and crows. It has no lock and no handle. Above it, a white crow sits watching you.",
      c: [
        { t: "Hold up the white feather", to: "hall", has: "crowfeather" },
        { t: "Say her true name", to: "hall", need: "truename" },
        { t: "Knock", to: "knock" },
      ],
    },
    knock: {
      t: "Your knock echoes. The white crow screams, and the door bursts open on a howling wind of black feathers that lifts you off your feet.",
      stam: -3,
      c: [{ t: "Stagger inside", to: "hall" }],
    },
    hall: {
      t: "Inside, the house is a single great room full of hanging herbs and crow skulls and candles. By the fire sits a woman, not old, not young, grey-haired and sharp-faced, with a white crow on her shoulder. AGNES. “So,” she says. “Millbrook finally sent someone. Have you come to kill me, hero? Or to bargain?”",
      c: [
        { t: "Draw your weapon", to: "fight1" },
        { t: "“I have come to give you some things back.”", to: "relics" },
        { t: "“I want to make a deal.”", to: "pact" },
      ],
    },
    fight1: {
      t: "Agnes rises. The candles flare green. “Then come and try.”",
      fight: { n: "Agnes, the Witch of Punish", sk: 9, st: 12, win: "fight2" },
    },
    fight2: {
      t: "Agnes staggers, bleeding, and laughs. The white crow flies into her chest and she GROWS, feathers bursting from her shoulders, her face becoming a beak. The WITCH-CROW screams.",
      c: [
        { t: "Fight on", to: "fight3" },
        { t: "Ring the bell clapper against the hearth", to: "bellring", has: "clapper" },
      ],
    },
    bellring: {
      t: "You swing the clapper against the iron hearth. BONG. The sound rolls through the house, the same sound that kept a nine-year-old girl alive in a bell tower. The Witch-Crow stops dead, shaking, and shrinks back to a woman on her knees, weeping.",
      c: [
        { t: "Finish it", to: "killend" },
        { t: "Lower your weapon", to: "relics" },
      ],
    },
    fight3: { t: "The Witch-Crow comes at you in a storm of claws.", fight: { n: "Witch-Crow", sk: 10, st: 10, win: "killend" } },
    killend: {
      t: "The Witch of Punish falls. The candles go out. Outside, a thousand crows rise at once and scatter to the four winds. Back in Millbrook, the children will wake tomorrow, and the barley will grow, and the Council will throw you a feast and never, ever say why. You have won. It does not feel like it.",
      end: "kill",
    },
    relics: {
      t: "Agnes watches you warily. “Give back? Millbrook took everything. What could you possibly give me?”",
      c: [
        {
          t: "Give her the three things and say her true name",
          to: "cureend",
          has: "doll",
          has2: "ring",
          has3: "clapper",
          need: "truename",
        },
        { t: "Give her what you have", to: "notenough" },
      ],
    },
    notenough: {
      t: "You hold out what you found. Agnes looks at it for a long time. “It is something,” she says at last. “It is not enough. Forty years is a long time.” She raises a hand. “Go home, hero. Before I change my mind.”",
      c: [
        { t: "Draw your weapon after all", to: "fight1" },
        { t: "Make a deal", to: "pact" },
      ],
    },
    cureend: {
      t: "You put her mother's ring in her hand, the bell clapper at her feet, the willow doll in her lap. “Agnes Wren,” you say. “They struck you off the rolls. I'm writing you back in.” For a long moment she doesn't move. Then she holds the doll to her face and weeps like a nine-year-old girl. The white crow lifts off her shoulder and flies out of the window towards Millbrook, and you know, somehow, that the children are waking up.",
      end: "cure",
    },
    pact: {
      t: "“A deal?” Agnes smiles for the first time. It is not a nice smile. “Bring the Council's seal to me, and I will lift the curse from the children. The crops, the well, the Council itself: those stay cursed. Forever. And you will owe me a favour. One day I will ask for it.”",
      c: [
        { t: "Accept", to: "pactend" },
        { t: "Refuse and draw your weapon", to: "fight1" },
        { t: "Refuse and offer her the three things instead", to: "relics" },
      ],
    },
    pactend: {
      t: "You shake her hand. It is very cold. The children of Millbrook wake that night, all of them. The barley stays black, the well stays foul, and every member of the Council grows crow feathers behind their ears. And somewhere in the marsh, a witch keeps a note of what you owe.",
      end: "pact",
    },
  },
  deaths: {},
};
//# sourceURL=gbbook.js
