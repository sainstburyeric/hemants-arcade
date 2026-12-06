// All game info lives here. Add a new game by adding an entry and a page in /games.
window.ARCADE = {
  coffee: "https://www.paypal.com/paypalme/payHSD",
  games: [
    {
      slug: "ember-run",
      title: "Ember Run",
      tagline: "Keep running. Jump the ditches, dodge the flames, beat your best.",
      mode: "Single player",
      players: "1 player",
      tags: ["Runner", "Arcade", "Endless", "5 worlds"],
      play: "https://sainstburyeric.github.io/ember-run/",
      cover: "shots/ember-3.jpg",
      coverPos: "30% center",
      accent: "#ff8a3d",
      about: [
        "An endless side-scrolling runner. One button: jump. The longer you hold, the bigger the jump.",
        "Run through five worlds, unlocked one at a time: Ember Woods, Persian Sands, Catacombs, Outer Space and Zombie City. A tunnel every 2,000 m takes you to the next one.",
        "Difficulty quietly adapts to how you play, so it stays fun whether it's your first run or your hundredth."
      ],
      controls: [
        { keys: ["Space", "↑", "Tap"], what: "Jump (hold for a higher jump)" },
        { keys: ["↓", "Swipe down"], what: "Drop faster" },
        { keys: ["P", "Esc"], what: "Pause" }
      ],
      rules: [
        "You get 3 lives per run.",
        "Jump the ditches and dodge the hazards. They get faster and closer together the further you go.",
        "Grab coins and earn near-miss bonuses. Every 150 coins wins back a lost heart.",
        "A rare shield saves you from one hit.",
        "From 1,000 m, grab a speed-boost ride: skateboard, flying carpet, mine cart, hoverboard or scooter.",
        "Reach the tunnel every 2,000 m to move to the next world. Run through all five to win."
      ],
      shots: ["shots/ember-1.jpg", "shots/ember-3.jpg"]
    },
    {
      slug: "relic-rise",
      title: "Relic Rise",
      tagline: "Climb the ruins. Grab the relics. Don't let what's below catch you.",
      mode: "Single player",
      players: "1 player",
      tags: ["Climber", "Adventure", "3 zones", "Collect"],
      play: "https://sainstburyeric.github.io/relic-rise/",
      cover: "shots/relic-2.jpg",
      portrait: true,
      coverPos: "center 40%",
      accent: "#f0b84a",
      about: [
        "A vertical climbing game. The screen keeps scrolling up and something is always rising below you, so keep moving.",
        "Climb through three zones: Ancient Ruins, Drowned Jungle and Frozen Tundra. Each has its own look and its own rising hazard.",
        "Collect coins and rare relics, and fill up your 15-piece Relic Journal."
      ],
      controls: [
        { keys: ["←", "→", "Swipe sideways"], what: "Leap one lane over and one ledge up" },
        { keys: ["↑", "Space", "Tap"], what: "Jump one ledge straight up" },
        { keys: ["Into wall", "Swipe away"], what: "Wall jump: climb two ledges" },
        { keys: ["P", "Esc"], what: "Pause" }
      ],
      rules: [
        "Keep climbing. If the rising hazard catches you, the run is over.",
        "Coins are worth 10 points. Relics are rarer and worth 100 points.",
        "Jump up into ropes to climb them.",
        "Score 5,000 in one run to unlock the Drowned Jungle.",
        "Score 5,000 in the Jungle, or 10,000 from the Ruins, to unlock the Frozen Tundra.",
        "A short tutorial runs the first time you play. You can replay it from the menu."
      ],
      shots: ["shots/relic-1.jpg", "shots/relic-2.jpg", "shots/relic-3.jpg"]
    },
    {
      slug: "five-diamonds",
      title: "Five Diamonds",
      tagline: "Teen Patti face-offs with friends. First to 5 diamonds, 2 clear, takes the pot.",
      mode: "Multiplayer",
      players: "2 to 8 players",
      tags: ["Cards", "Teen Patti", "Friends", "Online"],
      play: "https://sainstburyeric.github.io/five-diamonds/",
      cover: "shots/fd-deal.jpg",
      hero: "shots/fd-players.jpg",
      heroPos: "center 12%",
      coverPos: "center 8%",
      portrait: true,
      accent: "#2fbf86",
      about: [
        "A Teen Patti card game for 2 to 8 friends, played online from any phone or laptop.",
        "No sign-up. Just type your name and a table code. One person hosts, everyone else joins with the same code.",
        "Chips carry over from match to match, and everyone sees the final tally when the host ends the session."
      ],
      controls: [
        { keys: ["Host a table"], what: "Start a table and share the 4-letter code" },
        { keys: ["Join table"], what: "Enter a friend's code to sit down" },
        { keys: ["In", "Out"], what: "Look at your cards, then choose" },
        { keys: ["Next round"], what: "Tap when you're ready to move on" }
      ],
      rules: [
        "Everyone starts with 2,000 chips and puts 2 chips in the pot each round.",
        "A game is 5 rounds. You start with 2 cards and get 1 new card each round, up to 6.",
        "Only one player In: they get a diamond. Nobody In: the pot carries on.",
        "Two or more In: face-offs. Each loser pays the winner an amount equal to the pot.",
        "The pot goes to the first player with 5+ diamonds and 2 more than everyone else.",
        "Hands, best first: Trio, Pure sequence, Sequence, Colour, Pair, High card. Suits break ties: ♠ › ♥ › ♦ › ♣.",
        "Alternate mode: the weakest hand wins rounds 2 and 4."
      ],
      shots: ["shots/fd-players.jpg", "shots/fd-deal.jpg", "shots/fd-showdown.jpg", "shots/fd-sideshow.jpg", "shots/fd-six-cards.jpg"]
    }
  ]
};

// Remember what was played last (stored only in this browser)
window.markPlayed = function (slug) {
  try {
    const k = "arcadeRecent";
    const list = JSON.parse(localStorage.getItem(k) || "[]").filter(x => x.slug !== slug);
    list.unshift({ slug, t: Date.now() });
    localStorage.setItem(k, JSON.stringify(list.slice(0, 5)));
  } catch (e) {}
};
window.getRecent = function () {
  try { return JSON.parse(localStorage.getItem("arcadeRecent") || "[]"); } catch (e) { return []; }
};
