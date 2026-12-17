{
  const HL = {
      title: "Dead End in Hell",
      start: "start",
      mods: { foodHeal: 0.75, packNote: "" },
      items: {
        ticket: ["Queue Ticket No. 4,417,902", "🎟️", "Pink, greasy and stamped DECEASED. Under that, in red: PENDING REVIEW."],
        purse: [
          "Your Own Purse",
          "👛",
          "Grubb had it. Now you do again. It feels heavier, as if Hell has been charging interest in your favour.",
        ],
        horn: ["Brass Ferry Horn", "📯", "One blast and a ferryman comes. That is the theory."],
        chain: ["Length of Hellchain", "⛓️", "Black iron, warm to the touch, and it rattles when anyone lies near it."],
        salve: ["Brimstone Salve", "🫙", "Smells like a struck match. Stops bleeding, mostly by cauterising it."],
        favour: ["Pit Champion’s Belt", "🥇", "A belt of beaten brass. In Hell, this is the closest thing to a passport."],
        bram: ["Bram, Following", "🧑", "Bram Hollis, dead, sulking, and determined not to be left behind twice."],
        key: ["Gatekeeper’s Spare Key", "🗝️", "Somebody always keeps a spare. In Hell, it is the clerk."],
      },
      s: {
        start: {
          t: "A fine bright morning, which in your experience is when things go wrong. You are riding east out of Millbrook with Bram Hollis and Wenna Tull, three abreast on the Pellow road, with nothing more dangerous ahead of you than a day off. Pellow has the Merry Gallows, and the Merry Gallows has a cellar that Hob Tallow swears is “mostly horse piss with ideas above its station”. Bram has said three times that he intends to fall in love tonight. Wenna has said three times that she will believe it when she sees it.",
          c: [
            { t: "Race them to the crossroads", to: "race" },
            { t: "Ride easy and enjoy the company", to: "ride" },
          ],
        },
        race: {
          t: "You put your heels in and leave them both behind, Bram shouting something rude about your mother, Wenna laughing. The road dips into a little wood. You round the bend at a gallop and have to haul your horse up hard, because there is a man standing in the middle of the road.",
          c: [{ t: "Look at him", to: "bandit" }],
        },
        ride: {
          t: "You ride easy. Wenna bets you a silver penny you cannot make the barmaid at the Merry Gallows laugh before your second pint. Bram bets you two that he can make her cry. The road dips into a little wood, all dappled light and birdsong, and the birdsong stops. All of it, all at once, as if someone has closed a door. In the middle of the road ahead stands a man.",
          c: [{ t: "Look at him", to: "bandit" }],
        },
        bandit: {
          t: "He is, without question, the least impressive bandit you have ever seen. He is about five feet tall in his boots, and his boots do not match. His tunic is mostly holes. He has a nose like a boiled turnip and a knife so rusty it might be made of rust. He grins at you with four teeth. “Your purse,” he says, “or your life.” Bram, catching up behind you, starts laughing so hard he nearly falls off his horse.",
          c: [
            { t: "Laugh, get down and draw your weapon", to: "banditfight" },
            { t: "Toss him a coin to go away", to: "coin" },
          ],
        },
        coin: {
          t: "You flip him a penny. He lets it bounce off his chest into the dust without looking at it. “Not your purse,” he says, and his grin gets wider than a grin should get. “I said purse OR life. I’m not here for the purse.” The little hairs stand up on the back of your neck. Fine. If he wants it the hard way.",
          c: [{ t: "Draw and teach him some manners", to: "banditfight" }],
        },
        banditfight: {
          t: "You step down off your horse, take your time about it, and stroll towards him. He waits for you. He does not even raise his knife. Behind you, Bram is still laughing. Wenna is not.",
          fight: { n: "Scrawny Bandit", sk: 4, st: 6, win: "wake", rig: 1, dead: "wake" },
        },
        wake: {
          t: "You are dead. You know this the way you know you are thirsty: completely, and without needing to think about it. You remember the bandit’s knife going in, and how it did not hurt, and how it did not stop. You remember Wenna screaming your name. Then the dark, and a long fall, and heat. You open your eyes. You are lying on a plain of red glass under a sky the colour of an open wound. The air smells of struck matches and burning hair. In the distance, something enormous is screaming, slowly, like a bell that has learned to be in pain.",
          c: [{ t: "Get up", to: "wake2" }],
        },
        wake2: {
          t: "You get up. Everything works, which is somehow worse. A little way off there is a signpost, very old, leaning, with one word carved on it in letters as tall as you: ABANDON. Under that, smaller and clearly added later by a different hand: (and form an orderly queue). Beyond it, a line of the dead stretches away over the glass as far as you can see, shuffling forward one step at a time towards a distant wall of black brass.",
          c: [
            { t: "Join the queue", to: "queue" },
            { t: "Slip away from the queue, towards the hills", to: "slip" },
          ],
        },
        queue: {
          t: "You join the queue behind a fat man in a nightshirt, who tells you he choked on a goose bone at his own wedding feast and that he would like to complain to someone. The queue moves. After what might be an hour or a year, you reach a high desk on legs like a heron, where a small grey IMP with spectacles and ink up to the elbows is stamping tickets. He looks you up in a ledger the size of a cart. He looks again. He takes off his spectacles and cleans them. “You’re not due,” he says. “Not for forty-one years. This is a collection error.” He sighs from the very bottom of his soul, if he has one. “Not my department.”",
          c: [
            { t: "“Then send me back.”", to: "clerk2" },
            { t: "Grab the ledger and run", to: "clerkfight" },
          ],
        },
        clerk2: {
          t: "“Back?” The imp laughs, a small dry sound like a page tearing. “Nobody goes BACK. The Gate is one way. The Gatekeeper sees to that, and the Gatekeeper,” he leans closer and drops his voice, “has never once in eight thousand years lost an argument or a fight.” He stamps a pink ticket and slides it across the desk. “Keep that. PENDING REVIEW. If anyone asks, you are being processed.” As you turn away, he mutters to his ledger: “Forty years early. That makes three hundred this month. The books will never balance at this rate. Never.”",
          give: ["ticket"],
          set: ["clerk"],
          c: [{ t: "Walk on towards the brass wall", to: "road" }],
        },
        clerkfight: {
          t: "You lunge across the desk. The imp shrieks like a kettle and the ledger snaps shut on your fingers, and then the imp is on you, all elbows and teeth and a pen nib sharp as a dagger.",
          fight: { n: "Ledger Imp", sk: 6, st: 6, win: "clerkwin", flee: "road", loot: [["demonic_bones", 2, 1]] },
        },
        clerkwin: {
          t: "The imp collapses in a heap of ink and indignation. The queue watches you without interest; it has seen worse. You leaf through the ledger. There you are, in red: COLLECTED IN ERROR. And a little further down the same page, in the same red ink, a name that turns your stomach over: BRAM HOLLIS. COLLECTED IN ERROR. Under his name, someone has written: DISPUTED. SENT TO THE PITS. You tear the page out.",
          set: ["bramknown"],
          c: [{ t: "Walk on towards the brass wall", to: "road" }],
        },
        slip: {
          t: "You step out of the queue and walk away towards a line of black hills. Nobody stops you. Nobody even looks. It is only when you reach the hills that you understand why: there is nowhere to go. The hills are made of shoes. Millions of them, every shoe ever lost by the dead, heaped into dunes. Something moves inside the dune nearest you, and a BRIMSTONE HOUND shakes itself free, all cinders and slobber.",
          fight: { n: "Brimstone Hound", sk: 7, st: 7, win: "slipwin", flee: "road", loot: [["demonic_bones", 3, 1]] },
        },
        slipwin: {
          t: "The hound crumbles into hot ash. Among the shoes you find a dead man’s pack: a waterskin of something that is almost water, a heel of bread baked black, and a brass horn with a ferryman’s mark. You eat the bread. It tastes of the end of the world, which is to say, slightly burnt.",
          stam: 3,
          give: ["horn"],
          c: [{ t: "Head for the brass wall", to: "road" }],
        },
        road: {
          t: "THE ROAD OF KNIVES. The way to the brass wall is paved with blades, edge up, set in black tar. The dead walk it barefoot and do not seem to mind; you are not dead in quite the right way, and you mind very much. Halfway along, the road forks. To the left, smoke and noise and the smell of frying: a market. To the right, a river that steams and bubbles, red as a butcher’s apron, with a jetty and a bell.",
          c: [
            { t: "Left, to the market", to: "market" },
            { t: "Right, to the river", to: "river" },
          ],
        },
        market: {
          t: "THE BURNING MARKET. Stalls of brimstone and bone, demons haggling over jars of screams, a cooper who makes barrels out of the ribs of something much larger than a whale. Everybody is selling. Nobody is buying. A stallholder with three mouths waves you over. “Salve!” say all three mouths at once. “Brimstone salve! Two gold! Closes any wound! Also some that were not wounds before!”",
          c: [
            { t: "Buy the salve (2 gold)", to: "salve", gold: 2 },
            { t: "Ask about the Gatekeeper", to: "gossip" },
            { t: "Push on through the market", to: "market2" },
          ],
        },
        salve: {
          t: "You pay. The salve comes in a little clay jar that is hot to hold. You smear some on your feet, cut to ribbons by the road, and it hurts so much you see colours that do not exist. Then the pain stops, and so does the bleeding, and your feet are whole and smell faintly of bonfire night.",
          stam: 4,
          give: ["salve"],
          c: [
            { t: "Ask about the Gatekeeper", to: "gossip" },
            { t: "Push on through the market", to: "market2" },
          ],
        },
        gossip: {
          t: "The three mouths go quiet, then all start at once. “Varnagh,” says the first. “Eight thousand years on the Gate,” says the second. “Never lost,” says the third. Then the first one again, very low: “Mind, nobody’s ever tried going OUT. Everybody tries to get IN. Different job, going out. He might be rusty.” All three mouths grin. “He has a dog. Well. He IS a dog. Sort of. Three heads. Bring something he can’t argue with.”",
          set: ["gossip"],
          c: [{ t: "Push on through the market", to: "market2" }],
        },
        market2: {
          t: "At the far end of the market, a crowd is gathered round a little man standing on a box. He has mismatched boots, a nose like a boiled turnip and four teeth, and he is selling a purse. YOUR purse. You would know it anywhere. “Genuine mortal purse!” he is shouting. “Fresh off the road! Still warm!” It is the bandit. In Hell, in daylight, he looks even smaller.",
          c: [
            { t: "Shout his name, whatever it is, and charge", to: "grubb" },
            { t: "Creep up behind him", luck: ["grubbsneak", "grubb"] },
          ],
        },
        grubbsneak: {
          t: "You get right up behind him before anyone notices. You tap him on the shoulder. He turns, sees you, and goes the colour of old porridge. “Oh no,” he says. “Oh, no, no. You’re not supposed to be up and about. You’re supposed to be in the QUEUE.”",
          c: [{ t: "Pick him up by the collar", to: "grubbtalk" }],
        },
        grubb: {
          t: "He sees you coming and squeals. “GRUBB DIDN’T DO NOTHING!” he yells, which tells you his name. He draws his rusty knife and holds it out in front of him, shaking. He is exactly as strong as he looks. Up on the road, you realise, he must have been borrowing something. Down here, he’s just Grubb.",
          fight: { n: "Grubb the Collector", sk: 5, st: 6, win: "grubbtalk", flee: "road", loot: [["demonic_bones", 1, 1]] },
        },
        grubbtalk: {
          t: "Grubb dangles in your fist and tells you everything, very fast. He is a collector. Quota is ninety souls a month. He gets lent the Gatekeeper’s strength for the job: “Just a lend! A little lend!” He took you because you looked like a hero and heroes count double. He took your friend because your friend was laughing. “He’s in the Pits,” Grubb says. “The big one. Bram. They put the disputed ones in the Pits, see. Fight or be forgotten.” He holds out your purse with both hands. “Have it back. Have it. Please.”",
          give: ["purse"],
          gold: 12,
          set: ["bramknown"],
          c: [
            { t: "Let Grubb go", to: "grubbgo" },
            { t: "Throw Grubb in the river", to: "grubbriver" },
          ],
        },
        grubbgo: {
          t: "You drop him. He scuttles off between the stalls and turns, at a safe distance, to call out: “The Gatekeeper’s spare key! The clerk has it! The clerk has a spare of everything!” Then he is gone. You are almost sure he meant it as a kindness.",
          luck: 2,
          set: ["keytip"],
          c: [
            { t: "Head for the Pits", to: "pits" },
            { t: "Head for the brass wall", to: "wall" },
          ],
        },
        grubbriver: {
          t: "You carry Grubb to the edge of the market, where the blood river runs, and you throw him in. He comes up shrieking, steaming, and is carried away round the bend, still shrieking. It does not help, exactly. But it does not hurt either. Several demons at the nearest stall give you a polite round of applause.",
          skill: 1,
          c: [
            { t: "Head for the Pits", to: "pits" },
            { t: "Head for the brass wall", to: "wall" },
          ],
        },
        river: {
          t: "THE RIVER OF BLOOD. It boils. It smells exactly as bad as you would think. At the end of a rotten jetty hangs a bell, and on the far bank, through the steam, you can see the brass wall and a pit like a quarry, ringed with torches and roaring crowds. A sign on the jetty: FERRY. RING ONCE. DO NOT SWIM. (WE MEAN IT.)",
          c: [
            { t: "Ring the bell", to: "ferry" },
            { t: "Blow the brass ferry horn", to: "ferryhorn", has: "horn" },
            { t: "Swim it", to: "swim" },
          ],
        },
        ferry: {
          t: "Out of the steam comes a punt, and on the punt a tall, stooped, grey old man with a pole, a hat like a squashed pot and a face you KNOW. “Old Crane?” you say. “Millbrook ferry?” He spits into the river, which hisses. “That’s my brother,” he says. “I’m the other one. Family business.” He holds out his hand. “Three gold. Same as up top. We don’t do discounts for the dead. You’re all dead.”",
          c: [
            { t: "Pay three gold", to: "crossed", gold: 3 },
            { t: "“Your brother says hello.”", to: "ferrybro" },
          ],
        },
        ferrybro: {
          t: "The ferryman stops. He looks at you a long while. “Does he now,” he says, and something in his old face softens like candle wax. “Still got the bad knee? Still sings on the water when he thinks nobody’s listening?” You tell him yes, which is true. He waves you onto the punt. “On the house,” he says gruffly. “Don’t tell anyone. Bad for business.”",
          luck: 1,
          c: [{ t: "Cross", to: "crossed" }],
        },
        ferryhorn: {
          t: "You put the horn to your lips and blow. The note goes out across the river, and the river goes quiet, and the punt comes out of the steam already moving, with a tall grey ferryman at the pole who looks exactly like Old Crane of Millbrook. He sees the horn and touches his hat. “Company horn,” he says. “No charge. Get in.”",
          c: [{ t: "Cross", to: "crossed" }],
        },
        swim: {
          t: "You take a breath, which is a mistake, and dive in, which is a bigger one. The river is hot as a bath and thick as soup, and halfway across something long and pale with a mouth like a drain comes up out of the depths for you. A BLOOD EEL.",
          stam: -3,
          fight: { n: "Blood Eel", sk: 8, st: 9, win: "swimwin", loot: [["demonic_bones", 2, 1]] },
        },
        swimwin: {
          t: "The eel sinks, and you drag yourself up the far bank, steaming and red to the neck. You will never be entirely clean again. You know this.",
          c: [{ t: "Walk on", to: "crossed" }],
        },
        crossed: {
          t: "The far bank. Ahead of you, two roads: one straight to the brass wall, which is so tall now that it fills the sky; and one down into the roaring torchlit quarry they call the Pits, where the disputed dead fight for the right to be remembered.",
          c: [
            { t: "Go down into the Pits", to: "pits" },
            { t: "Go straight to the wall", to: "wall" },
          ],
        },
        pits: {
          t: "THE PITS. A quarry as big as Millbrook, terraced with seats of bone, crammed with demons eating something on sticks. In the sand at the bottom, the dead fight in chains. A huge demon with a voice like a rockslide is calling the bouts. And there, chained to a post at the edge of the sand, filthy and furious and very much dead, is Bram Hollis. He sees you and his jaw drops. “YOU?” he shouts. “They got YOU too? Oh, that’s it. That’s the last straw.”",
          c: [
            { t: "Sign up to fight (win three bouts, win a favour)", to: "pit1" },
            { t: "Try to break Bram’s chain", to: "bramchain" },
            { t: "Leave him and go to the wall", to: "wall" },
          ],
        },
        bramchain: {
          t: "You get as far as touching the chain before a CHAIN DEVIL comes up out of the sand in front of you: a thing made entirely of hooks and links and grinning. The crowd roars. They think it is a bout. In a way, it is.",
          fight: {
            n: "Chain Devil",
            sk: 9,
            st: 10,
            win: "bramfree",
            flee: "pits",
            loot: [
              ["demonic_bones", 3, 1],
              ["demonic_skull", 1, 0.25],
            ],
          },
        },
        pit1: {
          t: "You are pushed out onto the sand. The caller bellows your name, wrongly. Your first opponent is a FLAYED WRETCH, a dead man who has been fighting here so long he has forgotten everything except how to do this.",
          fight: { n: "Flayed Wretch", sk: 7, st: 8, win: "pit2", flee: "pits", loot: [["demonic_bones", 2, 1]] },
        },
        pit2: {
          t: "The crowd likes you. Something is thrown onto the sand that might be a flower and might be a tongue. Your second opponent lumbers in: a HORNED BRUTE, all shoulders and stupidity, dragging a club made from a church door.",
          fight: { n: "Horned Brute", sk: 9, st: 10, win: "pit3", flee: "pits", loot: [["demonic_bones", 3, 1]] },
        },
        pit3: {
          t: "They are chanting your name now, wrongly, but with feeling. The caller raises both arms for quiet. “AND NOW,” he roars, “THE CHAMPION!” And out comes a PIT CHAMPION in black brass, eight feet tall, who has not lost in a thousand years, and who looks bored.",
          fight: {
            n: "Pit Champion",
            sk: 10,
            st: 12,
            win: "pitwin",
            flee: "pits",
            loot: [
              ["demonic_bones", 4, 1],
              ["demonic_skull", 1, 0.5],
            ],
          },
        },
        pitwin: {
          t: "The Champion goes down in a crash of brass, and for a moment there is total silence. Then the quarry erupts. The caller hangs a heavy brass belt round your neck and shouts that you may ask the Pits for one favour, any favour, within reason, within Hell. You point at Bram. The crowd boos; it was hoping for something gorier.",
          give: ["favour"],
          set: ["champ"],
          c: [{ t: "“Him. Unchain him.”", to: "bramfree" }],
        },
        bramfree: {
          t: "Bram’s chain falls off. He stands there rubbing his wrists, and then he hugs you so hard your ribs creak, and then he punches you on the arm. “That bandit,” he says. “That little turnip-nosed…” He runs out of words. “Wenna got away. She rode for Pellow. I saw her go.” He looks round at the Pits, the torches, the sky like a wound. “Right,” he says. “How do we get out of here? Because I am NOT spending forty years in a queue.”",
          give: ["bram"],
          set: ["bram"],
          c: [{ t: "Head for the wall together", to: "wall" }],
        },
        wall: {
          t: "THE GATE OF BRASS. The wall is so high its top is lost in smoke, and in the middle of it stands one gate, shut, with a little hut beside it. The hut has a sign: ENQUIRIES. On the other side of the gate you can hear, very faintly, birdsong. The birdsong from the wood on the Pellow road. Between you and the gate there is a square of scorched flagstones, and in the middle of the square, sitting on a stool and sharpening an axe the size of a door, is the GATEKEEPER.",
          c: [
            { t: "Knock on the ENQUIRIES hut", to: "hut" },
            { t: "Walk up to the Gatekeeper", to: "gk" },
          ],
        },
        hut: {
          t: "The door opens before you knock. Inside, behind a much smaller desk, is the same grey imp from the queue, or his twin. He looks at you over his spectacles. “Ah,” he says. “The collection error. You’ve come for the spare key.” He does not wait for an answer. “There is a spare. There is always a spare. I am not supposed to give it to anyone.” He taps the desk. “I could perhaps be persuaded. Paperwork is very heavy. A little help with the books.”",
          c: [
            { t: "Show him your queue ticket", to: "hutticket", has: "ticket" },
            { t: "Pay him (10 gold)", to: "hutkey", gold: 10 },
            { t: "Grab the key off its hook", to: "hutgrab" },
          ],
        },
        hutticket: {
          t: "He takes the ticket, reads it, and his whole face changes. “PENDING REVIEW,” he whispers. “You kept it. Nobody keeps it.” He stamps it with a tiny trembling stamp: RELEASED, CLERICAL ERROR. Then he takes the key off its hook and puts it in your hand. “That’s one,” he mutters, writing in his ledger. “That’s one back. Three hundred out, one back.” He looks up. “If you ever find yourself in a position to help with the books, up there… Death keeps the accounts, you know. And he is very, very behind.”",
          give: ["key"],
          set: ["released"],
          luck: 2,
          c: [{ t: "Walk up to the Gatekeeper", to: "gk" }],
        },
        hutkey: {
          t: "The coins vanish into a drawer. The key comes off its hook. “I never saw you,” says the imp. “Which will be easy, because I am going to close my eyes now.” He does.",
          give: ["key"],
          c: [{ t: "Walk up to the Gatekeeper", to: "gk" }],
        },
        hutgrab: {
          t: "You lunge for the hook. The key bites you. It actually bites you, little brass teeth in your thumb, and drops itself back onto the hook. The imp has not even looked up. “Rude,” he says.",
          stam: -2,
          c: [{ t: "Walk up to the Gatekeeper", to: "gk" }],
        },
        gk: {
          t: "VARNAGH THE GATEKEEPER stands up, and keeps standing up for longer than seems reasonable. He is a giant of a man in black brass, and on his shoulders, where one head should be, there are three: a hound, a man, and something in between that is the worst of both. All three look at you. “Out?” says the man’s head, puzzled. “Nobody comes for OUT.” The hound’s head growls. The third head just smiles. He lifts the great three-bladed axe. “Well,” says the man’s head. “There’s a first time for everything. And a last.”",
          c: [
            { t: "Show him the clerk’s release stamp", to: "gkstamp", need: "released" },
            { t: "Unlock the gate while he isn’t looking", to: "gkkey", has: "key" },
            { t: "Douse him with holy water", to: "gkholy", tool: "holy_water", use: 1 },
            { t: "Raise your weapon", to: "gkfight" },
          ],
        },
        gkstamp: {
          t: "You hold up the ticket. RELEASED, CLERICAL ERROR. All three heads lean in to read it. The man’s head goes pale. The hound’s head whines. The third head stops smiling. “Paperwork,” says the man’s head, as if it were a curse. “He gave you PAPERWORK.” The heads argue among themselves, viciously, in three different voices, and while they argue, Varnagh’s guard is down, and he knows it, and it makes him furious.",
          set: ["gkweak"],
          c: [{ t: "Strike while they argue", to: "gkfight" }],
        },
        gkkey: {
          t: "You slide sideways towards the gate with the spare key in your fist. The hound’s head sees you and howls, but the key is already in the lock and turning, and the great gate groans open a crack, a hand’s width, letting in a breath of green air that smells of grass and rain. Varnagh roars, and the gate is open now, and he will have to go through you to shut it.",
          set: ["gkopen"],
          c: [{ t: "Stand in the gap and fight", to: "gkfight" }],
        },
        gkholy: {
          t: "You uncork the holy water and throw it, flask and all, square into the middle head. It hisses like a hot pan. All three heads scream at once. The Gatekeeper staggers back, clawing at his faces, and steam pours off him in clouds.",
          set: ["gkholy"],
          c: [{ t: "Press the attack", to: "gkfight" }],
        },
        gkfight: {
          t: "He comes at you, and the ground shakes with every step.",
          c: [
            { t: "Fight Varnagh", to: "gkf1", not: "gkweak" },
            { t: "Fight Varnagh while his heads quarrel", to: "gkf2", need: "gkweak" },
          ],
        },
        gkf1: {
          t: "Three heads, one axe, eight thousand years of practice. Every blow you block jars you to the teeth. Somewhere behind you, if he is with you, Bram is throwing rocks and swearing.",
          fight: { n: "Varnagh the Gatekeeper", sk: 11, st: 20, win: "gkwin" },
        },
        gkf2: {
          t: "Three heads, one axe, and for once they cannot agree which way to swing it. Every time the man’s head wants to parry, the hound’s head wants to bite. You find the gaps between their arguments.",
          fight: { n: "Varnagh the Gatekeeper (quarrelling)", sk: 9, st: 16, win: "gkwin" },
        },
        gkwin: {
          t: "Varnagh goes down on one knee, then both. The axe slips from his hand and rings on the flagstones like a dropped bell. The man’s head looks up at you with something like wonder. “Out,” it says. “Huh.” Then all three heads close their eyes at once, and the Gatekeeper of Hell lies down on his own doorstep and does not get up. The gate stands open. Beyond it: green.",
          c: [
            { t: "Go through the gate with Bram", to: "endbram", has: "bram" },
            { t: "Go through the gate", to: "endalone", not: "bram" },
          ],
        },
        endalone: {
          t: "You step through the gate, and fall, and wake gasping in the leaf litter of a little wood on the Pellow road, with birdsong all around you and a sky the right colour. You are covered in blood, none of it yours, and a crowd of people with lanterns are staring at you. Wenna is one of them. She drops her lantern. “You were dead,” she says. “Two days. We buried you.” Behind her, in the fresh grave they dug beside the road, Bram’s name is carved on a little wooden cross. You did not bring him. You could have. You think about that all the way to Pellow, where the Merry Gallows is open, and where you drink until you cannot think about it at all.",
          end: "hell_alone",
        },
        endbram: {
          t: "You step through the gate with Bram at your shoulder, and fall, and wake gasping in the leaf litter of the little wood on the Pellow road. Bram wakes beside you, swearing before his eyes are even open. A crowd of people with lanterns are staring at you both, and one of them is Wenna, and she drops her lantern and sits down hard in the road. “Two days,” she says. “We BURIED you.” Bram looks at the two little wooden crosses beside the road, with your names on them, and starts to laugh, and cannot stop. That night, at the Merry Gallows in Pellow, Bram does not fall in love. He does, however, make the barmaid cry, by telling her the whole story. And somewhere far below, a small grey clerk crosses two names out of his ledger and writes beside them, very neatly: RETURNED. Then he looks at his totals, and sighs, because they still do not balance.",
          end: "hell_bram",
        },
      },
    },
    ends = {
      hell_alone: {
        name: "Ending: out of Hell, alone",
        first: { coins: 3e4, item: "gb_gatebrand" },
        again: { coins: 6e3 },
        drops: [
          ["demonic_skull", 2, 0.6],
          ["gb_cerbaxe", 1, 1 / 40],
        ],
      },
      hell_bram: {
        name: "Ending: out of Hell, with Bram (the true ending)",
        first: { coins: 45e3, item: "gb_cerbaxe" },
        again: { coins: 9e3 },
        drops: [
          ["demonic_skull", 3, 0.75],
          ["gb_cerbaxe", 1, 1 / 40],
        ],
        unlock: "ration3",
      },
    };
  {
    const w = ITEMS.iron_scimitar,
      n = ITEMS.amulet_of_strength || ITEMS.gold_necklace;
    (w &&
      (ITEMS.gb_cerbaxe = {
        ...w,
        id: "gb_cerbaxe",
        name: "Cerberus Axe",
        emoji: "🪓",
        value: 25e3,
        atk: 30,
        str: 36,
        req: { attack: 55 },
        _req: { attack: 55 },
        tint: "#c0402a",
        desc: "Varnagh’s three-bladed axe, cut down to a size a mortal can swing. It growls in three voices when you hold it.",
      }),
      (ITEMS.gb_gatebrand = {
        ...(n || {}),
        id: "gb_gatebrand",
        name: "Gatebrand",
        value: 8e3,
        cat: "gear",
        slot: "neck",
        emoji: "🔥",
        req: {},
        _req: {},
        atk: 9,
        str: 9,
        def: 6,
        rstr: 6,
        mdmg: 4,
        matk: 4,
      }));
  }
  gbRegister("hell", HL, {
    title: HL.title,
    endN: 2,
    ends: ends,
    intro:
      "A day off, a ride to the Merry Gallows in Pellow, and a scrawny bandit in the road. What happens next should not be possible. Then it gets worse.",
    sub: "The road · the queue · the Pits · the Gate · two endings",
  });
  try {
    GB_LIB.hell.rec = {
      cb: 54,
      hp: 90,
      style: "magic",
      why: "Demons burn badly in spellfire. Food spoils in the heat: it heals 25% less here.",
    };
  } catch (e) {}
  Object.assign(GB_WEAK, {
    "Ledger Imp": "ranged",
    "Brimstone Hound": "magic",
    "Grubb the Collector": "melee",
    "Blood Eel": "ranged",
    "Chain Devil": "magic",
    "Flayed Wretch": "melee",
    "Horned Brute": "ranged",
    "Pit Champion": "magic",
    "Varnagh the Gatekeeper": "magic",
  });
  try {
    ((GB_UNLOCK_TXT.ration3 = "Unlocked: Devil’s Rations (5 portions of +5) in the ration pot"),
      item("gb_ration3", "Devil’s Rations", 100, { cat: "tool", emoji: "🌶️" }),
      item("gb_portion3", "Devil’s portion", 0, { cat: "tool", emoji: "🌶️", heal: 20 }),
      (RATION.gb_ration3 = { pts: 300, por: 5, portion: "gb_portion3", heal: 5, unl: "ration3" }),
      (rpHTML = ((o) =>
        function () {
          let h = o.apply(this, arguments);
          if (gbUnl().ration3) {
            const p = rpot();
            h = h.replace(
              /<\/div>$/,
              `<button class="btn small" data-act="rp-make" data-id="gb_ration3" ${p >= 300 ? "" : "disabled"}>🌶️ ×${Math.floor(p / 300)}</button></div>`,
            );
          }
          return h;
        })(rpHTML)));
  } catch (e) {}
}
//# sourceURL=hell.js
