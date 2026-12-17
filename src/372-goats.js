for (const id of ["gb_crowblade", "gb_witchbane", "gb_crowcharm", "gb_lurkclaw", "gb_marrcompass", "gb_gatebrand"]) {
  const it = ITEMS[id];
  it &&
    "neck" === it.slot &&
    ((it.slot = "ring"),
    (it.kind = "ring"),
    (it.name = it.name.replace(/Pendant|Locket|Charm/, "Ring").replace(/^Marr's Compass$/, "Marr's Compass Ring")));
}
{
  const W = {
      title: "Wild Goats?",
      start: "start",
      items: {
        hoe: ["Broken Hoe", "🪓", "Snapped clean at the neck. The maker's mark is a P, stamped into the iron."],
        straps: ["Old Harness Straps", "🟫", "Good leather gone stiff. Enough for a goat halter, if you had a buckle."],
        form7: ["Form Seven", "📄", "“Application for the Loan of Council Property (Ladders, Long).” Needs a householder's signature."],
        bun: ["Sticky Bun", "🥮", "Still warm. Glazed with something that might be honey."],
        thread: ["Red Thread", "🧵", "A hank of bright red silk thread from Dilys Marrow's sewing box."],
        fly: ["Red Fly", "🪝", "A trout fly you tied yourself: red silk on a small hook, with a whisker of goose feather."],
        trout: ["Dawn Trout", "🐟", "A fat speckled trout from below the weir, caught at first light."],
        seed: ["Clover Seed", "🌱", "Mother Hesk's sweet clover. “Rich soil, and somebody who knows what they're doing.”"],
        clover: ["Sweet Clover", "🍀", "An armful of sweet clover. Every goat in Millbrook would sell its mother for it."],
        buckle: ["Iron Buckle", "🔗", "Forged by Gideon Pike himself, and he wants you to know it."],
        halter: ["Goat Halter", "🪢", "Stitched by you, buckled by Gideon. Fit for a goat with ideas above its station."],
      },
      s: {
        start: {
          t: "Somebody is hammering on your door at dawn, and it is not a polite hammering. You open it to Nell Dunn, the goat farmer from the lane end, in her nightgown, a coat and one boot. “My goats!” she says. “All six! Gone in the night, and you know where I found them? On the ROOF of the DRUNKEN BOAR, eating Hob Tallow's thatch like it's Sunday dinner!”",
          c: [{ t: "Ask what happened", to: "nell" }],
        },
        nell: {
          t: "“The Reverend led them out,” Nell says. The Reverend is her billy goat: a long grey beard, yellow eyes and the face of a bishop who has been handed the wrong sermon. “Through the gap where my fence post fell over. And why did my fence post fall over? Because Gideon Pike sold me a hoe that snapped the first time I put my weight on it, so I never got that post in straight!” She pushes a bundle of stiff old harness straps into your arms. “You're handy. Get my goats home, all six, and there's a crate in it for you: seed, stock, the lot. Enough to start a proper farm.”",
          give: ["straps"],
          set: ["met"],
          c: [
            { t: "Look at the broken hoe", to: "hoe" },
            { t: "Head into Millbrook", to: "square" },
          ],
        },
        hoe: {
          t: "The hoe is snapped clean at the neck. On the iron, just below the break, is a maker's mark: a letter P, stamped deep. You turn it to the light. The round part of the P is on the left-hand side, so the letter looks back over its own shoulder. “Pike's mark,” Nell spits. “Take it. Wave it under his nose for me.”",
          give: ["hoe"],
          set: ["hoeseen"],
          c: [{ t: "Head into Millbrook", to: "square" }],
        },
        square: {
          t: "Millbrook square is waking up. Smoke rises from Marrow's Bakery. A small boy with a large opinion of himself sits on the rim of the well, kicking his heels. And across the square, on the thatched roof of the Drunken Boar, six goats are having the best morning of their lives. The biggest, the grey one, is watching you. You get the feeling he has been watching you for some time.",
          c: [
            { t: "The Drunken Boar", to: "boar" },
            { t: "Mother Hesk's house", to: "hesk" },
            { t: "Down to the docks", to: "docks" },
            { t: "Gideon Pike's smithy", to: "smithy" },
            { t: "Marrow's Bakery", to: "bakery" },
            { t: "The Council hall", to: "council" },
            { t: "The boy on the well", to: "teddy" },
            { t: "Back to Nell's farm", to: "farm" },
            { t: "Wait for the closing bell and bring the goats down", to: "closing", need: "bell", has: "clover", has2: "halter" },
          ],
        },
        boar: {
          t: "Hob Tallow is standing in his own yard with a broom, glaring at his own roof. Bits of thatch drift down like snow. “Six of them,” he says. “Eating my roof. If it rains tonight I'll have goats AND puddles in my best room.” He leans on the broom. “There's a ladder long enough, but it's Council property, and Abel Pryce keeps it locked up like it's the crown jewels. And that grey devil won't come down for anyone. Only time I ever saw him come down off anything, it was for the clover woman.” He lowers his voice. “And if Dilys Marrow hears one more word about my business, I'll scream. She thinks I water the ale.” A pause. “I do water the ale. She doesn't need to know.”",
          set: ["hobale"],
          c: [
            { t: "Ask Hob to sign Form Seven", to: "hobsign", has: "form7", not: "bell" },
            { t: "Ask Hob to ring the closing bell early", to: "hobbell", need: "teddybell", not: "bell" },
            { t: "Back to the square", to: "square" },
          ],
        },
        hobsign: {
          t: "Hob reads Form Seven very slowly, moving his lips. “Householder's signature,” he says. “For the loan of the ladder. To get the goats off my roof.” He hands it back. “Get the goats off my roof first, and I'll sign anything you like.” You open your mouth to explain the problem with this, and close it again. The ladder needs his signature. His signature needs the goats down. The goats need the ladder. There has to be another way off that roof.",
          c: [{ t: "Back to the square", to: "square" }],
        },
        hobbell: {
          t: "“Ring the closing bell? At SUNDOWN?” Hob looks at you as if you have asked him to set fire to the beer. “Why would I do a daft thing like that?”",
          c: [
            { t: "“For the goats' sake. They must be frightened up there.”", to: "hobno1" },
            { t: "“Every minute they're up there, nobody's coming in for a drink.”", to: "hobyes" },
            { t: "“Teddy Fenwick says it works.”", to: "hobno2" },
          ],
        },
        hobno1: {
          t: "“Frightened?” Hob points the broom at the roof, where the grey goat is calmly eating the weathervane. “Does that look frightened to you?”",
          c: [{ t: "Try another argument", to: "hobbell" }],
        },
        hobno2: {
          t: "“Teddy Fenwick,” says Hob, “is the boy who broke my front window last summer. I'd bet my teeth on it. I am not taking advice from Teddy Fenwick.”",
          c: [{ t: "Try another argument", to: "hobbell" }],
        },
        hobyes: {
          t: "Hob opens his mouth to argue, and looks at his empty yard, and his empty benches, and the three regulars who have been standing at the far side of the square all morning, too scared of the goats to come in. He closes his mouth. “Closing bell at sundown,” he says. “Early. Once. If this doesn't work, you're paying for the thatch.”",
          set: ["bell"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        hesk: {
          t: "Mother Hesk's garden looks as if a small army has marched through it, and in a way one has: the clover patch by her door is nibbled down to bare earth, with neat little hoof prints all the way to the gate. “Your friend's goats,” she says, stirring a pot. “Ate every leaf of my sweet clover on the way to the pub. I need that clover. And I need a dawn trout, fresh, for the Abney boy's broth: he's got a fever and nothing else will stay down.” She looks at you sideways. “I trade favour for favour. I never give.”",
          c: [
            { t: "Give Hesk the dawn trout", to: "heskgive", has: "trout" },
            { t: "“Why do the goats want your clover so badly?”", to: "heskwhy", not: "heskwhy" },
            { t: "Back to the square", to: "square" },
          ],
        },
        heskwhy: {
          t: "“Sweet clover,” says Hesk, “is to a goat what Hob's ale is to Hob. That grey billy would follow a handful of it into a bonfire.” She sniffs. “There's seed in my jar. But a trout first.”",
          set: ["heskwhy"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        heskgive: {
          t: "Hesk takes the trout, weighs it in her hand, and nods. She fetches down a little jar. “Clover seed. It wants rich soil and somebody who knows what they're doing. You've the look of somebody who might.” From the back room comes a small cough, and then a smaller voice asking if that is fish.",
          take: ["trout"],
          give: ["seed"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        docks: {
          t: "Old Crane is mending nets at the end of the jetty, humming. He has been the ferryman since before most of Millbrook was born, and he has heard so many shouted questions across the water that his ears seem to keep only the last word of anything anybody says to him.",
          c: [
            { t: "“Good morning! Where would a man catch a dawn trout?”", to: "cranegood", not: "crane" },
            { t: "“Excuse me, could you tell me where to fish?”", to: "cranefish", not: "crane" },
            { t: "“I need to catch a trout at dawn.”", to: "cranedawn", not: "crane" },
            { t: "“Do you know about trout, old man?”", to: "craneman", not: "crane" },
            { t: "Tie a red fly with Dilys's thread", to: "tiefly", need: "crane", has: "thread" },
            { t: "Fish below the weir at first light", to: "fishing", need: "crane", has: "fly", not: "caught" },
            { t: "Back to the square", to: "square" },
          ],
        },
        cranefish: {
          t: "“Fish?” says Old Crane. “Fridays. Always been Fridays. Ask the chapel.” He goes back to his net.",
          c: [{ t: "Try again", to: "docks" }],
        },
        cranedawn: {
          t: "“Dawn?” Old Crane points east without looking up. “Comes up over there, most days. Been doing it for years.”",
          c: [{ t: "Try again", to: "docks" }],
        },
        craneman: {
          t: "“Man?” Old Crane draws himself up. “I've been a man for seventy-one years, thank you very much, and a better one than some.” He sniffs and turns his back.",
          c: [{ t: "Try again", to: "docks" }],
        },
        cranegood: {
          t: "“Trout!” Old Crane lights up. “Now you're talking. Below the weir, in the slack water by the alders. They rise at first light and not a minute after. And they're fussy. They only rise to red.” He taps his nose. “Red at morning, sailor's warning. Red on the hook, trout in the book.” He seems very pleased with this.",
          set: ["crane"],
          c: [{ t: "Thank him and go", to: "docks" }],
        },
        tiefly: {
          t: "You sit on the jetty and tie a fly the way you were taught: a turn of red silk, a twist of wool for a body, a whisker of goose feather for legs, whipped tight and finished with a knot you could not undo with your teeth. Old Crane watches over your shoulder and says nothing, which from him is high praise.",
          take: ["thread"],
          give: ["fly"],
          c: [{ t: "Back to the docks", to: "docks" }],
        },
        fishing: {
          t: "You are below the weir before the birds are up, with the mist lying flat on the water. You read the slack water by the alders, cast upstream, mend the line, and let the red fly swing round on the current. Once. Twice. On the third swing the water bulges and the line goes tight, and for a long minute it is you against a very determined fish. Then it is in the net: a fat speckled trout, gleaming.",
          give: ["trout"],
          set: ["caught"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        bakery: {
          t: "Dilys Marrow's bakery smells of hot bread and other people's secrets. Dilys knows everything that happens in Millbrook, usually before it happens. “And I'll tell you what's been happening in MY bakery,” she says, before you can speak. “Bread going missing from the flour store. Three loaves this week, and half a sack of flour, and nobody's broken in. Just crumbs. Little round crumbs, everywhere, as if something's been eating straight out of the sack.” She folds her arms. “Now. What do you want?”",
          set: ["bread"],
          c: [
            { t: "Buy a sticky bun", to: "bunbuy", gold: 2, not: "bunbought" },
            { t: "Ask for some red thread", to: "dilthread", not: "gossiped" },
            { t: "Ask about Nell's broken hoe", to: "dilhoe", has: "hoe", not: "peddler" },
            { t: "Back to the square", to: "square" },
          ],
        },
        bunbuy: {
          t: "Dilys wraps a sticky bun in paper and takes your two gold with the speed of long practice. “Don't you go giving that to the Fenwick boy,” she says. “He's had four already this week, and that's just the ones he paid for.”",
          give: ["bun"],
          set: ["bunbought"],
          c: [
            { t: "Back to the bakery counter", to: "bakery" },
            { t: "Back to the square", to: "square" },
          ],
        },
        dilthread: {
          t: "“Red thread? From my sewing box?” Dilys smiles like a cat who has found a mouse with a purse. “That thread's not for sale, love. But I'll trade it.” She leans across the counter. “For a bit of news. Something I don't already know.”",
          c: [
            { t: "“Hob Tallow waters his ale.”", to: "dilale", need: "hobale" },
            { t: "“It was Teddy Fenwick who broke Hob's window.”", to: "dilteddy", need: "teddywin" },
            { t: "“I'll come back when I've heard something.”", to: "bakery" },
          ],
        },
        dilale: {
          t: "Dilys gasps with real joy. “I KNEW it. I've said it for years. Wait till I tell the chapel ladies.” She ducks into the back and comes out with a hank of bright red silk thread. “Pleasure doing business.” Somewhere across the square, Hob Tallow sneezes and does not know why.",
          give: ["thread"],
          set: ["gossiped"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        dilteddy: {
          t: "“The Fenwick boy! I KNEW it.” Dilys hands over a hank of bright red thread and is out of the door before you can take it back, apron flapping, heading for Mrs Fenwick's. Through the window you watch Teddy see her coming, understand everything at once, and give you a look of pure betrayal.",
          give: ["thread"],
          set: ["gossiped", "snitch"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        dilhoe: {
          t: "Dilys turns the hoe over and squints at the stamp. “Oh, I remember these,” she says. “Peddler at last year's harvest fair, a man with one ear, selling hoes and spades cheap off the back of a cart. ‘Pike's finest,’ he was shouting. ‘Half the price of the real thing!’ Half of Millbrook bought one.” She sniffs. “Nell Dunn was first in the queue. Never could resist a bargain, that woman.”",
          set: ["peddler"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        smithy: {
          t: "Gideon Pike's smithy rings like a bell. Over the door hangs his sign, and on it, burned deep into the wood, is the great P that he stamps on everything he makes: a proper P, standing up straight, with its round part on the right. Gideon himself is a wall of leather apron with a beard on top. “If you're here for Nell Dunn,” he says without looking up, “you can turn round. That woman told the whole of Millbrook my work snaps. MY work.”",
          set: ["signseen"],
          c: [
            { t: "Show him the broken hoe", to: "hoeshow", has: "hoe", not: "gideonok" },
            { t: "Ask him to make a buckle", to: "nobuckle", not: "gideonok" },
            { t: "Back to the square", to: "square" },
          ],
        },
        nobuckle: {
          t: "“A buckle,” says Gideon. “For what?” You explain about the halter. “For Nell Dunn's goat. No. Not if it was going within a mile of Nell Dunn. Not if the King asked me personally.” He hits the anvil hard enough to make the point twice.",
          c: [{ t: "Back to the square", to: "square" }],
        },
        hoeshow: {
          t: "Gideon takes the hoe as if it is a dead rat. He looks at the break. He looks at the stamp. “That,” he says slowly, “is my mark.” He hands it back. “So tell me, clever one. What's wrong with it?”",
          c: [
            { t: "“Your P is stamped the wrong way round.”", to: "hoeright", need: "signseen" },
            { t: "“The handle's ash, not hickory.”", to: "hoewrong1" },
            { t: "“It's too short for a tall woman.”", to: "hoewrong2" },
          ],
        },
        hoewrong1: {
          t: "“Ash is a fine wood for a hoe handle,” says Gideon, offended on behalf of every ash tree in the county. “I use it myself.”",
          c: [{ t: "Think again", to: "hoeshow" }],
        },
        hoewrong2: {
          t: "“Then she should've bent her knees,” says Gideon, and goes back to his anvil.",
          c: [
            { t: "Think again", to: "hoeshow" },
            { t: "Back to the square", to: "square" },
          ],
        },
        hoeright: {
          t: "Gideon goes very still. He looks up at his own sign over the door, with its big upright P, round part on the right. He looks down at the hoe, at the little P looking back over its shoulder. “That,” he says, “is not my P.” Then he frowns. “Mind you, anybody can stamp a thing badly in a hurry. Even me, on a bad day. That proves nothing.”",
          c: [
            { t: "“Dilys saw a peddler selling ‘Pike's finest’ at last year's fair.”", to: "gideonwin", need: "peddler" },
            { t: "“I'll be back.”", to: "square" },
          ],
        },
        gideonwin: {
          t: "For a moment Gideon Pike says nothing at all. Then he begins to laugh, a huge rolling laugh that sets the horseshoes on the wall jingling. “A one-eared peddler! Selling FAKES of MY work! At HALF the price!” He wipes his eyes. “Do you know, that's the nicest thing anybody's said about me in a year. Somebody thought my name was worth stealing.” He seizes his tongs. In ten minutes there is a black iron buckle cooling in the trough, and in twenty there is a new hoe, a real one, with a real P. “The buckle's for you,” he says. “The hoe I'll take to Nell myself. And I'll tell her she's a fool for buying off a cart. To her face.” He seems to be looking forward to it.",
          give: ["buckle"],
          set: ["gideonok"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        council: {
          t: "The Council hall is cold, quiet and full of paper. Behind a desk built like a small fort sits Abel Pryce, clerk to the Council, author of A Short History of Millbrook (unpublished), keeper of the keys, the seal, and the ladder.",
          c: [
            { t: "Ask to borrow the long ladder", to: "form", not: "form7" },
            { t: "Ask what the Council means to do about the goats", to: "committee", not: "committee" },
            { t: "Back to the square", to: "square" },
          ],
        },
        form: {
          t: "“The long ladder,” says Abel Pryce, with deep satisfaction, “is Council Property.” He takes a form from one of his many drawers. “Form Seven. Application for the Loan of Council Property, Ladders, Long. It must be signed by a householder of good standing, and witnessed, and returned in person.” He blows on the ink. “We have rules for a reason. In the Goat Crisis of thirty years ago, the ladder was lent without a Form Seven, and it was never seen again.”",
          give: ["form7"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        committee: {
          t: "“The goats,” says Abel Pryce, brightening, “are a matter for the Goat Committee.” He writes your name at the top of a fresh sheet. “Which you have just joined. Congratulations. The first meeting is now.” The first meeting lasts an hour and a half, has minutes, and ends with a vote to hold a second meeting. You leave feeling older.",
          stam: -1,
          set: ["committee"],
          c: [{ t: "Escape to the square", to: "square" }],
        },
        teddy: {
          t: "Teddy Fenwick is about nine, and has the air of a man who has seen it all. “I know things,” he says, before you can ask. “About goats. About the Boar. About who did what.” He holds out a sticky hand. “Things cost a bun.”",
          c: [
            { t: "Give Teddy the sticky bun", to: "teddybun", has: "bun" },
            { t: "“What sort of things?”", to: "teddytease", not: "teddybell" },
            { t: "Back to the square", to: "square" },
          ],
        },
        teddytease: {
          t: "“Goat things,” says Teddy mysteriously. “Bell things.” He makes a sound like a bun being eaten. “Things that cost a bun.”",
          c: [{ t: "Back to the square", to: "square" }],
        },
        teddybun: {
          t: "The bun disappears in three bites. Teddy licks each finger. “Every night when Hob rings the closing bell,” he says, “that grey goat jumps down off the top of the roof onto the cellar hatch. Every night. He hates that bell. Then he gets back up when everyone's gone home. I watch from my window.” He grins. “Want another thing? I'm the one what broke Hob's window last summer. With a turnip. You can't tell anyone.”",
          take: ["bun"],
          set: ["teddybell", "teddywin"],
          c: [{ t: "Back to the square", to: "square" }],
        },
        farm: {
          t: "Nell Dunn's farm is very quiet without its goats. The fence has a goat-shaped gap in it. Nell is sitting on an upturned bucket, glaring at the hoe-shaped hole in her day.",
          c: [
            { t: "Plant Hesk's clover seed", to: "plant", has: "seed" },
            { t: "Stitch the halter", to: "halter", has: "straps", has2: "buckle" },
            { t: "Ask Nell about Gideon", to: "nellgid", need: "gideonok", not: "nellgid" },
            { t: "Back to the square", to: "square" },
          ],
        },
        nellgid: {
          t: "“He came round,” says Nell, scowling. “With a new hoe. A good one, I'll give him that. And he called me a fool for buying off a cart. To my face.” She pauses. “Which I was. So I called him a great hairy anvil, and he laughed, and I gave him a cup of tea.” She looks as if she cannot quite work out how that happened.",
          set: ["nellgid"],
          c: [{ t: "Back", to: "farm" }],
        },
        plant: {
          t: "Nell's good hoe is in pieces, but you know your way round a garden. You double-dig a bed in the sheltered corner by the wall, work in a barrow of the goats' own manure (they owe you that much), and sow the seed thin and even, the way you would sow your own. Then you water it, and wait. Hesk's seed is no ordinary seed: by evening there is a knee-high bank of sweet clover nodding in the sun, and the whole farm smells of honey.",
          take: ["seed"],
          give: ["clover"],
          c: [{ t: "Gather an armful and head back", to: "farm" }],
        },
        halter: {
          t: "You sit on the doorstep with Nell's stiff old straps, a borrowed awl and a waxed thread, and you make a goat halter: headpiece, noseband, a throat-lash for a goat who will certainly try to back out of it, and Gideon's iron buckle to close it. Nell watches. “Neat,” she says, which from Nell is high praise.",
          take: ["straps", "buckle"],
          give: ["halter"],
          c: [{ t: "Back", to: "farm" }],
        },
        closing: {
          t: "At sundown you stand in the Boar's yard with an armful of sweet clover and a halter behind your back. The whole square has come out to watch. At a nod from you, Hob Tallow rings the closing bell, three hours early. CLANG. On the ridge of the roof, the Reverend flinches, glares, and leaps: down to the gutter, down to the cellar hatch, and there he stands, two yards from you, beard bristling. You hold out the clover. He looks at it. He looks at you. He looks at the clover again. Then he walks forward with enormous dignity and begins to eat, and while he eats, you slip the halter over his head. Behind him, one by one, his wives come down off the roof.",
          luck: 1,
          c: [{ t: "Lead them home", to: "count" }],
        },
        count: {
          t: "It is a fine procession: you, the Reverend on his halter, a trail of goats, Nell Dunn weeping openly, and half of Millbrook behind. At the farm the goats file through the gate, and Nell counts them. Then she counts them again. “Five,” she says. “There's FIVE. Where's Little Bea?” Little Bea is the smallest, a white nanny with a black ear. She was on the roof this morning. Now she is not anywhere.",
          c: [
            { t: "Search the chapel", to: "beanot1" },
            { t: "Search the docks", to: "beanot2" },
            { t: "Search Marrow's Bakery (Dilys said bread was vanishing)", to: "beayes", need: "bread" },
            { t: "Search Marrow's Bakery", to: "beayes", not: "bread" },
            { t: "Search the smithy", to: "beanot3" },
          ],
        },
        beanot1: {
          t: "The chapel is dark and empty, and the only thing in it that bleats is Father Odo, who does not appreciate being woken. You leave with a short lecture on the Sabbath, though it is a Tuesday.",
          stam: -1,
          c: [{ t: "Think again", to: "count" }],
        },
        beanot2: {
          t: "You search the docks from end to end. You find a lot of rope, two cats and Old Crane, who asks if you came about the trout again. You did not.",
          stam: -1,
          c: [{ t: "Think again", to: "count" }],
        },
        beanot3: {
          t: "Gideon helps you search the smithy, all of it, very thoroughly and very loudly. There is no goat. He offers to make you a new one out of iron.",
          stam: -1,
          c: [{ t: "Think again", to: "count" }],
        },
        beayes: {
          t: "Dilys Marrow opens the flour store with a lantern and a rolling pin. Everything is white. In the far corner, a half-empty flour sack heaves, sneezes, and turns out to be Little Bea: white as a ghost from her nose to her tail, round as a loaf, and fast asleep on three missing loaves' worth of breakfast. “My BREAD,” says Dilys. Then she looks at the goat, and the goat looks at her, and Dilys Marrow laughs until she has to sit down in the flour.",
          c: [{ t: "Carry Bea home", to: "home" }],
        },
        home: {
          t: "Six goats. Nell counts them four times to be sure. Gideon Pike has come along with the new fence post, and he and Nell put it in together, arguing about every inch, while the Reverend watches from inside the gate with the expression of a bishop whose congregation has been returned to him, slightly damaged.",
          c: [
            { t: "Collect your reward", to: "endgood", not: "snitch" },
            { t: "Collect your reward", to: "endsnitch", need: "snitch" },
          ],
        },
        endgood: {
          t: "Nell presses a crate into your arms: seed potatoes, onion sets, cabbages, flax, a basket of chicks, a calf on a rope, and, tucked in the straw, one of Little Bea's kids. “For when you've a goat pen fit for her,” Nell says. Hob Tallow sends over a purse “for the thatch you saved”, and adds that if anybody asks, his ale is excellent. On the well, Teddy Fenwick gives you a solemn thumbs up. You have friends in Millbrook now. Several of them are goats.",
          end: "goats_home",
        },
        endsnitch: {
          t: "Nell presses a crate into your arms: seed potatoes, onion sets, cabbages, flax, a basket of chicks, a calf on a rope, and, tucked in the straw, one of Little Bea's kids. “For when you've a goat pen fit for her,” Nell says. Hob Tallow sends over a purse “for the thatch you saved”. On the well, Teddy Fenwick watches you go by, arms folded. He is sitting on his hands, because his mother has told him he will be sitting on them for a week. You have friends in Millbrook now. One of them is not Teddy Fenwick.",
          end: "goats_home",
        },
      },
    },
    ends = { goats_home: { name: "Ending: all six home", first: { coins: 2e3 }, again: { coins: 500 } } };
  gbRegister("goats", W, {
    title: W.title,
    endN: 1,
    ends: ends,
    intro:
      "Dawn in Millbrook, and Nell Dunn is hammering on your door in her nightgown. Six goats are on the roof of the Drunken Boar. No monsters, no fights: just favours, gossip and one bad hoe.",
    sub: "A day in Millbrook · no combat · one ending",
  });
  try {
    GB_REQ.goats = { sk: { farming: 15, crafting: 10, fishing: 16 } };
  } catch (e) {}
  try {
    const r = GB_SHELF.find((x) => "goats" === x[0]);
    r && (r[2] = 1);
  } catch (e) {}
  const GOAT_CRATE = [
    ["potato_seed", 20],
    ["onion_seed", 15],
    ["cabbage_seed", 15],
    ["tomato_seed", 10],
    ["flax_crop_seed", 10],
    ["potato", 25],
    ["onion", 15],
    ["cabbage", 10],
    ["chicken_coop_seed", 5],
    ["cow_pen_seed", 1],
    ["kid_seed", 1],
    ["gt_hoe_1", 1],
  ];
  gbEnd = ((o) =>
    function (e) {
      let first = !1;
      try {
        first = "goats_home" === e && !gbS().codex.ends[e];
      } catch (x) {}
      const r = o.apply(this, arguments);
      if (first) {
        const got = [];
        for (const [id, n] of GOAT_CRATE) ITEMS[id] && (add(id, n), got.push(`${n} ${ITEMS[id].name}`));
        try {
          const g = gbS();
          g.last && (g.last.drops = (g.last.drops || []).concat(got));
        } catch (x) {}
      }
      return r;
    })(gbEnd);
}
//# sourceURL=goats.js
