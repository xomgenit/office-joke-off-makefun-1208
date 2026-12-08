import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one turn: the forgotten yogurt outranks everyone on tenure,
// and "culture" lands both as office culture and as what grew in the fridge.
const joke =
  "Friday's fridge cleanout found a yogurt that predates my manager, making it the longest-serving culture in our office.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", joke, "utf8");
} catch {
  writeFileSync("./entry.txt", joke, "utf8");
}
