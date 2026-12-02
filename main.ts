// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete fried rice recipe to /output/entry.txt.
// Gate: UTF-8, 1..1000 characters, not only white space.
// The brief asks for: exact amounts (sauce, protein, vegetables, egg, aromatics),
// steps with times and heat, two variations, three tips for separate, smoky, never soggy grains.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "Miso-Butter Fried Rice, Crispy Garlic (serves 2)",
  "Sauce: 1 Tbsp white miso, 1 Tbsp soy sauce, 1 tsp fish sauce, 1 tsp sugar, 1 Tbsp water, mixed.",
  "You need: 3 cups cold day-old rice; 200 g chicken thigh, 1 cm dice; 2 eggs, beaten; 1/2 cup frozen peas; 3 scallions, whites/greens sliced apart; 6 garlic cloves, thinly sliced; 1 tsp grated ginger; 3 Tbsp oil; 1 Tbsp butter; 1/2 lime.",
  "1. Garlic and oil in a cold wok, medium-low, 4 min to pale gold; lift out chips, keep oil.",
  "2. High heat: chicken 5 min, browned, cooked through; push aside.",
  "3. Eggs: scramble 30 s, just set; push aside.",
  "4. Scallion whites, ginger, peas: 1 min.",
  "5. Rice in, press flat, leave 1 min, toss. Repeat 3 times.",
  "6. Medium heat. Sauce over rice, then butter; toss 1 min to glaze. Off heat: greens, chips, lime.",
  "Variations: 1) shrimp for chicken, 2 min; 2) 1/2 cup chopped kimchi in step 4.",
  "Tips: 1) Separate: crumble cold rice by hand first. 2) Smoky: max heat, let it char untouched. 3) Never soggy: never crowd the wok.",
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
