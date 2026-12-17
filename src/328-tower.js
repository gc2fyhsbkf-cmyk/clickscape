{
  const TW = {
    title: "It Lurks in the Tower",
    start: "start",
    mods: {
      noPack: "^gb_pick",
      extraPack: { bear_pelt: "an odd thing to bring up a tower" },
      packNote: "Edric Hale’s picks are waiting for you in this book, so bank lock picks stay at home.",
    },
    items: {
      bounty: [
        "Bloodied Bounty",
        "📜",
        "“Four hundred crowns to whoever rids my tower of the thing that lurks in it. Payable at the Drunken Boar, Millbrook. Signed, Y. Marr, Keeper.”",
      ],
      badge: ["Edric's Badge", "🛡️", "A pewter badge of the Free Company of the Ash Road. Edric Hale wore it for twenty years."],
      epicks: [
        "Edric's Picks",
        "🗝️",
        "A sellsword’s lock picks in an oilskin roll. Good steel. They bend but they do not break.",
        { pick: 11 },
      ],
      chalk: ["Stick of Chalk", "🖍️", "Edric marked every door he tried. You can do the same."],
      ironbar: ["Iron Bar", "🔩", "A length of black iron, as long as your arm and twice as heavy. It looks like it belongs in a machine."],
      lore: ["Marr's Journal Page", "📖", "“The Lurker came aboard at the Hollin Pass. I thought it was a bear. Bears do not knock.”"],
      compass: ["Marr's Compass", "🧭", "Its needle does not point north. It points up, to the stair."],
      diary: [
        "Trapper’s Diary",
        "📓",
        "Tam Ashby’s diary. The handwriting gets bigger and wilder towards the end, and the last pages are not writing at all.",
      ],
      key3: ["Gaoler's Ring of Keys", "🔑", "Seven keys on an iron ring. One of them is new and bright."],
    },
    slots: [
      { doors: ["@f1a", "@f1b", "@f1c"], stair: "f1stair", pool: ["f1arm", "f1dog", "f1larder", "f1mirror", "f1boar", "f1chest"] },
      { doors: ["@f2a", "@f2b", "@f2c"], stair: "f2stair", pool: ["f2read", "f2ink", "f2loop", "f2dark", "f2scribe", "f2window"] },
      { doors: ["@f3a", "@f3b", "@f3c"], stair: "f3stair", pool: ["f3cell", "f3gaol", "f3bones", "f3nest"] },
      { doors: ["@f4a", "@f4b", "@f4c"], stair: "f4stair", pool: ["f4gears", "f4bell", "f4warden", "f4spring"] },
    ],
    s: {
      start: {
        t: "Closing time at the Drunken Boar. Hob Tallow, the landlord, is stacking stools on tables with the weary patience of a man who has done it ten thousand times, and the last of the regulars are arguing about whose turn it is to buy. It has been a strange year in Millbrook: rotten harvests, a bad business out in the marsh, a Council that says less every month, and people drink a little later than they used to. You drain your mug, pull your cloak around you and step out into the cold.",
        c: [
          { t: "Walk home the usual way, past the well", to: "walk" },
          { t: "“Night, Hob.”", to: "hob" },
        ],
      },
      hob: {
        t: "Hob looks up from his stools. “Night,” he says, and then, as you reach the door: “Go straight home, mind. Folk have been hearing things down the back lanes. Whispering.” He shrugs his big shoulders. “Probably nothing. It’s always probably nothing, in Millbrook. Until it isn’t.”",
        set: ["hob"],
        c: [{ t: "Step outside", to: "walk" }],
      },
      walk: {
        t: "The square is empty and the moon is up. You are halfway past the well when you hear it: a whisper, right at your ear, so close you feel the breath of it. You spin round. Nobody. Then again, further off this time, from the mouth of a narrow alley between the chandler’s and the cooper’s. You have walked past that alley a thousand times. You are almost sure it was never that long.",
        c: [
          { t: "Follow the whispers into the alley", to: "alley" },
          { t: "Ignore them and walk on", to: "ignore" },
        ],
      },
      ignore: {
        t: "You walk on. The whisper follows, patient as a cat. It says your name. Not the name you use in Millbrook. Your real one, the one that belongs to the adventurer you came here to stop being. You stop walking. When you turn round, the alley is right beside you, though you are a hundred yards past where it should be.",
        c: [{ t: "Fine. Go down the alley", to: "alley" }],
      },
      alley: {
        t: "The alley is narrow and wet and smells of tallow. The whispers drift ahead of you, always one turn further on, and you have the strangest feeling that something is just out of reach: a hand, a word, a door you have forgotten. The walls close in. The walls open out. You take twenty steps, perhaps thirty. Then the cobbles under your boots turn to cold, wet grass, and the alley ends.",
        c: [{ t: "Step out of the alley", to: "foot" }],
      },
      foot: {
        t: "You are standing at the foot of a tower. It goes up and up, black stone furred with moss, windows lit a sick yellow, until its top is lost in the fog and the clouds. A stair of broken steps climbs to a great arched door. You know every building in Millbrook. This is not one of them. You turn to look back, and Millbrook is gone. Far off, impossibly far, a smudge of lights sits on the horizon, a whole night’s walk away. Thirty steps of alley brought you here.",
        c: [
          { t: "Walk back towards the lights", to: "walkback" },
          { t: "Look around the foot of the tower", to: "edric" },
        ],
      },
      walkback: {
        t: "You walk for an hour across empty heath towards the lights of home. They never come any closer. When you finally stop and look over your shoulder, the tower is right behind you, close enough to touch, as though it has been following you the whole way. So that is how it is going to be.",
        stam: -1,
        c: [{ t: "Look around the foot of the tower", to: "edric" }],
      },
      edric: {
        t: "At the bottom of the steps, slumped against a fallen block, is a man in a sellsword’s brigandine. He is grey with blood loss and his breath rattles. His sword lies across his knees, red to the hilt. When your shadow falls on him his eyes snap open. “Don’t,” he whispers. “Don’t go up. The corridors… they move. Doors that open on nothing. Stairs that come back to where they started. And it’s up there. It waits. It KNOWS where you’re going to be.”",
        c: [
          { t: "Kneel and try to help him", to: "edric2" },
          { t: "“What is up there?”", to: "edric3" },
        ],
      },
      edric3: {
        t: "“Big,” he says. “Bigger than a bear. Walks like a man when it wants to.” He laughs, and it turns into a cough. “I put my blade in it twice. It just… went somewhere else. Stepped through a wall and came back whole.” His hand finds your sleeve. “The tower moves for it. It doesn’t move for you. Remember that.”",
        set: ["warned"],
        c: [{ t: "Kneel and try to help him", to: "edric2" }],
      },
      edric2: {
        t: "There is nothing to be done, and you both know it. “Edric Hale,” he says. “Free Company of the Ash Road. Twenty years and I die on a doorstep.” He presses a bloodied paper into your hand and a pewter badge after it. “Bounty. Four hundred crowns. I wanted it for my girl, in Thornwick.” His eyes go past you, up the tower. “If you go… mark the doors. Chalk’s in my pack. It helps. A bit.” And then he is gone, between one breath and the next.",
        give: ["bounty", "badge"],
        c: [
          { t: "Search his pack", to: "edricpack" },
          { t: "Leave him in peace and climb the steps", to: "gate" },
        ],
      },
      edricpack: {
        t: "In the sellsword’s pack: a heel of bread gone hard, a waterskin, a stick of chalk worn to a stub, and a roll of oilskin holding the finest set of lock picks you have ever seen. You eat the bread at once. You will need it. You close Edric’s eyes and lay his sword across his chest, and you tell him, out loud, that his girl in Thornwick will get her share. You are not sure you mean it until you say it.",
        stam: 2,
        luck: 1,
        give: ["chalk", "epicks"],
        c: [{ t: "Climb the steps", to: "gate" }],
      },
      gate: {
        t: "The great door stands open a hand’s width. Beyond it, warm air and the smell of old paper and wet fur. As you put your hand on the iron ring the whispers stop, all at once, the way a room goes quiet when someone important walks in. The door swings open by itself. Somewhere far above, something heavy shifts its weight.",
        c: [{ t: "Go in", to: "f1hall" }],
      },
      f1hall: {
        t: "THE HALL OF DOORS. A round stone hall, lit by lamps that nobody has filled. Three doors lead out of it: one of carved oak, one bound in iron, and a small round one painted green, like a cottage door in a nursery tale. Every time you look away and look back, you are almost sure they have moved a little to the left. Edric said the corridors move. It seems the doors do too.",
        c: [
          { t: "The carved oak door", to: "@f1a", not: "v_f1a" },
          { t: "The iron-bound door", to: "@f1b", not: "v_f1b" },
          { t: "The small green door", to: "@f1c", not: "v_f1c" },
          { t: "Chalk the doors and feel for a draught", to: "f1stair", has: "chalk" },
        ],
      },
      f1arm: {
        t: "An armoury, or what is left of one. Racks of spears rusted to lace, helmets with moss growing in them, a suit of plate that has been opened from the inside like a tin. Among the junk you find two useful things: a short sword in good order, its edge still bright, and a bar of black iron as long as your arm, too heavy for a weapon and too neat for scrap.",
        skill: 1,
        give: ["ironbar"],
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1dog: {
        t: "A kennel. The straw is old and the bowls are dry, and in the corner a GAUNT HOUND gets slowly to its feet: a hunting dog left too long alone, all ribs and teeth, its eyes milky. It does not bark. It has forgotten how. It stands between you and the door, trembling, deciding.",
        c: [
          { t: "Hold out some food", to: "f1dogfed", tool: "food", use: 1 },
          { t: "Fight it", to: "f1dogfight" },
          { t: "Back out slowly", to: "f1hall" },
        ],
      },
      f1dogfed: {
        t: "The hound takes the food from your hand so gently you barely feel its teeth, and then it sits down on your foot, and that is that. On its collar is a brass tag: BRISKET. PROPERTY OF Y. MARR. IF FOUND, FEED HIM. You did. Brisket pads out of the kennel at your heel, and when you reach the hall he lifts his nose and growls, very low, at the ceiling.",
        luck: 2,
        set: ["brisket"],
        c: [{ t: "Back to the hall, with Brisket", to: "f1hall" }],
      },
      f1dogfight: {
        t: "You draw. The hound comes for you without a sound.",
        fight: { n: "Gaunt Hound", sk: 6, st: 7, win: "f1dogwin", flee: "f1hall" },
      },
      f1dogwin: {
        t: "The hound lies down in its straw as though it had only been waiting for permission. On its collar is a brass tag: BRISKET. PROPERTY OF Y. MARR. IF FOUND, FEED HIM. Somebody loved this dog once. Somebody went upstairs and did not come back down.",
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1larder: {
        t: "A larder, and a well-kept one: hams hanging from hooks, wheels of hard cheese, a crock of pickled eggs, a cask of small beer with a cup chained to it. Whoever keeps this tower meant to stay a long time. You eat standing up, like a soldier, and fill your pockets with what you can carry. Under a cheese you find a little purse with a note: FOR THE BUTCHER, THURSDAY.",
        stam: 4,
        gold: 4,
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1mirror: {
        t: "A narrow room with nothing in it but a tall mirror in a black frame. Your reflection is a moment late. When you raise your hand, it raises its hand; when you lower yours, it keeps its own up a heartbeat longer, and smiles. Behind it, in the glass, you can see a room that is not this room: a cell, and a woman in it, writing on the wall with a burnt stick.",
        c: [
          { t: "Reach into the mirror", luck: ["f1mirrorok", "f1mirrorbad"] },
          { t: "Back away to the hall", to: "f1hall" },
        ],
      },
      f1mirrorok: {
        t: "Your fingers go into the glass like cold water. The woman in the cell looks up, startled. She is maybe sixty, sharp-faced, ink on her fingers. “You’re not it,” she says. “Thank the stars. Third floor. Bring something heavy.” Then the glass is just glass, and your reflection is exactly on time.",
        luck: 1,
        set: ["sawmarr"],
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1mirrorbad: {
        t: "The glass bites. Your reflection grabs your wrist and pulls, and for an awful second you are half in and half out, and the room on the other side is full of teeth. You tear free and fall on your back. There is a ring of thin cuts round your wrist, like the marks of a bracelet.",
        stam: -3,
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1boar: {
        t: "You open the door and the smell hits you first: woodsmoke, spilled ale, wet dog. It is the back room of the Drunken Boar. Hob Tallow is right there, three feet away, wiping a mug and telling some wide-eyed traveller about the hero who went out to Punish. You shout. He does not hear you. You reach for him and your hand stops against nothing, like a window. On the table by the door, someone has left a full mug of Hob’s best brown.",
        c: [
          { t: "Drink the ale", to: "f1ale" },
          { t: "Close the door and leave home behind", to: "f1hall" },
        ],
      },
      f1ale: {
        t: "Your hand goes through the nothing as easily as through a curtain, just for the mug. It is real. It is cold. It is the best thing you have ever tasted. When you put it down empty, Hob glances at it, frowns, and looks straight at you, or through you. “Hm,” he says. “Draughty.” The door swings shut on its own.",
        stam: 3,
        luck: 1,
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1chest: {
        t: "A strongroom with one iron chest in the middle of the floor, its lock as big as your fist. The chest has been dragged here from somewhere else; there are long scrapes in the dust, and something has gnawed one corner. Whatever is inside, the thing upstairs wanted it and could not get it.",
        c: [
          { t: "Pick the lock", to: "f1chestopen", pick: "f1chest" },
          { t: "Lever it open with the iron bar", to: "f1chestopen", has: "ironbar" },
          { t: "Leave it and go back to the hall", to: "f1hall" },
        ],
      },
      f1chestopen: {
        t: "The lid comes up with a groan. Inside: a velvet bag of old crowns, a bottle of something amber and medicinal, and a leather-bound book, its first page torn out and tucked inside the cover. The torn page is in a neat, hurried hand.",
        gold: 10,
        stam: 2,
        give: ["lore"],
        c: [
          { t: "Read the page", to: "f1lore" },
          { t: "Back to the hall", to: "f1hall" },
        ],
      },
      f1lore: {
        t: "“My name is Ysolde Marr and this is my tower. It walks. I built it to walk, to map the roads between places, the ones that are not on any chart. A year ago at the Hollin Pass something came aboard in the night. I thought it was a bear. Bears do not knock. It learned the tower faster than I did. Now it moves the rooms the way I move my fingers. If you are reading this, I am upstairs somewhere, and I have posted a bounty, and I am very sorry.”",
        set: ["lore"],
        c: [{ t: "Back to the hall", to: "f1hall" }],
      },
      f1stair: {
        t: "Behind this door is not a room but a stair: a tight spiral of worn stone climbing into the dark, with a draught blowing down it that smells of old paper. You chalk an arrow on the wall at the bottom, for luck and for Edric. When you look back from the tenth step, the arrow has gone, and the hall below has rearranged itself to look like it never saw you.",
        c: [{ t: "Climb", to: "f2hall" }],
      },
      f2hall: {
        t: "THE LIBRARY. Shelves rise to a ceiling you cannot see, every one crammed with books, and ladders on rails slide about by themselves with a soft squeal. The books are whispering. That was the whispering in the alley, you realise: ten thousand books reading themselves aloud under their breath. Three doors open off the stacks. Over each one, a brass plate: FICTION. NON-FICTION. YOU.",
        c: [
          { t: "The door marked FICTION", to: "@f2a", not: "v_f2a" },
          { t: "The door marked NON-FICTION", to: "@f2b", not: "v_f2b" },
          { t: "The door marked YOU", to: "@f2c", not: "v_f2c" },
          { t: "Chalk the doors and feel for a draught", to: "f2stair", has: "chalk" },
        ],
      },
      f2read: {
        t: "A reading room, with a fire burning in the grate and a chair still warm. On the reading stand: a map of the whole country, inked by hand, with a red line wandering across it like the track of a drunk spider. It goes from the Hollin Pass to Thornwick, to the Ash Road, out round the marsh at Punish, and ends at Millbrook, at a tiny drawing of a tavern with a boar on the sign. Beside it, in red: HERE IT CHOSE TO STOP. WHY? And out in the marsh, where every map in Millbrook shows only water, this one shows a village, drawn in full: church, green, well and all, and a tiny label: PUNISH. In the margin, in the same red ink: “The Council paid me to leave it off. I left it off theirs.”",
        luck: 1,
        set: ["map"],
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2ink: {
        t: "This room is all ink. It drips from the ceiling, pools on the floor, runs down the shelves in black tears. As you step in, the pool in the middle rises up into the shape of a man made of every word ever crossed out: an INK WRETCH, with blotted fists and a face that keeps rewriting itself.",
        fight: { n: "Ink Wretch", sk: 8, st: 8, win: "f2inkwin", flee: "f2hall" },
      },
      f2inkwin: {
        t: "The Wretch splashes apart and runs away into the cracks between the flagstones, muttering. You are spattered black to the elbows. Where the ink dries on your skin it leaves words, faint and backwards: …AND THE HERO CLIMBED ON, NOT KNOWING THAT… The rest has smudged.",
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2loop: {
        t: "A short stair leads up from this room. You climb it and arrive at the bottom of a short stair. You climb it again and arrive, again, at the bottom of the same short stair, with the same crack in the third step. Edric said it: stairs that come back to where they started. It takes a cool head to see the trick of it.",
        c: [
          { t: "Study the stair and find the trick", skill: ["f2loopok", "f2loopbad"] },
          { t: "Chalk every step until you see the pattern", to: "f2loopok", has: "chalk" },
        ],
      },
      f2loopok: {
        t: "The trick is that you have to climb it backwards: eyes on where you have been, not where you are going. Halfway up, the stair gives up and lets you out into a little landing with a window, a bench and a jar of barley sugar. You sit down for a moment and suck a sweet. Then a door you had not noticed lets you back into the stacks.",
        stam: 2,
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2loopbad: {
        t: "You climb and climb, faster and faster, until your legs are burning and you are sobbing for breath, and you are still at the bottom of the same short stair. In the end you simply sit down on the third step. When you look up, you are back in the library, and an hour has gone that you will never get back.",
        stam: -3,
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2dark: {
        t: "Pitch dark. Not the dark of a room without a lamp, but the thick, furry dark at the back of a cupboard, the kind you were afraid of as a child. Something in here is breathing slowly, deeply, like a sleeper. A draught on your cheek says the room is big. A smell like a wet dog says the sleeper is bigger.",
        c: [
          { t: "Light a torch", to: "f2darklit", tool: "gb_torch", use: 1 },
          { t: "Feel your way across", luck: ["f2darkok", "f2darkbad"] },
          { t: "Back out quietly", to: "f2hall" },
        ],
      },
      f2darklit: {
        t: "Torchlight. The sleeper is a heap of old fur coats, dozens of them, piled up like a nest. Not breathing after all; it was the wind in the chimney. Under the coats you find the belongings of everyone who came up this tower before you: a cracked shield, a hat with a feather, a pair of boots, a purse. And a short iron bar, black and heavy, that looks like it belongs in some great machine.",
        gold: 8,
        give: ["ironbar", "diary"],
        c: [
          { t: "Read the diary on top of the pile", to: "f2diary" },
          { t: "Back to the stacks", to: "f2hall" },
        ],
      },
      f2diary: {
        t: "TAM ASHBY, TRAPPER, it says inside the cover. The first pages are neat: snares set, pelts taken, a tower seen at the Hollin Pass where no tower should be, a door left open on a cold night. Then: “Lost. Rooms move. Ate the dog’s food.” Then: “It’s the tower doing it. It LIKES me.” Then: “Fur on my arms this morning.” The last page is not writing at all. It is claw marks, pressed so hard they have torn the paper. Some poor adventurer, trapped up here hunting the beast, you think. You hope.",
        set: ["diary"],
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2darkok: {
        t: "You cross the room in the dark, toe to heel, and your outstretched hands find a door handle on the far side. The breathing never changes. Whatever was in there, you did not wake it. On your way out your foot kicks something that clinks: a purse, dropped by somebody less lucky.",
        gold: 5,
        give: ["diary"],
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2darkbad: {
        t: "Halfway across, you tread on something that squeaks. The breathing stops. For one long second nothing happens at all. Then something hits you in the dark like a falling wardrobe and you are thrown back through the door you came in by. It slams. From behind it comes a deep, satisfied huff, like a dog settling down again.",
        stam: -4,
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2scribe: {
        t: "A tiny study, and in it a SCRIBE, or the ghost of one, grey and thin as smoke, bent over a desk, scratching away with a quill. He does not look up. You read over his shoulder and your skin crawls. He is writing you. Every word you have said since the Drunken Boar, every step, numbered in sections like a children’s adventure book. He has just written: …AND THE HERO READ OVER THE SCRIBE’S SHOULDER.",
        c: [
          { t: "“What happens next?”", to: "f2scribe2" },
          { t: "Leave him to it", to: "f2hall" },
        ],
      },
      f2scribe2: {
        t: "The quill pauses. “That depends on you,” says the scribe, in a voice like a page turning. “It always does. That is the whole point of the book.” He dips his pen. “But I will tell you this, because I like you, and because I have written a great many endings for people who came up these stairs. The thing at the top heals itself by moving the tower. Stop the tower and it cannot heal. The heart of the tower is on the fourth floor. It is made of gears.”",
        set: ["scribe"],
        luck: 1,
        c: [{ t: "Thank him and leave", to: "f2hall" }],
      },
      f2window: {
        t: "A round window, the only one you have found that looks out instead of in. The view is wrong. It should be the heath, and Millbrook’s lights. Instead it is a marsh at night, dead trees and still black water, and a church tower leaning out of the mere like a drunk. Punish. On a branch outside, so close you could touch it, sits a crow as white as bone. It looks at you as though it knows you, and taps the glass once with its beak.",
        c: [
          { t: "Open the window", luck: ["f2windowok", "f2windowbad"] },
          { t: "Leave the window alone", to: "f2hall" },
        ],
      },
      f2windowok: {
        t: "The white crow hops onto the sill, drops something into your hand and is gone. A single white feather, and wrapped around it a strip of red thread like the charms Mother Hesk sells in Millbrook. You feel lighter, braver, the way you did when you were young and stupid and nothing had ever gone wrong yet.",
        luck: 2,
        stam: 2,
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2windowbad: {
        t: "The window opens onto the marsh and the marsh comes in: cold black water up to your knees in a heartbeat, and with it the smell of the drowned. You slam the window shut. The water drains away through the floorboards, but your boots are full of it and your teeth will not stop chattering.",
        stam: -2,
        c: [{ t: "Back to the stacks", to: "f2hall" }],
      },
      f2stair: {
        t: "A spiral stair again, wider this time, its steps worn into dips by the feet of someone who has climbed it every day for years. The whispering of the books fades behind you. In its place, from far above, a new sound: a slow tick… tick… tick, like the biggest clock in the world, and under it, a heavy padding of feet across the ceiling, following you up.",
        c: [{ t: "Climb", to: "f3hall" }],
      },
      f3hall: {
        t: "THE CELLS. A long gallery with iron-barred doors down both sides, most of them hanging open, a few rusted shut. Straw on the floor, chains on the walls. It is colder up here, and the ticking is louder. Three passages lead off the gallery, and you would swear on your mother’s grave that the gallery had four when you first looked. At the far end there is a dry alcove out of the draught, a good place to rest if you had something to sleep on.",
        c: [
          { t: "The left passage", to: "@f3a", not: "v_f3a" },
          { t: "The middle passage", to: "@f3b", not: "v_f3b" },
          { t: "The right passage", to: "@f3c", not: "v_f3c" },
          { t: "Chalk the passages and feel for a draught", to: "f3stair", has: "chalk" },
          { t: "Make camp in the alcove with your bedroll", to: "f3camp", tool: "gb_bedroll", use: 1, not: "f3camp" },
        ],
      },
      f3camp: {
        t: "You unroll your bedroll in the alcove, set your back to the stone and sleep the way soldiers sleep, all at once and with one hand on your weapon. Twice in the night the ticking stops and you wake to the sound of something big breathing on the other side of the wall. Twice it goes away again. In the morning you mark the alcove in your mind. If the tower kills you, you will come back here.",
        stam: 4,
        camp: 1,
        set: ["f3camp"],
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3cell: {
        t: "At the end of this passage is one cell with a lamp still burning in it, and in the cell is a woman: sixty or so, sharp-faced, ink to the wrists, her grey hair tied up with a quill through the knot. Every inch of wall behind her is covered in maps drawn in charcoal. “Oh, thank the stars,” she says. “A person. An actual person. I am Ysolde Marr, this is my tower, and that is my cell door, and it is locked.”",
        c: [
          { t: "Pick the lock", to: "f3free", pick: "f3cell" },
          { t: "Use the gaoler’s keys", to: "f3free", has: "key3" },
          { t: "Lever the door off its hinges with the iron bar", to: "f3free", has: "ironbar" },
          { t: "Wrench at the bars with your bare hands", skill: ["f3free", "f3cellbad"] },
          { t: "“I’ll be back.”", to: "f3hall" },
        ],
      },
      f3cellbad: {
        t: "You haul on the bars until something in your shoulder pops. The bars do not care. Ysolde winces in sympathy. “Bring something heavy,” she says. “Or a key. The gaoler has keys. The gaoler is not a nice man.”",
        stam: -2,
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3free: {
        t: "The door swings open and Ysolde Marr steps out, stretching like a cat. “A year,” she says. “A year it has kept me here, so that I would keep the tower walking. It cannot steer, you see. Only I can steer. It can only shuffle the rooms.” She presses something into your palm: a brass compass, its needle pointing straight up. “This always finds the stair. And when you face it (and you will have to face it, it will not let either of us leave), I will be at your shoulder. I know a few words that it does not like.”",
        set: ["marr"],
        give: ["compass"],
        luck: 2,
        c: [{ t: "Back to the gallery, together", to: "f3hall" }],
      },
      f3gaol: {
        t: "The gaoler’s room: a table, a stool, a fire, a pot of something grey. And the GAOLER himself, a hunched, long-armed thing in a leather apron with a ring of keys on his belt. Once he was a man. The tower has been chewing on him for a long time. He grins with too many teeth and picks up a cudgel studded with nails.",
        fight: { n: "The Gaoler", sk: 8, st: 9, win: "f3gaolwin", flee: "f3hall" },
      },
      f3gaolwin: {
        t: "The Gaoler goes down in a jangle of iron. On his belt, a ring of seven keys: six black with age, and one new and bright, cut for a door somebody wanted to make sure stayed shut. In his pot, under the grey stuff, there is a whole boiled chicken. You decide not to ask.",
        give: ["key3"],
        stam: 2,
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3bones: {
        t: "A cell full of bones: the last bounty hunters to try for Marr’s four hundred crowns. Their names are scratched on the wall above them. GILLY FENN, OF MILLBROOK. OSWIN THE TALL. A NAMELESS MAN WITH A GOOD HAT. Someone has laid them out neatly with their hands crossed, which is more than the tower did for them. Their packs are still here. So, probably, are their traps.",
        c: [
          { t: "Search the packs", luck: ["f3bonesok", "f3bonesbad"] },
          { t: "Say a word for them and leave", to: "f3bonesbless" },
        ],
      },
      f3bonesok: {
        t: "Gilly Fenn packed like someone who meant to come home: dried apples, a twist of salt beef, a purse of Millbrook pennies, and a letter to her mother that you put carefully in your coat. If you get out of here, somebody in Millbrook is going to hear how far she got.",
        stam: 3,
        gold: 6,
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3bonesbad: {
        t: "Oswin the Tall trapped his pack against thieves, and he was a cleverer man than his name suggests. A spring snaps, a blade flicks out, and you are holding your bleeding hand and swearing at a dead man.",
        stam: -3,
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3bonesbless: {
        t: "You stand over them a while. You say their names out loud, and the name of Edric Hale at the bottom of the stair, and you promise them the thing at the top. You are not a priest. But the cell feels warmer when you leave it, and you walk a little straighter.",
        luck: 2,
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3nest: {
        t: "This passage ends in a den. Straw and torn coats and bones, gnawed white, and over everything a reek of wet fur and old blood. On the walls, claw marks as long as your arm, deep in the stone. And in the far corner, sitting on its haunches in the shadows, watching you with small, clever, very human eyes: IT. The Lurker. Behind it, scratched into the stone over and over, the same three letters: TAM. TAM. TAM. It does not attack. It looks you up and down the way a butcher looks at a pig. Then it stands, and it is so much bigger than you thought.",
        c: [
          { t: "Throw the bear pelt over your shoulders and stand tall", to: "f3nestpelt", tool: "bear_pelt" },
          { t: "Let Brisket go to it", to: "f3nestdog", need: "brisket" },
          { t: "Back away very slowly", luck: ["f3nestok", "f3nestbad"] },
          { t: "Throw your iron bar at it and run", to: "f3nestok", has: "ironbar" },
        ],
      },
      f3nestpelt: {
        t: "You shrug the bear pelt over your head and shoulders and stand up straight in the doorway, and the Lurker stops. It sniffs. It tilts its great head one way, then the other, and makes a sound you would never have expected from it: a small, lost whimper, like a cub. For a long moment it looks at you as if you might be the one thing in the world it has been waiting for. Then you step back, and the spell breaks, and you get out while it is still deciding what you are.",
        luck: 3,
        set: ["seenit"],
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3nestdog: {
        t: "Brisket walks right up to the Lurker, tail low, and sniffs its outstretched paw. The Lurker goes perfectly still. Then, very slowly, it scratches the dog behind the ears with one sickle claw, the way you might scratch a dog you had owned once, long ago. “Good boy,” it says, in a voice like gravel in a sack. “Good boy. Go on.” Brisket comes back to you, and the Lurker turns its face to the wall. It does not watch you leave.",
        luck: 2,
        set: ["seenit"],
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3nestok: {
        t: "It lets you go. That is the worst part. It simply watches you back out of the den, and as you go it does something with its face that might be a smile. You notice two things before the door closes. Its left eye is milky and scarred, an old wound. And when it moves, the walls move with it, very slightly, like a curtain in a breeze.",
        set: ["seenit"],
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3nestbad: {
        t: "You back away, and your heel finds a bone, and the bone cracks like a whip. The Lurker moves. You do not see it cross the room; you only feel its paw, the size of a shovel, open you from shoulder to hip and throw you out into the passage. The door slams on its laughter. It was only playing.",
        stam: -5,
        set: ["seenit"],
        c: [{ t: "Back to the gallery", to: "f3hall" }],
      },
      f3stair: {
        t: "A stair, steep and narrow, and the ticking is deafening now, a great slow beat in the stone like the heart of some vast animal. Every tick, the stair twitches a finger’s width to the left. You climb with one hand on the wall, counting ticks, until you come out into a room full of brass light.",
        c: [{ t: "Climb", to: "f4hall" }],
      },
      f4hall: {
        t: "THE CLOCKWORK HEART. The whole floor is one vast machine: wheels as tall as houses turning slowly in the gloom, chains as thick as your waist, pistons rising and falling with a sigh of steam. This is what moves the tower. Every turn of the great wheel, the rooms below you shuffle like a deck of cards. Three gantries lead off across the machinery, and above them all, one last stair winds up into the dark.",
        c: [
          { t: "The left gantry", to: "@f4a", not: "v_f4a" },
          { t: "The middle gantry", to: "@f4b", not: "v_f4b" },
          { t: "The right gantry", to: "@f4c", not: "v_f4c" },
          { t: "Follow Marr’s compass to the stair", to: "f4stair", has: "compass" },
          { t: "Chalk the gantries and feel for a draught", to: "f4stair", has: "chalk" },
        ],
      },
      f4gears: {
        t: "The gantry ends at the heart of the heart: two great toothed wheels meshing together with a sound like the world grinding its teeth. Between them, where a pin should hold the escapement, there is an empty socket. Something has taken the pin out, so that the tower never stops shuffling, never settles, never lets anything leave. Jam the wheels, and the tower stops. And whatever lives up there stops healing.",
        c: [
          { t: "Drive the iron bar into the socket", to: "f4jam", has: "ironbar" },
          { t: "Lash the wheels together with rope", to: "f4jam", tool: "gb_rope", use: 1 },
          { t: "Stuff your cloak into the teeth", skill: ["f4jam", "f4jambad"] },
          { t: "Leave the machine running", to: "f4hall" },
        ],
      },
      f4jam: {
        t: "There is a scream of metal, a shudder that goes through the whole tower from root to roof, and then, for the first time since the Drunken Boar, silence. The ticking stops. The pistons sigh and settle. Far below, you hear doors slam all over the tower as the rooms fall back into the places they were built to be. And from above, through the ceiling, comes a roar of pure, astonished rage.",
        set: ["jammed"],
        luck: 1,
        c: [{ t: "Back to the hall", to: "f4hall" }],
      },
      f4jambad: {
        t: "The wheels take your cloak, and very nearly your arm with it. You tear free with a shredded sleeve and a long, ugly graze, and watch your good wool cloak go round the great wheel and vanish into the machine. The ticking does not even stumble.",
        stam: -3,
        c: [{ t: "Back to the hall", to: "f4hall" }],
      },
      f4bell: {
        t: "A bell hangs here in a cage of brass, as big as a cart, green with age. Engraved round its lip: I RING FOR THE WAY HOME. You put your palm on it, and it hums under your hand, a low note you feel in your teeth and your breastbone, and for a moment the whole tower seems to remember where it is supposed to be. The hum steadies you, like a hand on your shoulder.",
        luck: 2,
        stam: 1,
        c: [{ t: "Back to the hall", to: "f4hall" }],
      },
      f4warden: {
        t: "A BRASS WARDEN guards this gantry: a figure of plates and rivets eight feet tall, with a lantern for a face and pistons for arms. Marr built it to keep the machine safe. The Lurker has taught it a new idea of what safe means. Its lantern turns red as you step onto the gantry.",
        fight: { n: "Brass Warden", sk: 9, st: 10, win: "f4wardenwin", flee: "f4hall" },
      },
      f4wardenwin: {
        t: "The Warden topples off the gantry and falls a long way into the machinery, and the machinery eats it with a noise like a cart going down a staircase. In the alcove it was guarding: a toolbox, a flask of tea that is somehow still warm, and a handful of brass crowns stamped with a picture of the tower.",
        gold: 8,
        stam: 2,
        c: [{ t: "Back to the hall", to: "f4hall" }],
      },
      f4spring: {
        t: "A little fountain, of all things, set into the wall among the gears: a spring that rises from somewhere deep in the earth, the water clear and cold and tasting of stone. The tower must have scooped it up on its travels, a hundred miles away. You drink until your belly aches, and wash the blood and ink off your hands.",
        stam: 4,
        c: [{ t: "Back to the hall", to: "f4hall" }],
      },
      f4stair: {
        t: "The last stair. It is long, and it is open to the sky at the top, and the wind comes down it carrying rain and the smell of wet fur. You check your weapon. You check your pack. You think of Edric on the doorstep and Gilly Fenn’s letter in your coat and Hob Tallow saying it’s always probably nothing, in Millbrook. Until it isn’t.",
        c: [{ t: "Climb to the top", to: "summit" }],
      },
      summit: {
        t: "The roof of the tower is a round stone platform under a sky full of racing cloud. The fog lies below you like a sea. And in the middle of it, rising from a throne of stacked bones, is the LURKER: a bear that learned to walk like a man, or a man who learned to be a bear, nine feet of matted black fur and yellow teeth and long clever hands with claws like sickles. It looks at you, and then past you, and you realise it has been waiting for this. It has been waiting for anyone.",
        c: [
          { t: "Step forward and face it", to: "summitj", need: "jammed" },
          { t: "Step forward and face it", to: "summitn", not: "jammed" },
        ],
      },
      summitn: {
        t: "“Little one,” it says. Its voice is a growl with words in it, like gravel in a sack. “Do you hear my tower? Do you hear it walking?” Behind it, the stones of the roof are shifting, sliding, rearranging. “Every wound you give me, I give back to the tower. Every step it takes, I am whole again. Come. Let us see how many steps you have in you.”",
        c: [
          { t: "Fight it at Ysolde Marr’s side", to: "lurkm", has: "compass" },
          { t: "Fight it", to: "lurka", not: "marr" },
        ],
      },
      summitj: {
        t: "The Lurker’s fur is standing on end. It turns in a circle, sniffing, snarling, pawing at the stones of the roof, which stay exactly where they are. “What did you DO?” it roars. “My tower! My lovely walking tower!” For the first time, you see something in its small human eyes that looks very much like fear. Then it sees you looking, and the fear turns to hate.",
        c: [
          { t: "Fight it at Ysolde Marr’s side", to: "lurkc", has: "compass" },
          { t: "Fight it", to: "lurkb", not: "marr" },
        ],
      },
      lurka: {
        t: "It comes at you on all fours and rises at the last moment like a wave. Every time you cut it, the roof shudders and the wound closes like a mouth.",
        fight: { n: "The Lurker (the tower heals it)", sk: 11, st: 22, win: "lurkwin" },
      },
      lurkm: {
        t: "Ysolde Marr steps up beside you, her quill in her hand like a wand, and speaks a word you do not catch. The Lurker flinches as if she had struck it. “You,” it snarls. “Little map-maker. I should have eaten you.” Every time you cut it, the roof shudders and the wound closes, but slower now, because Marr is fighting the tower for every turn.",
        fight: { n: "The Lurker (Marr slows it)", sk: 10, st: 18, win: "lurkwin" },
      },
      lurkb: {
        t: "It comes at you on all fours and rises at the last moment like a wave. But when your blade bites, the roof stays still, and the wound stays open, and the Lurker howls in a way that tells you it has not felt pain in a long, long time.",
        fight: { n: "The Lurker (the tower is stopped)", sk: 10, st: 16, win: "lurkwin" },
      },
      lurkc: {
        t: "Ysolde Marr steps up beside you and speaks a word, and the Lurker flinches. The tower is still; the Lurker is bleeding; and for the first time in a year, it is the one who is trapped. “Together,” Marr says, very calmly. “On my word.”",
        fight: { n: "The Lurker (stopped and slowed)", sk: 9, st: 15, win: "lurkwin" },
      },
      lurkwin: {
        t: "The Lurker staggers back to the edge of the roof, bleeding from a dozen wounds, and for a moment, in a flash of lightning, you see the man under the fur: an ordinary, frightened man with a scar over one eye, who climbed aboard a strange tower at the Hollin Pass on a cold night and never got off. Your last blow takes a claw clean off its paw. It looks down at the claw on the stones, and up at you, and it does not roar. It laughs. Then it goes over the parapet. You run to the edge in time to see a great dark shape land in the trees far below, roll, rise, and lope away into the woods without looking back.",
        c: [
          { t: "Read the name off the diary and shout it after it", to: "lurkname", has: "diary" },
          { t: "Take the claw as proof for the bounty", to: "endkill", not: "marr" },
          { t: "Turn to Ysolde Marr", to: "endmarr", need: "marr" },
        ],
      },
      lurkname: {
        t: "“TAM!” you shout into the rain. “TAM ASHBY!” Far below, at the edge of the trees, the dark shape stops. It stands there a long time, up on two legs like a man, looking back at the tower. Then it drops onto all fours and is gone. You are fairly sure you have not seen the last of it.",
        luck: 1,
        c: [
          { t: "Take the claw as proof for the bounty", to: "endkill", not: "marr" },
          { t: "Turn to Ysolde Marr", to: "endmarr", need: "marr" },
        ],
      },
      endkill: {
        t: "You wrap the claw, as long as a carving knife, in your cloak. When you climb back down, the stairs are where they were, and the doors open onto the rooms they promise, and the great door at the bottom opens onto an alley that smells of tallow. Thirty steps later you are standing by the well in Millbrook square at dawn. The tower is gone. At the Drunken Boar, Hob Tallow is unlocking the door. He looks at the claw, then at you. “There was a letter left for you,” he says slowly. “Last night. Four hundred crowns in it.” He fetches it. Then he fetches the good brandy. Neither of you mentions that the bounty said rid the tower of the thing, not kill it, and that somewhere out in the woods it is still alive. As you leave, you glance back down the alley between the chandler’s and the cooper’s. It is exactly as long as it always was. You could swear, though, that for a moment, very far off, a yellow window blinked at you.",
        end: "lurk_kill",
      },
      endmarr: {
        t: "Ysolde Marr walks you down through her tower, room by room, putting things right with a word here and a touch there. At the bottom she lays Edric Hale’s body inside the door, under a blanket, and says she will take him home to Thornwick herself; the tower knows the way. “It ran,” she says, watching the woods. “It will try to find its way back to her. They always want to come home.” You are not sure whether she means the Lurker or the tower. “It never stopped anywhere for a year, you know. Not once. Then it stopped here.” She looks at you for a long moment, and does not finish the thought. “You will find the bounty at the Drunken Boar,” she says. “I paid it in advance. Optimist.” She shakes your hand. “And if you ever need a road that isn’t on any map, stand in an alley and whisper my name. The tower will come.” Thirty steps later you are by the well in Millbrook at dawn, with a brass compass in your pocket whose needle, very faintly, still points up.",
        end: "lurk_marr",
      },
    },
  };
  for (const [k, v] of Object.entries({
    edric: "t_edric",
    f1hall: "t_hall",
    f2scribe: "t_scribe",
    f3cell: "t_marr",
    f4jam: "t_gears",
    summit: "t_lurker",
  }))
    TW.s[k].ill = v;
  const ends = {
    lurk_kill: {
      name: "Ending: the Lurker driven out",
      first: { coins: 2e4, item: "gb_lurkclaw" },
      again: { coins: 4e3 },
      drops: [
        ["bear_pelt", 4, 0.6],
        ["gb_lurkclaw", 1, 0.04],
      ],
    },
    lurk_marr: {
      name: "Ending: the Keeper set free (the true ending)",
      first: { coins: 3e4, item: "gb_marrcompass" },
      again: { coins: 6e3 },
      drops: [
        ["bear_pelt", 6, 0.75],
        ["gb_lurkclaw", 1, 0.05],
      ],
    },
  };
  {
    const base = ITEMS.amulet_of_strength || ITEMS.gold_necklace,
      mk = (id, name, emoji, extra) => {
        ITEMS[id] = {
          ...(base || {}),
          id: id,
          name: name,
          value: 6e3,
          cat: "gear",
          slot: "neck",
          emoji: emoji,
          req: {},
          _req: {},
          ...extra,
        };
      };
    (mk("gb_lurkclaw", "Lurker's Claw", "🦴", { str: 8, rstr: 7, mdmg: 3, atk: 5 }),
      mk("gb_marrcompass", "Marr's Compass", "🧭", { atk: 7, str: 5, def: 7, rstr: 5, mdmg: 4, matk: 4 }));
  }
  gbRegister("tower", TW, {
    title: TW.title,
    endN: 2,
    ends: ends,
    intro:
      "Closing time at the Drunken Boar. On the walk home, a whisper calls you down an alley that was never that long, to the foot of a tower that was never there. The doors inside are dealt like cards: every climb is different.",
    sub: "Four floors and a roof · doors that move · two endings",
  });
}
//# sourceURL=tower.js
