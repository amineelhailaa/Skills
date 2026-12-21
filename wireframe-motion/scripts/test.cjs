const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    for (let [width, height] of [
      [1366, 768],
      [390, 844],
      [320, 568],
      [844, 390],
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        hasTouch: true,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(
        require("node:url").pathToFileURL(
          require("node:path").resolve(
            process.argv[2] ?? "assets/cors-in-motion/index.html",
          ),
        ).href,
      );
      await p.waitForTimeout(300);
      await p.click("#play");
      let time = await p.evaluate(() => t);
      assert(time > 0.2);
      await p.waitForTimeout(150);
      assert.equal(time, await p.evaluate(() => t));
      await p.locator("#seek").press("End");
      assert.equal(await p.textContent("h1"), "Blocked");
      let dial = await p.locator(".handle").boundingBox();
      const m = p.mouse;
      await m.move(dial.x + dial.width / 2, dial.y + dial.height / 2);
      await m.down();
      await m.move(dial.x + dial.width / 2, dial.y + dial.height * 2.25, {
        steps: 12,
      });
      await m.up();
      assert.equal(await p.evaluate(() => choice), 3);
      await p.waitForTimeout(780);
      assert.equal(await p.textContent("#result"), "2 – 1");
      await p.locator("#selector").press("ArrowUp");
      assert.equal(await p.evaluate(() => choice), 2);
      await p.locator("#rows text").nth(1).tap();
      assert.equal(await p.textContent("h1"), "Blocked");
      await p.locator("#rows text").nth(2).tap();
      assert.equal(await p.textContent("h1"), "Allowed");
      await p.click("#replay");
      assert(await p.evaluate(() => playing && t < 1));
      await p.click("#lab");
      assert.equal(await p.evaluate(() => choice), 0);
      await p.evaluate(() => seek(55.9, true));
      await p.waitForTimeout(300);
      assert(
        await p.evaluate(
          () => !playing && t === 56 && $("hint").style.display === "block",
        ),
      );
      console.log(
        width,
        errors,
        await p.evaluate(() => [
          document.body.scrollWidth,
          document.body.scrollHeight,
        ]),
      );
      await p.evaluate(() => seek(36, false));
      assert.deepEqual(errors, []);
      assert(
        await p.evaluate(
          () =>
            document.body.scrollWidth <= innerWidth &&
            document.body.scrollHeight <= innerHeight,
        ),
      );
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
