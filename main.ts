// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete fried rice recipe to /output/entry.txt.
// Gate: UTF-8, 1..1000 characters, not only white space.
// The brief asks for: exact amounts (sauce, protein, vegetables, egg, aromatics),
// steps with times and heat, two variations, three tips for separate, smoky, never soggy grains.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "Miso-Butter Fried Rice with Crispy Garlic (serves 2)",
  "Sauce: 1 Tbsp white miso, 1 Tbsp soy sauce, 1 tsp fish sauce, 1 tsp sugar, 1 Tbsp water, whisked.",
  "You need: 3 cups cold day-old cooked rice; 200 g chicken thigh, 1 cm dice; 2 eggs beaten with a pinch of salt; 1/2 cup frozen peas; 3 scallions, whites and greens sliced apart; 6 garlic cloves thinly sliced; 1 tsp grated ginger; 3 Tbsp oil; 1 Tbsp butter; 1/2 lime.",
  "1. Garlic and oil into a cold wok, medium-low, 4 min to pale gold. Lift out the chips; keep the oil.",
  "2. High heat. Chicken 5 min until browned and cooked through; push aside.",
  "3. Eggs in, scramble 30 s until just set; push aside.",
  "4. Scallion whites, ginger, peas: 1 min.",
  "5. Rice in, press flat, leave 1 min, toss. Repeat 3 times.",
  "6. Sauce and butter down the wok's edge; toss 1 min. Off heat: greens, garlic chips, lime.",
  "Variations: shrimp for chicken; 1/2 cup kimchi in step 4.",
  "Tips: cold dry rice; cook in batches, never crowded; let it char before tossing.",
].join("\n");

const MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`recipe is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("recipe is only white space");
}

checkGate(RECIPE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${[...RECIPE].length} chars to ${join(outDir, "entry.txt")}`);
