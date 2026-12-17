{
  gbChoiceState = ((o) =>
    function (r, c) {
      if (Array.isArray(c.need) && c.need.some((f) => !r.flags[f])) return "hide";
      if (Array.isArray(c.not) && c.not.some((f) => r.flags[f])) return "hide";
      if (c.nohas && r.items[c.nohas]) return "hide";
      if (c.count && c.count[0].filter((f) => r.flags[f]).length < c.count[1]) return "hide";
      if (Array.isArray(c.need) || Array.isArray(c.not)) {
        const d = { ...c };
        return (delete d.need, delete d.not, o.call(this, r, d));
      }
      return o.apply(this, arguments);
    })(gbChoiceState);
  const twCond = (r, k) => ("!" === k[0] ? !r.flags[k.slice(1)] : k.startsWith("i:") ? !!r.items[k.slice(2)] : !!r.flags[k]),
    TW_SHIFT = [
      "Behind you, deep in the stone, something goes clunk. The floor shivers under your boots, the lamps sway on their chains, and the whole room trembles like a cart crossing a bridge. Then it stops. You cannot explain it, but you are certain the whole tower has just moved.",
      "It happens again: the clunk, the long shudder through the stone, dust sifting down from the ceiling. When it stops the air smells different. You have the strangest feeling that the tower is watching where you put your feet.",
      "The tower shakes and grinds again. Somewhere doors slam, one after another, like a house being shut up for winter. The ways you knew are not the ways they were.",
      "Clunk. Shudder. Silence. You are almost used to it now, and that frightens you more than the shaking.",
      "The tower shifts again, slowly and deliberately, like a sleeper turning over in bed. It knows exactly where you are.",
    ],
    twT = (r) => (r.tw ||= { map: {}, n: 0, sh: 0, pend: null, show: null }),
    twShift = (r, fl, now) => {
      const t = twT(r),
        F = GB_BOOK.floors?.[fl];
      if (!F || r.flags.jammed) return;
      const pool = F.pool.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      F.doors.forEach(([d], i) => (t.map[d] = pool[i]));
      const line = TW_SHIFT[Math.min(t.sh, TW_SHIFT.length - 1)];
      (t.sh++, (t.n = 0), now ? (t.show = line) : (t.pend = line));
    },
    twDest = (r, d) => {
      const t = twT(r);
      if (!t.map[d])
        for (const F of Object.values(GB_BOOK.floors || {}))
          F.doors.forEach(([dd], i) => {
            t.map[dd] || (t.map[dd] = F.pool[i]);
          });
      return t.map[d];
    };
  gbEnter = ((o) =>
    function (k, first) {
      const r = gbRun(),
        S2 = GB_BOOK.s?.["string" == typeof k ? k : ""];
      if (r && GB_BOOK.floors && S2 && !first && k !== r.sec) {
        const t = twT(r);
        if (((t.show = t.pend), (t.pend = null), S2.c?.some((c) => c.door) && (t.last = null), S2.shift && !r.done[k]))
          twShift(r, S2.shift, !0);
        else if (S2.room && t.last !== k && !r.flags.jammed) {
          t.last = k;
          const die = t.n < 4 ? 6 : t.n < 6 ? 4 : 2;
          (t.n++, 1 + Math.floor(rnd() * die) === die && twShift(r, S2.room, !1));
        }
      }
      return o.apply(this, arguments);
    })(gbEnter);
  let TW_LOCK = { k: null, v: [] };
  ((gbPageHTML = ((o) =>
    function () {
      const r = gbRun(),
        S2 = r && GB_BOOK.s?.[r.sec];
      if (!S2) return o.apply(this, arguments);
      const t0 = S2.t;
      let h,
        pre = "";
      if (GB_BOOK.floors) {
        const t = twT(r);
        t.show && (pre = `<p class="gb-shift">${t.show}</p>`);
        for (const c of S2.c || [])
          if (c.door) {
            const d = twDest(r, c.door),
              D = GB_BOOK.s[d];
            if (!D) continue;
            ((c.to = d), (c.t = `${c.dn}: ${r.done[d] ? `back to the ${D.nm}` : D.hint}`));
          }
      }
      S2.x &&
        (S2.t =
          t0 +
          S2.x
            .filter(([k]) => twCond(r, k))
            .map(([, s]) => " " + s)
            .join(""));
      try {
        h = o.apply(this, arguments);
      } finally {
        S2.t = t0;
      }
      let add = "";
      if ((S2.svg && TW_SVG[S2.svg] && (add += `<figure class="gb-ill gb-svg">${TW_SVG[S2.svg]()}</figure>`), S2.lock && !r.fight)) {
        const L = S2.lock;
        (TW_LOCK.k !== r.sec && (TW_LOCK = { k: r.sec, v: Array(L.len).fill(0) }),
          (add += `<div class="tw-lock"><small>${L.what || "The lock"}</small><div class="tw-dials">${TW_LOCK.v.map((n, i) => `<span class="tw-dial"><button class="btn small" data-act="tw-dial" data-i="${i}" data-d="1">▲</button><b>${n}</b><button class="btn small" data-act="tw-dial" data-i="${i}" data-d="-1">▼</button></span>`).join("")}</div><button class="btn big" data-act="tw-try">${L.btn || "Try it"}</button></div>`));
      }
      return ((pre || add) && (h = h.replace(/(<div class="gb-page">)/, `$1${pre}`).replace(/(<p>[\s\S]*?<\/p>)/, `$1${add}`)), h);
    })(gbPageHTML)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="tw-dial"],[data-act="tw-try"]');
        if (!b) return;
        (e.stopImmediatePropagation(), e.preventDefault());
        const r = gbRun(),
          S2 = r && GB_BOOK.s[r.sec];
        if (!S2?.lock) return;
        if ("tw-dial" === b.dataset.act) {
          const i = +b.dataset.i;
          return ((TW_LOCK.v[i] = (TW_LOCK.v[i] + +b.dataset.d + 10) % 10), (UI.force = !0), render());
        }
        const ok = TW_LOCK.v.join("") === S2.lock.ans;
        ((TW_LOCK = { k: null, v: [] }), (GB_UI.msg = []), (GB_UI.dice = null), gbEnter(ok ? S2.lock.ok : S2.lock.bad));
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        ".gb-shift{font-style:italic;opacity:.85;border-left:3px solid #8a6a3a;padding-left:10px}\n.tw-lock{display:flex;flex-direction:column;align-items:center;gap:8px;margin:10px 0;padding:10px;border:1px solid #8a6a3a;border-radius:10px;background:rgba(138,106,58,.12)}\n.tw-dials{display:flex;gap:10px}.tw-dial{display:flex;flex-direction:column;align-items:center;gap:4px}.tw-dial b{font-size:1.6em;min-width:1.4em;text-align:center;background:#2a2116;color:#f3d98b;border-radius:6px;padding:2px 6px}\n.gb-svg svg{width:100%;height:auto;display:block}"),
        document.head.appendChild(s));
    })());
  const TW_SVG = {
      ropes: () => {
        const rope = (d) =>
            `<path d="${d}" fill="none" stroke="#3b2a17" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9a46a" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e7cf9a" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/>`,
          tag = (x, y, n) =>
            `<g><circle cx="${x}" cy="${y}" r="15" fill="#b8892f" stroke="#3b2a17" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#2a1d0c" font-family="Georgia,serif">${n}</text></g>`;
        return `<svg viewBox="0 0 480 290" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="480" height="290" rx="12" fill="#efe2c4"/>\n      <circle cx="240" cy="22" r="13" fill="none" stroke="#9a7a2a" stroke-width="5"/><text x="240" y="282" text-anchor="middle" font-size="12" fill="#6b5432" font-family="Georgia,serif" font-style="italic">The bell-ropes, knotted where they come through the ring</text>\n      ${rope("M40 230 C120 230 100 110 170 110 S 250 170 280 120 S 340 120 380 150 S 420 145 440 145")}${rope("M40 50 C120 50 130 190 200 160 S 250 40 300 90 S 330 230 380 240 L440 240")}${rope("M40 140 C110 140 120 30 190 60 S 260 230 310 170 S 360 40 440 50")}\n      ${tag(28, 50, 12)}${tag(28, 140, 27)}${tag(28, 230, 9)}${tag(452, 50, 15)}${tag(452, 145, 31)}${tag(452, 240, 6)}\n      <g transform="translate(452 76)"><path d="M-12 18 Q-12 0 0 0 Q12 0 12 18 L15 22 L-15 22 Z" fill="#d9b44a" stroke="#3b2a17" stroke-width="2.5"/><circle cx="0" cy="25" r="4" fill="#3b2a17"/><line x1="0" y1="-11" x2="0" y2="0" stroke="#3b2a17" stroke-width="3"/></g></svg>`;
      },
    },
    B = GB_LIB.tower?.book;
  if (!B) throw new Error("tower book missing");
  const O = { ...B.s };
  for (const k of Object.keys(B.s)) /^f[1-4]/.test(k) && delete B.s[k];
  (delete B.slots,
    Object.assign(B.items, {
      brasskey: [
        "Marr’s Brass Key",
        "🔑",
        "A heavy brass key with a lion’s head for a bow. The lion’s mouth is open, as though it is about to say something.",
      ],
      charm: [
        "Bear-Tooth Charm",
        "🦷",
        "A bear’s tooth on a thong, the letters T.A. scratched into the root. Trappers wear these for luck. This one ran out.",
      ],
      rope: ["Coil of Rope", "🪢", "Thirty feet of good hemp from the tower kitchen. Every adventure needs rope."],
      ring: ["Gilly’s Ring", "💍", "A plain silver ring, engraved inside: G.F., FROM MAM. Found in the belly of an eel."],
      letter: ["Gilly Fenn’s Letter", "✉️", "A letter to her mother in Millbrook, never sent."],
      card: [
        "Librarian’s Card",
        "🗂️",
        "“STAFF STAIR. Follow the bell-rope from end to end and add the two numbers. Do NOT guess: the gate dislikes guessers.”",
      ],
      shield: [
        "Oswin’s Shield",
        "🛡️",
        "A round shield painted with a tall man’s crest: a heron. It has taken a great many blows and given back more.",
      ],
    }),
    (B.floors = {
      f1: {
        doors: [
          ["f1d1", "The carved oak door"],
          ["f1d2", "The iron-bound door"],
          ["f1d3", "The small green door"],
          ["f1d4", "The curtained arch"],
        ],
        pool: ["k1kit", "k1arm", "k1ken", "k1str", "k1mir"],
      },
      f2: {
        doors: [
          ["f2d1", "The aisle marked FICTION"],
          ["f2d2", "The aisle marked NON-FICTION"],
          ["f2d3", "The aisle with your own name above it"],
          ["f2d4", "The spiral stair to the gallery"],
        ],
        pool: ["f2map", "f2scr", "f2ink", "f2dark", "f2win", "f2loop"],
      },
      f3: {
        doors: [
          ["f3d1", "The west passage"],
          ["f3d2", "The east passage"],
          ["f3d3", "The low archway"],
          ["f3d4", "The steps going down"],
        ],
        pool: ["f3skel", "f3bandit", "f3marr", "f3gaol", "f3bones", "f3den", "f3pit"],
      },
      f4: {
        doors: [
          ["f4d1", "The left gantry"],
          ["f4d2", "The middle gantry"],
          ["f4d3", "The right gantry"],
          ["f4d4", "The ladder down into the works"],
        ],
        pool: ["f4gears", "f4warden", "f4bell", "f4draft", "f4larder", "f4spring"],
      },
    }));
  const doors = (fl) => B.floors[fl].doors.map(([d, dn]) => ({ door: d, dn: dn, t: dn, to: B.floors[fl].pool[0] })),
    CLUES = ["cl_snare", "cl_ta", "cl_hob", "cl_almanac", "cl_diary", "cl_gilly", "cl_eye", "cl_coat"],
    back = (to, t) => ({ t: t || "Go back", to: to }),
    TS = {
      k1hall: {
        t: "THE GREAT HALL. You step into a hall big enough to hold a market. The floor is a chessboard of black and white marble, cracked and heaved up in places as if something underneath has been trying to get out. Lamps burn on iron chains that hang down out of the dark, filled by nobody. A grand staircase sweeps up the middle of the room in a double curve, red carpet held down by brass rods, and stops dead against the ceiling. Portraits line the walls. A tall clock stands by the door with its pendulum hanging still. Four ways lead out of the hall, and from each of them comes a different sound or smell.",
        x: [["brasskey", "The brass key is heavy in your pocket. Somewhere in this hall is a lock that wants it."]],
        c: [
          ...doors("f1"),
          { t: "Study the portraits", to: "k1port", not: "k1port" },
          { t: "Look at the stopped clock", to: "k1clock", not: "clock" },
          { t: "Climb the grand staircase", to: "k1grand", not: "k1grand" },
          { t: "The little door under the stairs", to: "k1under" },
        ],
      },
      k1port: {
        t: "The portraits are all of the same woman, painted over forty years. A girl with ink on her fingers and a compass on a ribbon. A young woman on a ship’s deck. A grey-haired keeper with a quill through her hair knot, standing in this very hall, a lean brown hound at her feet. The brass plates all say the same thing: YSOLDE MARR, KEEPER. The last frame is empty. Someone has cut the canvas out with a blade, carefully, all the way round. On the floor beneath it are tufts of coarse brown hair.",
        set: ["k1port"],
        c: [back("k1hall", "Back to the hall")],
      },
      k1clock: {
        t: "A longcase clock taller than you, its face painted with a sun and a moon chasing each other round the dial. The pendulum hangs still. The hands stand at twenty to twelve. That is the exact minute Hob Tallow called last orders and you walked out of the Drunken Boar. You know because you looked at his clock on the way out. Under the face, in small gold letters: HOME IS THE HOUR YOU LEFT.",
        set: ["clock"],
        c: [back("k1hall", "Back to the hall")],
      },
      k1grand: {
        t: "You climb the grand staircase. It curves left, and curves again, and the ceiling never comes any closer. The carpet rods glint. The portraits watch. After a hundred steps you stop and look down over the banister, and the black and white floor is exactly as far below you as it was at the start.",
        c: [
          { t: "Chalk every tenth step and see what happens", to: "k1grandok", has: "chalk" },
          { t: "Keep climbing. It has to end somewhere", to: "k1grandbad" },
          { t: "Give up and walk back down", to: "k1hall" },
        ],
      },
      k1grandok: {
        t: "You mark a cross on the tenth step, and the twentieth. On the thirtieth step there is already a cross. Your cross. The staircase is a ring, not a stair. It goes nowhere, and it was built to go nowhere, to waste the time of people who climb things. Tucked under the carpet on the step you marked, you find a coin somebody else left as a marker, long ago. You walk back down feeling slightly cleverer than the tower.",
        set: ["k1grand"],
        gold: 3,
        luck: 1,
        c: [back("k1hall", "Back to the hall")],
      },
      k1grandbad: {
        t: "You climb until your thighs burn and your breath saws. You climb until you lose count. When you finally sit down on a step, you are sitting on the bottom step, with your back to the hall, and your legs are shaking.",
        set: ["k1grand"],
        stam: -1,
        shift: "f1",
        c: [back("k1hall", "Get up")],
      },
      k1under: {
        t: "Tucked into the curve of the grand staircase is a little door, no higher than your chest, painted the same red as the carpet so that you nearly missed it. Its lock is a brass lion’s head with an open mouth. Through the keyhole comes a cold draught smelling of old paper, and very faintly, from far above, the whisper of a great many voices.",
        c: [
          { t: "Fit the brass key into the lion’s mouth", to: "k1up", has: "brasskey" },
          { t: "Pick the lock", to: "k1up", pick: "k1under" },
          { t: "Leave it for now", to: "k1hall" },
        ],
      },
      k1up: {
        t: "The lion bites down on the key with a clack and the little door swings in. Behind it is a spiral stair so tight you have to climb it bent double, worn hollow in the middle by somebody’s feet. You chalk an arrow at the bottom, for Edric. The whispering grows louder with every turn. It is not voices, you realise. It is pages.",
        c: [{ t: "Climb", to: "f2hall" }],
      },
      k1kit: {
        nm: "kitchen",
        hint: "warm bread and woodsmoke",
        room: "f1",
        t: "A great vaulted kitchen with a fire roaring in a hearth you could stand up in. A cauldron hangs over the flames, simmering, though there is nobody to stir it. Loaves cool on a scrubbed oak table, crusts split and steaming. Copper pans hang on the walls, each one polished enough to show you a tired, frightened face. A pantry door stands half open. In the far wall is a back door, and light is coming from under it: warm, yellow, ordinary light, and the sound of somebody laughing.",
        c: [
          { t: "Tear into a loaf", to: "k1bread", not: "k1bread" },
          { t: "Lift the lid of the cauldron", to: "k1pot", not: "k1pot" },
          { t: "Search the pantry", to: "k1pantry", not: "k1pantry" },
          { t: "Open the back door", to: "k1boar" },
          back("k1hall", "Back to the Great Hall"),
        ],
      },
      k1bread: {
        t: "The bread is real and warm, the butter is salted, and you eat half a loaf standing up before you even think about whether it is a trap. If it is, it is a very good one.",
        set: ["k1bread"],
        stam: 3,
        c: [back("k1kit")],
      },
      k1pot: {
        t: "You lift the lid. A grey stew of barley and roots, smelling of thyme. Then something in the middle of the stew opens an eye. A long dark shape uncoils under the surface and comes for your hand.",
        set: ["k1pot"],
        c: [
          { t: "Grab it before it gets you", luck: ["k1potok", "k1potbad"] },
          { t: "Slam the lid down", to: "k1kit" },
        ],
      },
      k1potok: {
        t: "You catch it behind the head: an eel as long as your arm, fat on whatever the tower feeds it. It thrashes, and something small and bright spits out of its gullet and rings on the flagstones. A plain silver ring. Inside, worn but readable: G.F., FROM MAM. You let the eel go back into its stew. It looks at you with something like gratitude.",
        give: ["ring"],
        c: [back("k1kit")],
      },
      k1potbad: {
        t: "It is an eel, and it is faster than you. Needle teeth sink into the web of your thumb and it hangs on, thrashing, until you bang it against the side of the cauldron and it drops back into the stew. Your hand throbs. The stew goes on simmering as if nothing has happened.",
        stam: -2,
        c: [back("k1kit")],
      },
      k1pantry: {
        t: "Shelves of jars: pickled onions, damson jam, honey gone to sugar. A ham. A sack of oats with mouse holes in it. On a hook by the door hangs a coil of good hemp rope, thirty feet of it, and on the top shelf, behind the jam, a little tin of coins somebody was saving for something.",
        set: ["k1pantry"],
        give: ["rope"],
        gold: 3,
        c: [back("k1kit")],
      },
      k1boar: {
        t: "You open the back door and the smell hits you first: woodsmoke, spilled ale, wet dog. It is the back room of the Drunken Boar. Hob Tallow is right there, three feet away, wiping a mug and telling a wide-eyed traveller about the hero who went out to Punish. You step forward and your foot stops on the threshold, as though the doorway were made of glass. Hob cannot see you. On the bar by the door sits a full mug of ale, foam still settling.",
        c: [
          { t: "Reach through for the ale", to: "k1ale", not: "k1ale" },
          { t: "Shout Hob’s name", to: "k1hob", not: "cl_hob" },
          back("k1kit", "Close the door"),
        ],
      },
      k1ale: {
        t: "Your hand goes through the nothing as easily as through a curtain, just for the mug. It is real. It is cold. It is the best thing you have ever tasted. When you put it down empty, Hob glances at it and frowns.",
        set: ["k1ale"],
        stam: 3,
        luck: 1,
        c: [back("k1boar")],
      },
      k1hob: {
        t: "“HOB!” Hob Tallow stops wiping. He turns his head slowly, the way a man does when he thinks he heard his name in the wind. He looks right at the door, right at you, and does not see you. “Tam?” he says, uncertainly. “Tam Ashby, is that you, you old devil? You owe me for six ales and a pie.” The traveller asks who Tam Ashby is. “Trapper,” Hob says, turning back. “Went off up the Hollin Pass last spring after a sow bear, and never come back. Funny. I could have sworn I heard him.”",
        set: ["cl_hob"],
        c: [back("k1boar")],
      },
      k1arm: {
        nm: "armoury",
        hint: "a clank of metal, then silence",
        room: "f1",
        t: "An armoury, long and low, lit by arrow slits that show nothing but fog. Racks of spears rusted to lace. Helmets with moss growing in them. In the middle of the floor stands a suit of plate armour on a wooden frame, its visor down, a bright short sword held in its gauntlets as though offering it to you. It is the only thing in here that is not rusting. On a peg by the door hangs a little charm on a leather thong, and propped in the corner is a bar of black iron as long as your arm.",
        c: [
          { t: "Take the bright sword from the gauntlets", to: "k1sword", not: "k1sword" },
          { t: "Pick up the iron bar", to: "k1bar", nohas: "ironbar" },
          { t: "Look at the charm on the peg", to: "k1charm", nohas: "charm" },
          back("k1hall", "Back to the Great Hall"),
        ],
      },
      k1sword: {
        t: "Your fingers close on the hilt, and the gauntlets close on your wrists. The visor creaks up. There is nobody inside, only darkness and a smell of old oil, and the EMPTY PLATE steps down off its frame with a groan of hinges to take back what is its own.",
        set: ["k1sword"],
        fight: { n: "Empty Plate", sk: 7, st: 6, win: "k1swordwin", flee: "k1hall" },
      },
      k1swordwin: {
        t: "The armour comes apart piece by piece, a pauldron here, a greave there, clattering across the floor until only the breastplate is left, rocking gently on its back like a tortoise. The sword is yours. It is beautifully balanced and the edge is bright enough to shave with.",
        skill: 1,
        c: [back("k1arm")],
      },
      k1bar: {
        t: "Black iron, as thick as your wrist, too heavy for a weapon and too neat for scrap. One end is flattened like a chisel and the other is notched with teeth. It looks like a part that fell out of a very large machine. You take it. It will do for a lever, or a club, or both.",
        give: ["ironbar"],
        c: [back("k1arm")],
      },
      k1charm: {
        t: "A bear’s tooth on a greasy thong, the kind trappers wear in the hills for luck. Scratched into the root, in a clumsy hand, are two letters: T.A. Someone hung it up here carefully, as if they meant to come back for it.",
        give: ["charm"],
        set: ["cl_ta"],
        c: [back("k1arm")],
      },
      k1ken: {
        nm: "kennel",
        hint: "something whining, and claws on stone",
        room: "f1",
        t: "A kennel, warm and close, straw on the floor and dry bowls by the wall. In the corner a lean brown hound gets slowly to its feet: a hunting dog left too long alone, all ribs and patience, its muzzle grey. Something is wrong with its hind leg. It holds it off the ground, and when it moves you see the glint of wire biting into the fur. It does not bark. It has forgotten how. It just watches you, trembling, deciding.",
        x: [["brisket", "Brisket thumps his tail against the straw when he sees you."]],
        c: [
          { t: "Hold out some food", to: "k1fed", tool: "food", use: 1, not: "brisket" },
          { t: "Kneel and work the wire off his leg", to: "k1wireok", need: "brisket", not: "cl_snare" },
          { t: "Grab his leg and get the wire off quickly", luck: ["k1wireok", "k1wirebad"], not: ["brisket", "cl_snare"] },
          { t: "Fight it", to: "k1dogfight", not: "brisket" },
          back("k1hall", "Back to the Great Hall"),
        ],
      },
      k1fed: {
        t: "The hound takes the food from your hand so gently you barely feel its teeth, and then it sits down on your foot, and that is that. On its collar is a brass tag: BRISKET. PROPERTY OF Y. MARR. IF FOUND, FEED HIM. You did.",
        set: ["brisket"],
        luck: 2,
        c: [back("k1ken")],
      },
      k1wireok: {
        t: "Brisket lets you hold his leg, whining softly. The wire is a snare, brass, twisted in three tight turns and a hitch: the Hollin way, the way the hill trappers set them for hares. Someone set this snare inside the tower, on purpose, where a dog would walk. You ease it off and Brisket licks your ear.",
        set: ["cl_snare", "brisket"],
        luck: 1,
        c: [back("k1ken")],
      },
      k1wirebad: {
        t: "The hound twists and bites, hard, before you can get a grip, then limps into the corner and shows you every one of its teeth. Your forearm is bleeding. The snare is still on his leg.",
        stam: -2,
        c: [back("k1ken")],
      },
      k1dogfight: {
        t: "You draw. The hound comes for you without a sound, on three legs.",
        fight: { n: "Gaunt Hound", sk: 6, st: 7, win: "k1dogwin", flee: "k1hall" },
      },
      k1dogwin: {
        t: "The hound lies down in its straw as though it had only been waiting for permission. On its collar is a brass tag: BRISKET. PROPERTY OF Y. MARR. IF FOUND, FEED HIM. Wound round its hind leg is a brass snare, twisted the Hollin way. Somebody loved this dog once. Somebody else trapped it.",
        set: ["cl_snare", "brisdead"],
        c: [back("k1ken")],
      },
      k1str: {
        nm: "strongroom",
        hint: "cold air and the smell of iron",
        room: "f1",
        t: "A strongroom with walls three feet thick and a single iron chest in the middle of the floor, its lock as big as your fist. The chest has been dragged here from somewhere else: there are long scrapes in the dust, and something has gnawed one corner of the lid, leaving tooth marks in the iron. Whatever is inside, the thing upstairs wanted it, and could not get it out.",
        c: [
          { t: "Lever the lid with the iron bar", to: "k1chest", has: "ironbar", not: "k1chest" },
          { t: "Pick the lock", to: "k1chest", pick: "k1str", not: "k1chest" },
          { t: "Smash at the lock", skill: ["k1chest", "k1chestbad"], not: "k1chest" },
          back("k1hall", "Back to the Great Hall"),
        ],
      },
      k1chestbad: {
        t: "You hammer at the lock until your hands are numb. The lock does not care. Then the whole room lurches, the chest slides a foot across the floor on its own, and the door behind you swings shut with a boom.",
        stam: -2,
        shift: "f1",
        c: [back("k1hall", "Get out of here")],
      },
      k1chest: {
        t: "The lid comes up with a groan. Inside: a velvet bag of old crowns, a bottle of something amber and medicinal, a heavy brass key with a lion’s head for a bow, and a leather-bound book whose first page has been torn out and tucked inside the cover. The torn page is in a neat, hurried hand.",
        set: ["k1chest"],
        give: ["brasskey", "lore"],
        gold: 10,
        stam: 2,
        c: [{ t: "Read the page", to: "k1lore" }, back("k1hall", "Back to the hall")],
      },
      k1lore: { t: O.f1lore?.t || "", set: ["lore"], c: [back("k1hall", "Back to the hall")] },
      k1mir: {
        nm: "mirror gallery",
        hint: "your own footsteps, coming back to you",
        room: "f1",
        t: "A long gallery lined with mirrors, dozens of them in black frames, so that you walk down it at the head of an army of yourselves. At the end hangs the tallest mirror of all. Your reflection in it is a moment late: when you raise your hand it raises its hand, and when you lower yours it keeps its own up a heartbeat longer, and smiles. Behind it, in the glass, there is something that is not behind you in the room: a hook on the wall, and on the hook a little silver whistle.",
        c: [
          { t: "Reach into the mirror with your right hand", to: "k1mirbad", not: "k1mir" },
          { t: "Reach in with your left hand", to: "k1mirbad", not: "k1mir" },
          { t: "Turn your back on the mirror and reach behind you", to: "k1mirok", not: "k1mir" },
          back("k1hall", "Back to the Great Hall"),
        ],
      },
      k1mirok: {
        t: "Everything in a mirror is backwards, so you do it backwards. You turn round, look at the real, empty wall, and reach behind you without looking. Your fingers sink into cold glass, close on metal, and come back holding the whistle. For an instant, over your own shoulder, you see a different room in the glass: a cell, and a sharp-faced woman with ink on her fingers looking straight at you. “You’re not it,” she says. “Thank the stars. Third floor. Bring something heavy.” Then the glass is only glass.",
        set: ["k1mir", "sawmarr"],
        luck: 2,
        c: [back("k1hall", "Back to the hall")],
      },
      k1mirbad: {
        t: "The glass bites. Your reflection grabs your wrist and pulls, and for an awful second you are half in and half out, and the room on the other side is full of teeth. You tear free and fall on your back. There is a ring of thin cuts round your wrist, and behind you the whole gallery is grinding sideways.",
        set: ["k1mir"],
        stam: -3,
        shift: "f1",
        c: [back("k1hall", "Stagger back to the hall")],
      },
      f2hall: {
        t: "THE LIBRARY. Shelves rise into the dark further than your lamp can reach, every one crammed with books, and tall ladders on brass rails slide about by themselves with a soft squeal. The books are whispering. That was the whispering in the alley, you realise: ten thousand books reading themselves aloud, very quietly, all at once. In the middle of the floor is a reading table with a green lamp and a shelf of books set out to be read. At the far end an iron gate closes off a narrow staff stair, and above the gate three bell-ropes come down out of the dark. Four ways lead off into the stacks.",
        c: [...doors("f2"), { t: "Browse the reading shelf", to: "f2shelf" }, { t: "The iron gate to the staff stair", to: "f2gate" }],
      },
      f2shelf: {
        t: "The reading shelf holds a handful of books set out for visitors, each with a ribbon marking somebody’s place. The green lamp hums. When you touch a spine, that book stops whispering, as if it is waiting to see if you are going to listen properly.",
        c: [
          { t: "A Short History of Millbrook", to: "f2b1" },
          { t: "Roads That Are Not There, by Y. Marr", to: "f2b2" },
          { t: "Notes on the Vital Tinctures, by S. Grey", to: "f2b3" },
          { t: "The Trapper’s Almanac", to: "f2b4" },
          { t: "Hymns for the Drowned Bell", to: "f2b5" },
          back("f2hall", "Back to the stacks"),
        ],
      },
      f2b1: {
        t: "A SHORT HISTORY OF MILLBROOK, by Abel Pryce, Clerk to the Council. “Millbrook was a mill before it was a brook, whatever the name says: the first Pryce dug the race himself and the brook followed, being a reasonable brook. The town has had a Council since the Flood Year, a market since the Bad Winter, and a tavern since about a fortnight after the first Pryce arrived. Visitors are asked not to go out on the marsh at night, not to drink with the ferryman, and not to ask about Punish, which is not on any map, and was never there, and if it was, it has been dealt with.” Somebody has written in the margin, in a sharp hand: Not dealt with. Moved.",
        c: [back("f2shelf", "Close the book")],
      },
      f2b2: {
        t: "ROADS THAT ARE NOT THERE, by Ysolde Marr. “Between any two places there is the road everyone knows and the road nobody does. My tower walks the second kind. Its heart is a clock: every turn of the great wheel, a room changes places with another, and the tower takes a step. A keeper steers it. Without one it can only shuffle, like a sleepwalker in a corridor.” Further on, underlined twice: “The staff stair is gated. The bell-rope is the keeper’s rope: follow it end to end and you have the number. Anyone who guesses deserves the bell.”",
        set: ["mbook"],
        c: [back("f2shelf", "Close the book")],
      },
      f2b3: {
        t: "NOTES ON THE VITAL TINCTURES, by Septimus Grey, Fellow of the Thornwick Philosophical Society. A slim journal full of careful drawings of glass and copper apparatus. “Day 41. The third tincture, distilled under a full moon, lent the rat the vigour of ten. It did not tire. It did not sleep. Day 43. It has not slept. It paces the cage at night and is quiet in the day. Day 44. It ate its cage-mate. I note this for completeness and without alarm. Energy is neither made nor lost, only moved. If one could move enough of it, one need never grow old.” The last entry is a single line, the ink pressed so hard it has torn the page: “It works on the larger subject.”",
        set: ["greybook"],
        c: [back("f2shelf", "Close the book")],
      },
      f2b4: {
        t: "THE TRAPPER’S ALMANAC, Hollin edition, much thumbed. Snares for hare, for fox, for marten: three turns and a hitch. Where the bears den above the Hollin Pass, and how to tell a sow’s track from a boar’s. On the flyleaf, in pencil: “Property of Tam Ashby. Lost my left eye to a sow bear at the Hollin in my twentieth year and swore I would have her pelt. If found, return to the Drunken Boar, Millbrook. Hob will stand you a drink, I owe him plenty.”",
        set: ["cl_almanac"],
        c: [back("f2shelf", "Close the book")],
      },
      f2b5: {
        t: "HYMNS FOR THE DROWNED BELL. A little hymnal with a waterlogged cover, its pages rippled. The hymns are all about a church that went under the mere and a bell that still rings down there on still nights, calling its people home. One verse has been marked with a white feather pressed flat between the pages: “Ring for the lost and the lost will come, / ring for the way and the way will run, / ring for the home that the water keeps, / and the bell will answer from the deeps.”",
        c: [back("f2shelf", "Close the book")],
      },
      f2gate: {
        t: "A gate of black iron closes off the staff stair, fastened with a heavy padlock: two brass dials, each from nought to nine. Above the gate three bell-ropes come down out of the dark through a brass ring, and someone has knotted and twisted them together into a hopeless tangle before letting the ends dangle. Each end has a brass tag stamped with a number. On one end, a small brass bell.",
        svg: "ropes",
        x: [
          ["i:card", "The librarian’s card says: follow the bell-rope from end to end and add the two numbers."],
          ["mbook", "Marr’s book called the bell-rope the keeper’s rope."],
        ],
        lock: { len: 2, ans: "42", ok: "f2gateok", bad: "f2gatebad", what: "The padlock", btn: "Try the padlock" },
        c: [back("f2hall", "Back to the stacks")],
      },
      f2gatebad: {
        t: "The padlock clicks, and does not open. Above you all three bell-ropes jerk at once and somewhere high in the dark a bell clangs, furious, and goes on clanging. The shelves lean. The ladders shriek along their rails. A book drops from very high up and catches you on the shoulder like a thrown brick.",
        stam: -1,
        shift: "f2",
        c: [{ t: "Try the padlock again", to: "f2gate" }, back("f2hall", "Back to the stacks")],
      },
      f2gateok: {
        t: "The padlock falls open into your hand. The gate swings back without a sound. Beyond it the staff stair climbs steeply into cold air, its steps worn into dips by the feet of someone who has climbed it every day for years. The whispering of the books fades behind you. In its place, from above, comes a new sound: a slow tick… tick… tick, like the biggest clock in the world, and under it, much fainter, the clink of a chain.",
        c: [{ t: "Climb", to: "f3hall" }],
      },
      f2map: {
        nm: "map room",
        hint: "a crackling fire and the smell of ink",
        room: "f2",
        t: "A map room, with a fire burning in the grate and a chair still warm. Maps cover every wall, layered over each other like leaves. On the great table in the middle lies a map of the whole country, inked by hand, with a red line wandering across it like the track of a drunk spider: from the Hollin Pass to Thornwick, to the Ash Road, to the marsh outside Millbrook, and stopping. Little notes in a sharp hand mark every place the line pauses.",
        c: [
          { t: "Read the notes along the red line", to: "f2mapread", not: "map" },
          { t: "Warm yourself at the fire", to: "f2fire", not: "f2fire" },
          back("f2hall", "Back to the stacks"),
        ],
      },
      f2mapread: {
        t: "“Hollin Pass, the thaw. Took on a passenger in the night: a trapper, very cold, very sorry for himself, and something else that came in with him.” “Thornwick: would not stop.” “The Ash Road: lost a sellsword, a good one.” And at the very end of the line, beside Millbrook, in a different and shakier hand: “It wants to stop here. Why here?”",
        set: ["map"],
        luck: 1,
        c: [back("f2map")],
      },
      f2fire: {
        t: "You sit in the warm chair and hold your hands out to the fire. For a few minutes nothing in the world is trying to kill you. You could almost sleep. You do not, quite.",
        set: ["f2fire"],
        stam: 2,
        c: [back("f2map")],
      },
      f2scr: {
        nm: "scriptorium",
        hint: "the scratch of a quill",
        room: "f2",
        t: "A tiny scriptorium, one desk under one high window, and at the desk a SCRIBE, or the ghost of one, grey and thin as smoke, bent over a ledger and scratching away with a quill. He does not look up. You read over his shoulder and your skin crawls. He is writing you. Every word you have said since the Drunken Boar, every door, every breath. He has just written: and it read over his shoulder, and its skin crawled.",
        c: [
          { t: "“What happens next?”", to: "f2scr2", not: "scribe" },
          { t: "“How do I get through the gate downstairs?”", to: "f2card", nohas: "card" },
          { t: "“What is the thing at the top of the tower?”", to: "f2scr3", not: "f2scr3" },
          back("f2hall", "Leave him to it"),
        ],
      },
      f2scr2: {
        t: O.f2scribe2?.t || "The quill pauses. “That depends on you,” says the scribe.",
        set: ["scribe"],
        luck: 1,
        c: [back("f2scr")],
      },
      f2card: {
        t: "The scribe sighs, the sigh of every librarian who has ever been asked where the books are. Without looking up he takes a little card from the desk and holds it out to you. “Staff only,” he says. “Do not guess. The gate dislikes guessers. So do I.”",
        give: ["card"],
        c: [back("f2scr")],
      },
      f2scr3: {
        t: "The quill stops. “A man,” the scribe says, “who wanted very badly to stop being one. He came aboard cold and angry and half dead, chasing a bear he had chased half his life, and the tower gave him what he wanted. It does that. It is a kind tower, in its way. It does not understand the difference between a wish and a curse.” He dips his pen. “I have written his name a great many times. You will have to find it for yourself.”",
        set: ["f2scr3"],
        c: [back("f2scr")],
      },
      f2ink: {
        nm: "ink cellar",
        hint: "dripping, like a slow tap",
        room: "f2",
        t: "This room is all ink. It drips from the ceiling, pools on the floor, runs down the shelves in black tears. As you step in, the pool in the middle rises into the shape of a man made of every word ever crossed out: an INK WRETCH, with blotted fists and a face that keeps rewriting itself.",
        fight: { n: "Ink Wretch", sk: 8, st: 8, win: "f2inkwin", flee: "f2hall" },
      },
      f2inkwin: { t: O.f2inkwin?.t || "The Wretch splashes apart.", gold: 6, c: [back("f2hall", "Back to the stacks")] },
      f2dark: {
        nm: "dark stacks",
        hint: "nothing at all, not even an echo",
        room: "f2",
        t: O.f2dark?.t || "Pitch dark.",
        c: [
          { t: "Light a torch", to: "f2darklit", tool: "gb_torch", use: 1 },
          { t: "Feel your way across", luck: ["f2darkok", "f2darkbad"] },
          back("f2hall", "Back out quietly"),
        ],
      },
      f2darklit: { ...O.f2darklit, c: [{ t: "Read the diary on top of the pile", to: "f2diary" }, back("f2hall", "Back to the stacks")] },
      f2darkok: { ...O.f2darkok, c: [{ t: "Read the diary", to: "f2diary" }, back("f2hall", "Back to the stacks")] },
      f2darkbad: { ...O.f2darkbad, shift: "f2", c: [back("f2hall", "Back to the stacks")] },
      f2diary: { ...O.f2diary, set: ["diary", "cl_diary"], c: [back("f2hall", "Back to the stacks")] },
      f2win: {
        nm: "window seat",
        hint: "wind, and the cry of a bird",
        room: "f2",
        t: O.f2window?.t || "A round window.",
        c: [{ t: "Open the window", luck: ["f2windowok", "f2windowbad"], not: "f2win" }, back("f2hall", "Leave the window alone")],
      },
      f2windowok: { ...O.f2windowok, set: ["f2win"], c: [back("f2hall", "Back to the stacks")] },
      f2windowbad: { ...O.f2windowbad, set: ["f2win"], c: [back("f2hall", "Back to the stacks")] },
      f2loop: {
        nm: "gallery stair",
        hint: "your own footsteps, a beat behind you",
        room: "f2",
        t: O.f2loop?.t || "A short stair.",
        c: [
          { t: "Study the stair and find the trick", skill: ["f2loopok", "f2loopbad"], not: "f2loop" },
          { t: "Chalk every step until you see the pattern", to: "f2loopok", has: "chalk", not: "f2loop" },
          back("f2hall", "Back to the stacks"),
        ],
      },
      f2loopok: { ...O.f2loopok, set: ["f2loop"], c: [back("f2hall", "Back to the stacks")] },
      f2loopbad: { ...O.f2loopbad, set: ["f2loop"], shift: "f2", c: [back("f2hall", "Back to the stacks")] },
      f3hall: {
        t: "THE CELLS. A long stone gallery with barred doors down both sides, most of them hanging open, a few rusted shut. Straw on the floor. Chains on the walls, some of them with nothing in them, some of them not. It is colder up here and the ticking is louder, a slow beat in the stone that you feel in your back teeth. Water drips somewhere. Somewhere else, someone is calling out, too far away to make out the words. At the far end of the gallery a gate of black iron bars blocks the way to the next stair. Four ways lead off.",
        c: [
          ...doors("f3"),
          { t: "The black gate at the end of the gallery", to: "f3gate" },
          { t: "Make camp in an empty cell with your bedroll", to: "f3camp", tool: "gb_bedroll", use: 1, not: "f3camp" },
        ],
      },
      f3camp: { ...O.f3camp, c: [back("f3hall", "Back to the gallery")] },
      f3gate: {
        t: "The gate is black iron, the bars as thick as your wrist, and its lock is a great box of riveted steel with seven levers inside it that you can hear clicking as the tower ticks. Beyond the bars a stair climbs into the noise of the machine.",
        c: [
          { t: "Try the Gaoler’s keys", to: "f3up", has: "key3" },
          { t: "Let Ysolde Marr open it", to: "f3upm", need: "marr" },
          { t: "Pick the lock", to: "f3up", pick: "f3gate" },
          { t: "Lever the gate off its hinges with the iron bar", skill: ["f3up", "f3gatebad"], has: "ironbar" },
          back("f3hall", "Back to the gallery"),
        ],
      },
      f3gatebad: {
        t: "You lean on the bar with everything you have. The hinge groans, gives a finger’s width, and then the bar slips and the gate snaps back and catches your fingers. You hop round the gallery swearing.",
        stam: -2,
        c: [back("f3hall", "Back to the gallery")],
      },
      f3upm: {
        t: "Ysolde Marr puts her palm flat on the lock box and says something to it, quietly, the way you might speak to a horse. The seven levers fall one after another, click click click, and the gate swings open. “It is my gate,” she says. “It remembers who paid for it.”",
        c: [{ t: "Climb", to: "f3up" }],
      },
      f3up: { ...O.f3stair, t: O.f3stair?.t || "A stair.", c: [{ t: "Climb", to: "f4hall" }] },
      f3skel: {
        nm: "cells of the dead",
        hint: "dripping water and the rattle of a chain",
        room: "f3",
        t: "A row of small cells, each with a skeleton in it, still in the clothes they died in. The first is a woman in a tinker’s apron. The second has a fiddle across its knees. The third sits with its back to the wall and its legs crossed, and in its lap, held in both bony hands as if it were the most precious thing in the world, is a good leather pack, buckled tight and bulging. Its cell door is closed with a simple iron bolt on the outside.",
        c: [
          { t: "Draw the bolt and take the pack", to: "f3skelfight", not: "f3skel" },
          { t: "Leave the dead in peace", to: "f3hall" },
        ],
      },
      f3skelfight: {
        t: "You draw the bolt and step in and reach for the pack, and the skull turns to look at you. The hands let go of the pack. One of them comes up holding a long, thin knife that was tucked under the pack all along. The SKELETON stands up with a sound like someone cracking every knuckle at once.",
        set: ["f3skel"],
        fight: { n: "Cell Skeleton", sk: 6, st: 6, win: "f3skelwin", flee: "f3hall" },
      },
      f3skelwin: {
        t: "The skeleton falls apart into a heap of bones and a hat. Inside the pack: dried meat wrapped in waxed cloth, a full skin of wine, a purse, and a whetstone. Whoever it was, they packed well and guarded it to the very end.",
        stam: 3,
        gold: 7,
        c: [back("f3hall", "Back to the gallery")],
      },
      f3bandit: {
        nm: "pleading cell",
        hint: "someone begging to be let out",
        room: "f3",
        t: "At the end of this passage is one cell with a living man in it. He is thin and filthy and very glad to see you. “Oh thank the stars, thank the stars,” he says, gripping the bars. “Rook Hallam. Drover, out of Thornwick. That thing took me off the road a month ago and I been in here ever since. Please. There’s a bolt on your side. Please.”",
        c: [
          { t: "Draw the bolt and let him out", to: "f3free1", not: ["f3bandit", "f3look"] },
          { t: "Look at him more closely first", to: "f3look", not: ["f3look", "f3bandit"] },
          { t: "Leave him there", to: "f3hall" },
        ],
      },
      f3look: {
        t: "You take the lamp off the wall and look. Drovers have hands like leather from the reins; his are soft. Drovers smell of cattle; he smells of other people’s campfires. And on the inside of his wrist, half hidden by the dirt, is a brand: the letter B, burned in by the Thornwick assize. B is for bandit. He sees you see it. His smile does not change at all.",
        set: ["f3look"],
        c: [
          { t: "Let him out anyway, ready for him", to: "f3free2", not: "f3bandit" },
          { t: "“Not today, Rook.”", to: "f3refuse" },
        ],
      },
      f3refuse: {
        t: "His face changes like weather. He spits through the bars and tells you, in great detail, what he will do to you when he gets out. Then he goes quiet, and as you walk away he calls after you in a different voice entirely: “The Gaoler keeps his keys on his belt. He sleeps after he eats. And the bear upstairs is not a bear.” You do not look back.",
        set: ["f3bandit"],
        c: [back("f3hall", "Back to the gallery")],
      },
      f3free1: {
        t: "You draw the bolt. Rook Hallam steps out, wiping his eyes, and puts out his hand to shake yours, and the other hand comes round with a sharpened spoon in it. You twist away, but not quite fast enough, and the spoon opens a line along your ribs. “Nothing personal,” says Rook. “I just want your boots.”",
        set: ["f3bandit"],
        stam: -1,
        fight: { n: "Rook Hallam, bandit", sk: 7, st: 8, win: "f3rookwin", flee: "f3hall" },
      },
      f3free2: {
        t: "You draw the bolt and step back with your hand on your weapon. Rook comes out smiling, sees how you are standing, and the smile goes. Out comes a sharpened spoon. “Could have been friends,” he says.",
        set: ["f3bandit"],
        fight: { n: "Rook Hallam, bandit", sk: 7, st: 8, win: "f3rookwin", flee: "f3hall" },
      },
      f3rookwin: {
        t: "Rook goes down and stays down. In the straw of his cell, under a loose stone, is his stash: a purse of other people’s money, a good pair of gloves, and a folded Thornwick wanted poster with his own face on it. He had been keeping it, you suspect, out of pride.",
        gold: 12,
        c: [back("f3hall", "Back to the gallery")],
      },
      f3marr: {
        nm: "lit cell",
        hint: "lamplight, and someone humming",
        room: "f3",
        ill: "t_marr",
        t: O.f3cell?.t || "A cell with a woman in it.",
        c: [
          { t: "Use the Gaoler’s keys", to: "f3free", has: "key3", not: "marr" },
          { t: "Lever the door off its hinges with the iron bar", to: "f3free", has: "ironbar", not: "marr" },
          { t: "Pick the lock", to: "f3free", pick: "f3marr", not: "marr" },
          { t: "Wrench at the bars with your bare hands", skill: ["f3free", "f3cellbad"], not: "marr" },
          back("f3hall", "“I’ll be back.”"),
        ],
      },
      f3cellbad: { ...O.f3cellbad, c: [back("f3hall", "Back to the gallery")] },
      f3free: { ...O.f3free, c: [back("f3hall", "Back to the gallery, together")] },
      f3gaol: {
        nm: "gaoler’s room",
        hint: "a fire, and something boiling",
        room: "f3",
        t: O.f3gaol?.t || "The Gaoler.",
        fight: { n: "The Gaoler", sk: 8, st: 9, win: "f3gaolwin", flee: "f3hall" },
      },
      f3gaolwin: { ...O.f3gaolwin, c: [back("f3hall", "Back to the gallery")] },
      f3bones: {
        nm: "hunters’ cell",
        hint: "silence, and the smell of old leather",
        room: "f3",
        t: O.f3bones?.t || "A cell full of bones.",
        c: [
          { t: "Search Gilly Fenn’s pack", to: "f3gilly", not: "cl_gilly" },
          { t: "Search Oswin’s pack", luck: ["f3bonesok", "f3bonesbad"], not: "f3oswin" },
          { t: "Put the silver ring on Gilly’s finger", to: "f3ring", has: "ring" },
          { t: "Say a word for them", to: "f3bonesbless", not: "f3bless" },
          back("f3hall", "Back to the gallery"),
        ],
      },
      f3gilly: {
        t: "Gilly Fenn packed like someone who meant to come home: dried apples, a twist of salt beef, and a letter to her mother, folded small. “Mam. Got in. There’s a trapper ahead of us, Tam Ashby that drank at the Boar, but Oswin says he went up a week since and nobody’s seen him. Oswin says the thing upstairs wears a coat. Things don’t wear coats, Mam. Home by harvest. G.”",
        set: ["cl_gilly"],
        give: ["letter"],
        stam: 2,
        c: [back("f3bones")],
      },
      f3bonesok: {
        t: "Oswin the Tall trapped his pack against thieves, and you spot the spring just in time. Inside, under a spare shirt: his round shield, painted with a heron. It fits your arm as if it had been waiting.",
        set: ["f3oswin"],
        give: ["shield"],
        skill: 1,
        c: [back("f3bones")],
      },
      f3bonesbad: { ...O.f3bonesbad, set: ["f3oswin"], c: [back("f3bones")] },
      f3ring: {
        t: "You kneel by the smallest skeleton and slip the silver ring onto her finger, where it hangs loose. G.F., FROM MAM. It is a small thing. It feels like a large one. When you stand up the cell is warmer, and the ticking seems further away.",
        take: ["ring"],
        luck: 3,
        c: [back("f3bones")],
      },
      f3bonesbless: { ...O.f3bonesbless, set: ["f3bless"], c: [back("f3bones")] },
      f3den: {
        nm: "den",
        hint: "wet fur and old blood",
        room: "f3",
        t: O.f3nest?.t || "A den.",
        c: [
          { t: "Throw the bear pelt over your shoulders and stand tall", to: "f3nestpelt", tool: "bear_pelt", not: "seenit" },
          { t: "Let Brisket go to it", to: "f3nestdog", need: "brisket", not: "seenit" },
          { t: "Back away very slowly", luck: ["f3nestok", "f3nestbad"], not: "seenit" },
          { t: "Throw your iron bar at it and run", to: "f3nestok", has: "ironbar", not: "seenit" },
          back("f3hall", "Leave"),
        ],
      },
      f3nestpelt: { ...O.f3nestpelt, set: ["seenit", "cl_eye"], c: [back("f3hall", "Back to the gallery")] },
      f3nestdog: { ...O.f3nestdog, set: ["seenit", "cl_eye"], c: [back("f3hall", "Back to the gallery")] },
      f3nestok: { ...O.f3nestok, set: ["seenit", "cl_eye"], c: [back("f3hall", "Back to the gallery")] },
      f3nestbad: { ...O.f3nestbad, set: ["seenit", "cl_eye"], shift: "f3", c: [back("f3hall", "Back to the gallery")] },
      f3pit: {
        nm: "cold room",
        hint: "a cold draught rising from below",
        room: "f3",
        t: "A bare square room with a draught coming up through the floor. The flagstones are big and smooth and all the same, except that one in the very middle is a slightly different grey, and there are scratches on the walls at about the height of a man’s hands, as though someone had tried very hard to climb them. On the far side, on a ledge, sit a leather purse and a stoppered flask.",
        c: [
          { t: "Walk round the edge to the ledge", luck: ["f3pitok", "f3pitfall"], not: "f3pit" },
          { t: "Test the middle stone with your foot", to: "f3pitfall", not: "f3pit" },
          back("f3hall", "Back to the gallery"),
        ],
      },
      f3pitok: {
        t: "You edge round the walls with your back to the stone. Twice a flag tilts under your heel and you shift your weight just in time. The purse holds a handful of silver; the flask holds plum brandy, and you drink to whoever left it.",
        set: ["f3pit"],
        gold: 5,
        stam: 2,
        c: [back("f3hall", "Back to the gallery")],
      },
      f3pitfall: {
        t: "The floor tips like a trapdoor and drops you twelve feet into the dark. You land in something soft that you decide not to think about. It is an oubliette: a bottle-shaped pit with a narrow neck, the kind of place you put people you mean to forget. High above, the flagstone settles back into place, and the light goes out.",
        set: ["f3pit"],
        stam: -2,
        c: [
          { t: "Throw your rope up over the beam", to: "f3pitout", has: "rope" },
          { t: "Use the rope from your pack", to: "f3pitout", tool: "gb_rope", use: 1 },
          { t: "Climb the walls in the dark", skill: ["f3pitout", "f3pitstuck"] },
        ],
      },
      f3pitout: {
        t: "It takes a long time, but you get out, and when you push up the flagstone and roll onto the floor of the room above, you lie there laughing at the ceiling for a while. On your way out you grabbed the purse and the flask off the ledge, and you think you have earned them.",
        gold: 5,
        stam: 2,
        c: [back("f3hall", "Back to the gallery")],
      },
      f3pitstuck: {
        t: "You climb, and fall, and climb, and fall. Your fingers bleed. Then, with a grinding of stone, the whole pit tilts, and the wall you were climbing becomes the floor, and you crawl out of a hole in the gallery wall that was certainly not there before.",
        stam: -2,
        shift: "f3",
        c: [back("f3hall", "Back to the gallery")],
      },
      f4hall: {
        t: "THE CLOCKWORK HEART. The whole floor is one vast machine: wheels as tall as houses turning slowly in the gloom, chains as thick as your waist, pistons rising and falling with a sigh of steam. This is what moves the tower. Every turn of the great wheel, the rooms below you shuffle like cards. Iron gantries run off between the gears. On the far side of the great wheel, through the flashing spokes, you can see the bottom of the last stair, open to the sky.",
        x: [["jammed", "The machine is silent now. Nothing moves but the steam, drifting."]],
        c: [...doors("f4"), { t: "Cross the great wheel to the last stair", to: "f4cross" }],
      },
      f4cross: {
        t: "The only way to the last stair is across the great wheel itself: across its spokes, as wide as a plank and turning, with a long fall into the gears beneath. The pistons beside it sigh in a rhythm: three long, one short, three long, one short.",
        x: [["jammed", "But the wheel is still. You could walk across it like a bridge."]],
        c: [
          { t: "Walk across the still wheel", to: "f4stair", need: "jammed" },
          { t: "Follow Marr’s compass across", to: "f4stair", has: "compass", not: "jammed" },
          { t: "Time it with the pistons and jump", skill: ["f4stair", "f4fall"], not: "jammed" },
          back("f4hall", "Not yet"),
        ],
      },
      f4fall: {
        t: "You jump a beat too late. The spoke drops away from under you and you fall onto the gear below, which carries you round, very slowly and very loudly, until it dumps you back on the gantry where you started, bruised from neck to knee.",
        stam: -3,
        c: [back("f4hall")],
      },
      f4gears: {
        nm: "escapement",
        hint: "a grinding, like the world’s teeth",
        room: "f4",
        ill: "t_gears",
        t: O.f4gears?.t || "The escapement.",
        c: [
          { t: "Drive the iron bar into the socket", to: "f4jam", has: "ironbar", not: "jammed" },
          { t: "Lash the wheels together with your rope", to: "f4jam", has: "rope", not: "jammed" },
          { t: "Lash the wheels with the rope from your pack", to: "f4jam", tool: "gb_rope", use: 1, not: "jammed" },
          { t: "Stuff your cloak into the teeth", skill: ["f4jam", "f4jambad"], not: "jammed" },
          back("f4hall", "Leave the machine running"),
        ],
      },
      f4jam: { ...O.f4jam, c: [back("f4hall", "Back to the hall")] },
      f4jambad: { ...O.f4jambad, c: [back("f4hall", "Back to the hall")] },
      f4warden: {
        nm: "warden’s gantry",
        hint: "a red light, and heavy footsteps",
        room: "f4",
        t: O.f4warden?.t || "A brass warden.",
        fight: { n: "Brass Warden", sk: 9, st: 10, win: "f4wardenwin", flee: "f4hall" },
      },
      f4wardenwin: { ...O.f4wardenwin, c: [back("f4hall", "Back to the hall")] },
      f4bell: {
        nm: "bell cage",
        hint: "a low hum you feel in your teeth",
        room: "f4",
        t: O.f4bell?.t || "A bell.",
        stam: 1,
        luck: 2,
        c: [back("f4hall", "Back to the hall")],
      },
      f4spring: {
        nm: "spring",
        hint: "running water",
        room: "f4",
        t: O.f4spring?.t || "A spring.",
        stam: 4,
        c: [back("f4hall", "Back to the hall")],
      },
      f4draft: {
        nm: "drafting room",
        hint: "paper rustling in a warm draught",
        room: "f4",
        t: "Ysolde Marr’s drafting room, tucked between two gears where the noise is only deafening. Charts are pinned over charts. On a slanted desk stands a brass instrument like a ship’s binnacle, with four little dials in a row and a plate engraved SET THE HOUR. A note in Marr’s hand is pinned above it: “If I am ever not here to steer, set her for home. Home is the hour you left.”",
        x: [["clock", "You remember the clock in the great hall, stopped at twenty to twelve. Four dials. 11:40."]],
        lock: { len: 4, ans: "1140", ok: "f4draftok", bad: "f4draftbad", what: "The course-setter", btn: "Set the hour" },
        c: [back("f4hall", "Back to the hall")],
      },
      f4draftok: {
        t: "The last dial clicks home. Somewhere deep in the machine a bell rings once, very softly, and every needle on every instrument in the room swings round and points the same way: down, and west, towards Millbrook. You have set the tower for home. Whatever happens at the top, when this is over it will know where to go.",
        set: ["homeward"],
        luck: 2,
        c: [back("f4hall", "Back to the hall")],
      },
      f4draftbad: {
        t: "The dials spin back to nought with a sound like a laugh. The needles twitch and settle. Nothing happens, except that you have the distinct feeling of having been judged.",
        stam: -1,
        c: [{ t: "Try again", to: "f4draft" }, back("f4hall", "Back to the hall")],
      },
      f4larder: {
        nm: "larder",
        hint: "a butcher’s smell, and someone sobbing",
        room: "f4",
        t: "A cold room off the gantry, hung with hooks. On most of the hooks are carcasses: deer, sheep, a whole ox, all of them torn rather than cut. On one hook, by his tied wrists, hangs a young man with a freckled face and a split lip, sobbing quietly with his feet a foot off the floor. On a peg by the door hangs a long, filthy trapper’s coat, the fur collar matted, far too big for any man.",
        c: [
          { t: "Cut the young man down", to: "f4pip", not: "pip" },
          { t: "Search the coat", to: "f4coat", not: "cl_coat" },
          back("f4hall", "Back to the hall"),
        ],
      },
      f4pip: {
        t: "You cut him down and he folds up on the floor. “Pip,” he says, when he can talk. “Pip Tallow. My uncle keeps the Boar in Millbrook. It took me out of the yard, behind the Boar. It knew the yard. It knew my name.” He is shaking. You give him your water and tell him to stay in the larder with the door shut, and that you will come back for him. He holds your sleeve. “It talks,” he says. “It talks like a man from the hills.”",
        set: ["pip"],
        luck: 2,
        c: [back("f4larder")],
      },
      f4coat: {
        t: "The coat is stiff with old blood and older mud. Stitched inside the collar, in blue thread, the way a mother might do it: T. ASHBY. In the pockets: a twist of brass snare wire, a stub of pencil, and a pressed flower from the Hollin Pass, kept for some reason for a long time.",
        set: ["cl_coat"],
        c: [back("f4larder")],
      },
      f4stair: { ...O.f4stair, c: [{ t: "Climb to the top", to: "summit" }] },
    };
  (Object.assign(B.s, TS), (B.s.gate = { ...B.s.gate, c: [{ t: "Go in", to: "k1hall" }] }));
  for (const k of ["summitn", "summitj"]) {
    const s = B.s[k];
    s && (s.c = [{ t: "“I know you. You’re Tam Ashby.”", to: "summitj" === k ? "namedj" : "namedn", count: [CLUES, 3] }, ...s.c]);
  }
  const named =
    "The great head swings round. For a moment the eyes are not a bear’s eyes at all, one bright and one milky white, and there is a man looking out of them, very tired and very far from home. “Don’t,” it says, in a hill accent. “Don’t say it. I’m nearly gone. Let me be gone.” Then the fur bristles and the man is pushed back down under it, but slower than before, and not all the way.";
  ((B.s.namedn = {
    t: named,
    luck: 2,
    c: [
      { t: "Fight it at Ysolde Marr’s side", to: "lurknm", has: "compass" },
      { t: "Fight it", to: "lurkna", nohas: "compass" },
    ],
  }),
    (B.s.namedj = {
      t: named,
      luck: 2,
      c: [
        { t: "Fight it at Ysolde Marr’s side", to: "lurknc", has: "compass" },
        { t: "Fight it", to: "lurknb", nohas: "compass" },
      ],
    }));
  for (const [a, b] of [
    ["lurka", "lurkna"],
    ["lurkm", "lurknm"],
    ["lurkb", "lurknb"],
    ["lurkc", "lurknc"],
  ]) {
    const s = B.s[a];
    s?.fight &&
      (B.s[b] = {
        ...s,
        t: "It hesitates. Every time it raises a paw, the man under the fur pulls it back a little. " + s.t,
        fight: { ...s.fight, n: s.fight.n.replace("The Lurker", "Tam Ashby, the Lurker"), sk: s.fight.sk - 1, st: s.fight.st - 5 },
      });
  }
  for (const k of ["endkill", "endmarr"])
    B.s[k] &&
      (B.s[k].x = [
        ["pip", "Pip Tallow walks into the Boar behind you, alive, and Hob drops a full tray."],
        ["homeward", "Far off over the heath, the tower turns slowly west, the way you set it, and is gone."],
      ]);
  for (const [k, v] of Object.entries({ k1hall: "t_hall", f2scr: "t_scribe" })) B.s[k].ill = v;
  ((GB_LIB.tower.num = gbNumFor(B)),
    (GB_LIB.tower.total = Object.keys(B.s).length),
    (GB_LIB.tower.sub = "Four floors and a roof · a tower that shifts around you · two endings"));
}
//# sourceURL=tower2.js
