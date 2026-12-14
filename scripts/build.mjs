import { copyFile, mkdir } from "node:fs/promises";

const web = new URL("../web/", import.meta.url);
const output = new URL("../dist/client/", import.meta.url);
const files = ["index.html", "styles.css", "app.js", "tarot-data.mjs", "reading-engine.mjs", "card-meanings.mjs"];

await mkdir(output, { recursive: true });
await Promise.all(files.map((file) => copyFile(new URL(file, web), new URL(file, output))));
