// One Pack, One Seriously Upgraded Bowl — make.fun entry
// Writes one single-pack instant noodle recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// Run: node main.ts (Node 22+ type stripping, no dependencies)
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// All paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const recipe = `ONE PACK, ONE SERIOUSLY UPGRADED BOWL
1 pack instant ramen noodles + seasoning sachet.

BROTH: 400 ml water, medium heat. Add seasoning sachet, 1 tbsp (15 g) white miso, 15 g butter browned 2 min, 1 tsp (5 ml) chilli oil. Stir till dissolved.

EGG: boil 1 egg 6.5 min, ice bath 2 min, peel, halve.

PROTEIN: sear 120 g sliced chicken thigh (or 150 g soft tofu), hot pan, 2 min per side, pinch of salt.

NOODLES: cook separately in plain water 3 min, drain.

VEG: blanch 80 g bok choy 1 min; slice 2 spring onions.

ASSEMBLE: broth in bowl first, noodles last. Top: chicken, bok choy, egg, 1 tbsp crispy garlic, 1 tsp chilli oil, spring onion, 1 lime wedge.

VARIATIONS: (1) Spicy-tomato: miso -> 2 tbsp tomato paste + pinch sugar + 1/2 tsp smoked paprika. (2) Peanut-sesame: stir 1 tbsp peanut butter + 1 tsp sesame oil into broth, top with crushed peanuts.

ANTI-SOGGY: (1) Noodles separate, never in the broth. (2) Sauce the bowl, not the pot. (3) Serve at once; noodles last, eat within 5 min.
`;

// The entry must be 1-1000 UTF-8 chars; fail loudly instead of
// ever writing an over-long (unjudgeable) entry.
if (recipe.length < 1 || recipe.length > 1000) {
  console.error(`entry.txt would be ${recipe.length} chars, must be 1-1000`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// mkdir only — never delete the output dir (the grader bind-mounts it).
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
console.log(`Wrote ${recipe.length} chars to ${outPath}`);
