---
name: wireframe-motion
description: Create interactive technical presentations, animated system diagrams and MP4 explainers in the dark 2.5D wireframe style of the CORS in Motion lesson. Use for visual walkthroughs of software, networking, data or ML concepts with moving objects, stepwise reveals and hands-on experiments.
---

# Wireframe Motion

Use [the editable CORS lesson](assets/cors-in-motion/index.html) as the working visual reference. [The silent MP4](assets/cors-in-motion/cors-in-motion.mp4) shows the pacing and four simulated choices. The [original brief](assets/cors-in-motion/PRODUCT.md) is specific to that example. Work in a new output folder and keep the bundled assets intact.

## Teach one mechanism

1. Pick one question the learner should be able to predict the answer to. Start with a concrete input, show the normal path, then change one condition. Keep other inputs fixed so the cause is visible.
2. Assign each component a stable position and physical role. In CORS the parcel arrives even when the gate blocks access. Carry that precision into other domains. For example, show attention weights as labeled links from a query to keys, then show the weighted **values** entering the output. Keep real shapes and numbers consistent.
3. Isolate the difficult operation. Pull a component apart into labeled pieces, highlight the decisive difference, then restore the original view. Give each beat a short heading and one readable sentence in the user's language. A silent viewer should understand the sequence.
4. End with a small experiment. Let the learner predict an outcome, move a selector and see both the diagram and explanation change. Show at least two meaningful states. Let them replay or jump directly to the experiment.

## Draw and animate

- Center a single diagram on charcoal `#181818`. The example uses a 560 × 535 SVG viewBox, warm white 1.45-unit outlines, fine gray interior details, dark front faces, lighter tops and darker sides. Build volume with consistent offset polygons and shallow 4–6° skew. Keep text legible.
- Use magenta `#bc386e` for the current choice or traveling message, pink `#ff81ae` for data, and occasional amber for a concrete object. Pair color with labels, ticks or barriers. Use sans-serif explanations and monospace values.
- Animate motion along the actual path between endpoints. Rotate mechanical parts about their hinges. Use smoothstep easing, short 0.3–0.6 second reveals and roughly 2–3 second journeys. Hold the result for reading. Keep leader lines clear of labels. Avoid decorative motion.
- Preserve the large empty margins and quiet bottom transport controls. Scale the stage independently from captions. Test narrow portrait and short landscape layouts.

## Build and verify

Default to standalone offline HTML with inline SVG, CSS and JavaScript. When adapting the example, reuse the transport and SVG primitives. Replace the topic-specific shapes, captions, state logic, timings, title, accessibility labels and experiment together. Check for leftover CORS terms. Respect reduced motion, provide pointer and keyboard controls, and drive all poses from absolute time so scrubbing and replay are reliable.

For new video-ready lessons expose `window.renderAt(seconds)`, which sets every visible state including the final experiment without starting timers. The exporter calls it once per frame with playback paused. It hides `footer` and `#hint`, so put all required explanations on stage. The fallback timeline without this function is specific to the bundled CORS demo.

Run the tooling from a working copy of this skill with Node, npm and FFmpeg with libx264. Use `CHROMIUM_PATH` for an existing Chromium executable or install Chromium with Playwright.

```sh
npm ci
npx playwright install chromium
npm test
npm run export -- assets/cors-in-motion/index.html lesson.mp4 76
```

Pass a new HTML path, unused output path and duration in seconds for a custom export. The output is silent 1600 × 900 H.264 at 30 fps. Match the user's requested formats. For a request like the reference, deliver both the HTML and MP4.

The bundled [browser test](scripts/test.cjs) checks the CORS example. Adapt the selectors and expected results to new lessons. Verify pause, seek, replay, drag, tap, keyboard and final states in a browser. Inspect frames from the beginning, key transition and ending of each export. Verify duration and dimensions with ffprobe.
