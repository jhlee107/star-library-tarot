import { copyFile, mkdir } from "node:fs/promises";
import { DECK } from "../web/tarot-data.mjs";

const web = new URL("../web/", import.meta.url);
const output = new URL("../dist/client/", import.meta.url);
const files = [
  "index.html", "styles.css", "app.js", "tarot-data.mjs", "reading-engine.mjs", "card-meanings.mjs",
  "cards/back.jpg", ...DECK.map(({ id }) => `cards/${id}.webp`)
];

await mkdir(new URL("cards/", output), { recursive: true });
await Promise.all(files.map((file) => copyFile(new URL(file, web), new URL(file, output))));
