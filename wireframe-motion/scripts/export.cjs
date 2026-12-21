const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const [
  input = "assets/cors-in-motion/index.html",
  output = "lesson.mp4",
  length = "76",
] = process.argv.slice(2);
const fps = 30;
async function main() {
  const duration = Number(length);
  if (!Number.isFinite(duration) || duration <= 0)
    throw Error("Expected a positive duration in seconds");
  if (require("node:fs").existsSync(output))
    throw Error("Choose a new output path");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  let ff;
  try {
    const page = await browser.newPage({
      viewport: { width: 1600, height: 900 },
      reducedMotion: "reduce",
    });
    await page.goto(pathToFileURL(resolve(input)).href);
    await page.addStyleTag({
      content:
        "footer,#hint{display:none!important}main{padding:3vh 0}p{font-size:23px}header{height:116px}",
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      window.requestAnimationFrame = () => {};
      if (!window.renderAt) playing = false;
    });
    ff = spawn(
      "ffmpeg",
      [
        "-loglevel",
        "error",
        "-n",
        "-f",
        "image2pipe",
        "-framerate",
        String(fps),
        "-i",
        "-",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "15",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        resolve(output),
      ],
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    const finished = once(ff, "close");
    await once(ff, "spawn");
    let frame;
    for (let i = 0; i < duration * fps; i++) {
      const update = await page.evaluate(async (s) => {
        if (window.renderAt) {
          await window.renderAt(s);
          return true;
        }
        const state = () =>
          $("scene").innerHTML +
          $("heading").textContent +
          $("caption").textContent;
        const prev = state();
        t = Math.min(56, s);
        choice = s >= 71 ? 2 : s >= 66 ? 3 : s >= 61 ? 1 : 0;
        changed = (s >= 71 ? 71 : s >= 66 ? 66 : s >= 61 ? 61 : 56) * 1000;
        render(s * 1000);
        return prev !== state();
      }, i / fps);
      if (update || !frame)
        frame = await page.screenshot({ type: "jpeg", quality: 97 });
      if (!ff.stdin.write(frame)) await once(ff.stdin, "drain");
    }
    ff.stdin.end();
    const [code] = await finished;
    if (code !== 0) throw Error("FFmpeg exited with code " + code);
  } finally {
    if (ff && ff.exitCode === null) ff.kill();
    await browser.close();
  }
}
main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
