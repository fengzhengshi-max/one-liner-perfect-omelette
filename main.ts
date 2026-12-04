// One Pan, One Perfect Omelette — entry program.
//
// Writes one complete omelette recipe as plain text: exact amounts
// for the eggs, the fillings and the extras, step-by-step cooking
// with times and heat, two variation ideas, and three tips for an
// omelette that stays fluffy and golden and never turns rubbery.
// The text is the whole submission. Node 22, no dependencies, no
// network; run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string = `One Pan, One Perfect Omelette
Ingredients: 3 eggs, 1 tbsp butter, 2 tbsp milk, 1/4 tsp salt, a pinch of pepper, 1/4 cup shredded Gruyere, 1 tbsp chopped chives.
1. Whisk the eggs, milk, salt and pepper until just blended, about 20 seconds.
2. Melt the butter in a nonstick pan over medium-low heat until foaming, about 1 minute.
3. Pour in the eggs; stir slowly with a spatula for 30 seconds, then let them set for 1 minute.
4. Sprinkle the cheese and chives over one half, fold, and slide onto a warm plate.
Variations: mushroom & Swiss — saute 1/2 cup sliced mushrooms first; or ham & cheddar — add 2 tbsp diced ham with the cheese.
Tips: (1) keep the heat medium-low — high heat makes rubber; (2) pull it off while the top still glistens, it finishes on the plate; (3) warm the plate first, so the omelette stays golden instead of cooling into rubber.`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
