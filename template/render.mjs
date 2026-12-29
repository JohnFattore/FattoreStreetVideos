// Render one video: node template/render.mjs videos/001-sqs-vs-sns
// Checks scenes.json against the real audio before rendering, then writes <video>/thumbnail.png and
// <video>/<slug>.mp4. Add --thumbnail to write only the thumbnail.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const TOLERANCE_SECONDS = 0.05;
const templateDir = dirname(fileURLToPath(import.meta.url));

/** Length of a PCM WAV file in seconds, read from its header. */
export const wavSeconds = (path) => {
  const buf = readFileSync(path);
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WAVE") {
    throw new Error(`${path} is not a WAV file`);
  }
  let byteRate;
  for (let offset = 12; offset + 8 <= buf.length; ) {
    const id = buf.toString("ascii", offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === "fmt ") byteRate = buf.readUInt32LE(offset + 16);
    if (id === "data") {
      if (!byteRate) throw new Error(`${path}: data chunk before fmt chunk`);
      return size / byteRate;
    }
    offset += 8 + size + (size % 2);
  }
  throw new Error(`${path}: no data chunk`);
};

const fail = (message) => {
  console.error(`error: ${message}`);
  process.exit(1);
};

const args = process.argv.slice(2);
const thumbnailOnly = args.includes("--thumbnail");
const videoArg = args.find((arg) => !arg.startsWith("--"));
if (!videoArg) fail("usage: node template/render.mjs <video-folder> [--thumbnail]");
const videoDir = resolve(videoArg);
const scenesPath = join(videoDir, "scenes.json");
if (!existsSync(scenesPath)) fail(`${scenesPath} not found`);

const props = JSON.parse(readFileSync(scenesPath, "utf8"));
let total = 0;
for (const [i, scene] of props.scenes.entries()) {
  const audioPath = join(videoDir, scene.audio);
  if (!existsSync(audioPath)) fail(`scene ${i + 1}: ${scene.audio} not found`);
  const wordsPath = audioPath.replace(/\.wav$/, ".words.json");
  if (!existsSync(wordsPath)) fail(`scene ${i + 1}: ${basename(wordsPath)} not found. Run the voice step again`);
  const actual = wavSeconds(audioPath);
  if (Math.abs(actual - scene.durationSeconds) > TOLERANCE_SECONDS) {
    fail(`scene ${i + 1}: durationSeconds is ${scene.durationSeconds} but ${scene.audio} is ${actual.toFixed(2)}s`);
  }
  total += actual;
}

const remotion = (command, composition, output, ...flags) => {
  const result = spawnSync(
    join(templateDir, "node_modules", ".bin", "remotion"),
    [command, "src/index.ts", composition, output, `--props=${scenesPath}`, `--public-dir=${videoDir}`, ...flags],
    { cwd: templateDir, stdio: "inherit" },
  );
  if (result.status !== 0) fail(`${command} failed`);
  console.log(`Done: ${output} (${(statSync(output).size / 1e6).toFixed(1)} MB)`);
};

remotion("still", "FattoreThumbnail", join(videoDir, "thumbnail.png"));
if (!thumbnailOnly) {
  const output = join(videoDir, `${basename(videoDir)}.mp4`);
  console.log(`Rendering ${props.scenes.length} scenes, ${total.toFixed(2)}s of audio -> ${output}`);
  remotion("render", "FattoreVideo", output, "--codec=h264");
}
