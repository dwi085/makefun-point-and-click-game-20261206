// story.js — the story, dialogue lines and puzzle state of
// "The Lantern Keeper's Last Night". One job: what happens when the
// player clicks things, and what the characters say about it.

export const STORY = {
  title: "The Lantern Keeper's Last Night",
  intro:
    "Mira: One last night on the cliff. The lamp is dark, the chest is locked, and the ships are out there waiting for my light.",
};

export function createStory() {
  return {
    // Puzzle flags. The lamp needs oil, the chest needs the brass key,
    // and the telescope tells Mira where the ships are.
    lampOiled: false,
    lampLit: false,
    chestOpen: false,
    telescopeSeen: false,
    catPetted: false,
    won: false,
    // Dialogue line shown in the dialogue bar at the bottom.
    line: STORY.intro,
    // Which inventory slot is selected (null = none).
    selected: null,
    // Inventory: Mira already carries these two objects.
    inventory: [
      { id: 'oil', name: 'Oil Can', hint: 'lamp oil, still warm' },
      { id: 'key', name: 'Brass Key', hint: 'fits the old chest' },
    ],
  };
}

// What happens when the player clicks a hotspot. Returns nothing;
// it mutates the story state and sets the dialogue line.
export function clickHotspot(story, hotspotId) {
  const inv = story.inventory;
  const hasOil = inv.some((i) => i.id === 'oil');
  const hasKey = inv.some((i) => i.id === 'key');

  if (hotspotId === 'lantern') {
    if (story.lampLit) {
      story.line = 'Mira: The lamp burns bright. The ships can see us now.';
    } else if (story.selected === 'oil' && hasOil) {
      story.lampOiled = true;
      story.lampLit = true;
      story.selected = null;
      story.inventory = inv.filter((i) => i.id !== 'oil');
      story.line = 'Mira: Oil in, wick lit — the lamp wakes up with a warm hum.';
      checkWin(story);
    } else if (story.lampOiled) {
      story.lampLit = true;
      story.line = 'Mira: A spark, and the lamp catches. There it is — light!';
      checkWin(story);
    } else {
      story.line = 'Mira: The lamp is dry as bone. It needs oil before it will burn.';
    }
  } else if (hotspotId === 'chest') {
    if (story.chestOpen) {
      story.line = 'Mira: Inside the chest: my spare lens, polished and ready.';
    } else if (story.selected === 'key' && hasKey) {
      story.chestOpen = true;
      story.selected = null;
      story.inventory = inv.filter((i) => i.id !== 'key');
      story.line = 'Mira: The brass key turns! The chest opens — the spare lens, safe all these years.';
      checkWin(story);
    } else {
      story.line = 'Mira: Locked tight. The brass key should fit — where did I put it?';
    }
  } else if (hotspotId === 'telescope') {
    story.telescopeSeen = true;
    story.line = 'Mira: Three ships on the horizon, lanterns bobbing. They are counting on my light tonight.';
  } else if (hotspotId === 'cat') {
    story.catPetted = true;
    story.line = 'Mira: Biscuit purrs and headbutts my hand. "You keep watch too, old friend."';
  } else if (hotspotId === 'mira') {
    story.line = story.won
      ? 'Mira: The light is lit, the lens is safe. One last night, done right.'
      : 'Mira: Thirty years keeping this light. Tonight is my last watch — let it be a good one.';
  }
}

// The night is won when the lamp burns and the chest is open.
export function checkWin(story) {
  if (story.lampLit && story.chestOpen && !story.won) {
    story.won = true;
    story.line = 'Mira: The beam sweeps the sea, the lens gleams — the last night ends in light. Thank you for keeping watch with me.';
  }
}

// Clicking an inventory item selects it (click again to put it away).
export function clickInventory(story, itemId) {
  story.selected = story.selected === itemId ? null : itemId;
  const item = story.inventory.find((i) => i.id === itemId);
  if (item) story.line = `Mira: ${item.name} — ${item.hint}.`;
}
