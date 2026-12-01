import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Dan-Dan One-Pack Upgrade";

const INGREDIENTS =
  "1 pack noodles + seasoning, 500 ml water. Boost: 1 tbsp peanut butter, 1 tsp sesame oil, 1 tsp black vinegar, 1 tsp soy, 1 tsp chilli crisp. Protein: 1 egg. Veg: 30 g spinach, 40 g sweetcorn. Top: 1 spring onion, 1 tsp sesame seeds, 10 g dry noodle crisp.";

const STEPS = [
  "1. Boil water. Add egg; boil 6 min 30 sec, cool, peel, halve.",
  "2. Fry noodle pinch 30 sec in oil sachet till golden.",
  "3. Reboil; add noodles + seasoning, cook 2 min 30 sec. Add spinach + sweetcorn for last 30 sec.",
  "4. Whisk boost in bowl with 2 tbsp hot broth till smooth. Add noodles + 350 ml broth; stir.",
  "5. Top: egg, onion, seeds, crisp.",
];

const VARIATIONS =
  "Variations: Breakfast — 1 tbsp miso + 10 g butter for peanut butter, fried egg. Spicy-sour — 1 tsp gochujang + 1 tsp vinegar for chilli crisp, 30 g kimchi for spinach.";

const TIPS =
  "Tips: Cook noodles 30 sec under packet time; they finish in the bowl springy, not soggy. Whisk boost smooth first — peanut butter in the pot clumps. Only 350 ml broth; shallow, rich, coats not drowns.";

function buildRecipe() {
  return [TITLE, INGREDIENTS, ...STEPS, VARIATIONS, TIPS].join("\n");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildRecipe(), "utf8");
