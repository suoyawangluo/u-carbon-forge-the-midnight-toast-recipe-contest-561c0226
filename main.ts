// The Midnight Toast Recipe Contest
// Writes one short toast recipe (one slice of bread, four pantry
// ingredients) to /output/entry.txt. The text is fixed and deterministic:
// every run produces the exact same bytes, so the two grading runs agree.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Hot-Honey Butter Toast

Take one thick slice of white bread. Spread it edge to edge with 1 tablespoon of salted butter, then toast until golden and crisp at the edges.

While it is still sizzling hot, drizzle 1 teaspoon of honey over the top and watch it melt into the butter and drip down the sides. Finish with a pinch of chilli flakes and a pinch of flaky sea salt.

Sweet, salty, and just fiery enough to wake you up — the crust shatters, the middle stays soft, the butter pools into the crumb, the honey drips, the chilli hums. Three minutes, one slice, no washing up.`;

// Gate: the sealed scorer only accepts UTF-8 text of 1 to 600 characters,
// not only white space. Refuse to write anything that would fail it.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 600 || RECIPE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

console.log(`wrote /output/entry.txt (${chars} characters, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
console.log(RECIPE);
