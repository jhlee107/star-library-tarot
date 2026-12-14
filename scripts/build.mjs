import { mkdir, readFile, writeFile } from "node:fs/promises";
import { DECK, SPREADS, TOPICS, TOPIC_SPREADS } from "../web/tarot-data.mjs";

const project = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, project), "utf8");
const write = (path, content) => writeFile(new URL(path, project), content);

const routes = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/tarot-data.mjs": ["tarot-data.mjs", "text/javascript; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"]
};
const assets = Object.fromEntries(await Promise.all(
  Object.entries(routes).map(async ([path, [file, type]]) => [path, { type, body: await read(`web/${file}`) }])
));
const tarot = { DECK, SPREADS, TOPICS, TOPIC_SPREADS };
const [worker, manifest] = await Promise.all([read("worker/index.mjs"), read(".openai/hosting.json")]);

await Promise.all(["dist/server/", "dist/.openai/"].map((path) => mkdir(new URL(path, project), { recursive: true })));
await Promise.all([
  write("dist/server/index.js", `${worker}\nexport default createWorker(${JSON.stringify(assets)}, ${JSON.stringify(tarot)});\n`),
  write("dist/.openai/hosting.json", manifest)
]);
