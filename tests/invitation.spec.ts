import { test, expect } from "@playwright/test";
const mandir =
  "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJsQQoIelbXjkRDl2RguyqruA";
const aneri =
  "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ8dVy2ipbXjkR_m6LwVWAUrs";
let browserErrors: string[] = [];
test.beforeEach(({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      /hydration|Minified React error/i.test(message.text())
    )
      browserErrors.push(message.text());
  });
});
test.afterEach(() => expect(browserErrors).toEqual([]));

test("skip link stays outside the viewport until keyboard-focused", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip introduction" }).click();
  await page.locator("#venue").scrollIntoViewIfNeeded();
  const state = await page.locator(".skip-link").evaluate((el) => ({
    bottom: el.getBoundingClientRect().bottom,
    transform: getComputedStyle(el).transform,
    focused: el === document.activeElement,
  }));
  expect(state.bottom).toBeLessThan(0);
});

test("one gesture completes the cinematic opening despite rapid repeated clicks", async ({
  page,
}) => {
  await page.route("**/audio/Lover.mp3", (route) =>
    route.fulfill({ status: 404, body: "" }),
  );
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({ path: "test-results/envelope-desktop.png" });
  const started = Date.now();
  await page
    .getByRole("button", { name: "Tap seal to open the wedding invitation" })
    .dblclick();
  await expect(page.locator(".stage-flap")).toBeVisible({ timeout: 3000 });
  await expect(page.locator(".ribbon-display")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Untie/ })).toHaveCount(0);
  await expect(page.locator(".stage-tension")).toBeVisible({ timeout: 5000 });
  await page.screenshot({ path: "test-results/silk-tied.png" });
  await expect(page.locator(".stage-untying")).toBeVisible({ timeout: 1500 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "test-results/silk-untying.png" });
  await expect(page.locator(".stage-parting")).toBeVisible({ timeout: 3000 });
  await page.screenshot({ path: "test-results/gates-desktop.png" });
  await expect(page.getByRole("dialog")).toHaveCount(0, { timeout: 4000 });
  expect(Date.now() - started).toBeGreaterThan(7900);
  await expect(page.locator("#invitation-title")).toBeFocused();
  await expect(page.getByRole("status")).toContainText("Music unavailable");
  await expect(
    page.getByRole("button", { name: "Play Lover", exact: true }),
  ).toBeVisible();
  const before = await page.locator(".time-unit").last().innerText();
  await expect
    .poll(() => page.locator(".time-unit").last().innerText())
    .not.toBe(before);
  await expect(page.locator(".motion-toggle")).toHaveCount(0);
  await page.screenshot({ path: "test-results/hero-desktop.png" });
  expect(errors).toEqual([]);
});

for (const [width, height] of [
  [360, 640],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1280, 720],
  [1920, 1080],
]) {
  test(`hero clearance, venue links and layout at ${width} by ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Skip introduction" }).click();
    await expect(page.locator(".ambient canvas")).toHaveCount(0);
    const gap = await page.evaluate(
      () =>
        document.querySelector(".hero-temple")!.getBoundingClientRect().top -
        document.querySelector(".hero-time")!.getBoundingClientRect().bottom,
    );
    expect(gap).toBeGreaterThanOrEqual(28);
    await expect(page.locator(".hero-venue")).toHaveAttribute("href", mandir);
    await expect(page.locator(".venue-card")).toHaveCount(2);
    await expect(page.locator(".event-map")).toHaveCount(4);
    for (let index = 0; index < 4; index++) {
      await expect(page.locator(".event-map").nth(index)).toHaveAttribute(
        "href",
        index === 3 ? mandir : aneri,
      );
      await expect(page.locator(".event-map").nth(index)).toHaveAttribute(
        "target",
        "_blank",
      );
    }
    await expect(
      page.getByRole("link", {
        name: "Get Directions · BAPS Swaminarayan Mandir, Nadiad",
      }),
    ).toHaveAttribute("href", mandir);
    await expect(
      page.getByRole("link", {
        name: "Get Directions · Aneri Heights, Dumral, Nadiad",
      }),
    ).toHaveAttribute("href", aneri);
    await expect(page.locator('a[href*="api=1"],a[href$=".ics"]')).toHaveCount(
      0,
    );
    await expect(
      page.getByText("Son of Smt. Sonu Gor & Shri Tushar Jayantilal Gor", {
        exact: false,
      }),
    ).toHaveCount(2);
    await expect(
      page.getByText(
        "Daughter of Smt. Kiran Supeda & Shri Praful Keshavlal Supeda",
        { exact: false },
      ),
    ).toHaveCount(2);
    await expect(
      page.locator(".swatch,.outfit,.countdown-pillar,.audio-mute"),
    ).toHaveCount(0);
    await expect(
      page.locator(".event-mandva .ceremony-timeline li"),
    ).toHaveCount(4);
    await expect(page.locator(".event-vivah .ceremony-timeline")).toContainText(
      "11:00 AM",
    );
    await expect(page.locator(".hero-time")).toContainText("11:00 AM");
    await expect(page.locator("#countdown .gujarati-date")).toHaveText(
      "Savant 2083, Posh Vad 5",
    );
    for (const id of [
      "invitation",
      "countdown",
      "couple",
      "celebrations",
      "venue",
    ]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      if (width === 390 || width === 1280)
        await page.locator(`#${id}`).screenshot({
          path: `test-results/${id}-${width}.png`,
          style:
            ".skip-link,.audio-controls,.motion-toggle{visibility:hidden!important}",
        });
    }
    await page
      .getByRole("button", { name: "Open the invitation again" })
      .click();
    await page
      .getByRole("button", { name: "Tap seal to open the wedding invitation" })
      .click();
    await expect(page.getByRole("dialog")).toHaveCount(0, { timeout: 1500 });
  });
}

// A silent WAV response tests the actual media pipeline; it is not shipped as a replacement song.
function silentWave() {
  const samples = 8000 * 60,
    data = Buffer.alloc(44 + samples * 2);
  data.write("RIFF");
  data.writeUInt32LE(data.length - 8, 4);
  data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22);
  data.writeUInt32LE(8000, 24);
  data.writeUInt32LE(16000, 28);
  data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34);
  data.write("data", 36);
  data.writeUInt32LE(samples * 2, 40);
  return data;
}

test("audio starts on the seal gesture, fades, loops, pauses and resumes with one control", async ({
  page,
}) => {
  await page.route("**/audio/Lover.mp3", (route) =>
    route.fulfill({
      status: 200,
      contentType: "audio/wav",
      body: silentWave(),
    }),
  );
  await page.addInitScript(() => {
    const OriginalAudio = window.Audio;
    window.Audio = class extends OriginalAudio {
      constructor(src?: string) {
        super(src);
        (window as typeof window & { testAudio?: HTMLAudioElement }).testAudio =
          this;
      }
    };
    const original = AudioContext.prototype.createGain;
    AudioContext.prototype.createGain = function () {
      const result = original.call(this);
      (window as typeof window & { testGain?: GainNode }).testGain = result;
      return result;
    };
  });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Tap seal to open the wedding invitation" })
    .click();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          !(window as typeof window & { testAudio?: HTMLAudioElement })
            .testAudio?.paused,
      ),
    )
    .toBe(true);
  expect(
    await page.evaluate(
      () =>
        (window as typeof window & { testAudio?: HTMLAudioElement }).testAudio
          ?.loop,
    ),
  ).toBe(true);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as typeof window & { testGain?: GainNode }).testGain?.gain
            .value,
      ),
    )
    .toBeCloseTo(0.55, 2);
  await expect(page.getByRole("dialog")).toHaveCount(0, { timeout: 10000 });
  await expect(page.locator(".audio-toggle")).toHaveClass(/is-playing/);
  await expect(page.locator(".audio-controls button")).toHaveCount(1);
  await page.getByRole("button", { name: "Pause Lover", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Play Lover", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Play Lover", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Pause Lover", exact: true }),
  ).toBeVisible();
});

test("countdown reaches zero at Hast Medap in IST", async ({ page }) => {
  await page.clock.install({ time: new Date("2027-01-26T10:59:58+05:30") });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Skip introduction" }).click();
  await page.clock.runFor(3000);
  await expect(page.locator(".time-number")).toHaveText([
    "00",
    "00",
    "00",
    "00",
  ]);
});

test("Gujarati persists and every guest-facing section switches in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "ગુજરાતી", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "gu");
  await expect(page.locator(".stage-sealed")).toHaveCount(1);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "ગુજરાતી", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.locator(".opening").dispatchEvent("wheel", { deltaY: 15 });
  await expect(page.locator(".stage-sealed")).toHaveCount(1);
  await page.locator(".opening").dispatchEvent("wheel", { deltaY: 34 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveText("જેમિની સંગ તેજેન્દ્ર");
  await expect(page.locator(".portrait h3")).toHaveText([
    "જેમિની સુપેડા",
    "તેજેન્દ્ર ગોર",
  ]);
  await expect(page.locator(".event-mandva li").last()).toHaveText(
    "મામેરુંસવારે ૧૧:૦૦",
  );
  await expect(page.locator(".event-card h3")).toHaveText([
    "પવિત્ર વિધિઓ",
    "હલ્દી વિધિ",
    "સંગીત સંધ્યા",
    "શુભ વિવાહ",
  ]);
  await expect(page.locator(".time-number").first()).toHaveText(/[૦-૯]+/);
  const visibleCopy = await page.locator("main,footer").allInnerTexts();
  expect(visibleCopy.join(" ").replace(/\b[JT]\b/g, "")).not.toMatch(
    /[A-Za-z]{2,}/,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.locator("#countdown").scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Jemini & Tejendra");
  expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThan(
    3,
  );
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("a blocked scroll start retries the track on the next tap", async ({
  page,
}) => {
  await page.route("**/audio/Lover.mp3", (route) =>
    route.fulfill({ contentType: "audio/wav", body: silentWave() }),
  );
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let first = true;
    HTMLMediaElement.prototype.play = function () {
      if (first) {
        first = false;
        return Promise.reject(
          new DOMException("Gesture required", "NotAllowedError"),
        );
      }
      return play.call(this);
    };
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".wax-seal")).toBeFocused();
  await page.locator(".opening").dispatchEvent("wheel", { deltaY: 22 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.locator("#invitation-title").click();
  await expect(page.locator(".audio-toggle")).toHaveClass(/is-playing/);
  await page.getByRole("button", { name: "ગુજરાતી", exact: true }).click();
  await expect(page.getByRole("button", { name: "લવર રોકો" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("keyboard, upward swipe and envelope paper each open the invitation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const trigger of ["Space", "ArrowDown", "Enter", "swipe", "paper"]) {
    await expect(page.locator(".wax-seal")).toBeFocused();
    if (trigger === "swipe") {
      await page.locator(".opening").dispatchEvent("touchstart", {
        touches: [{ identifier: 1, clientY: 300 }],
      });
      await page.locator(".opening").dispatchEvent("touchmove", {
        touches: [{ identifier: 1, clientY: 280 }],
      });
      await expect(page.locator(".stage-sealed")).toHaveCount(1);
      await page.locator(".opening").dispatchEvent("touchmove", {
        touches: [{ identifier: 1, clientY: 270 }],
      });
    } else if (trigger === "paper") {
      await page.locator(".envelope").click({ position: { x: 24, y: 240 } });
    } else {
      await page.keyboard.press(trigger);
    }
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page
      .getByRole("button", { name: "Open the invitation again" })
      .click();
  }
});

for (const path of ["/", "/short/"]) {
  const short = path === "/short/";
  test(
    "bilingual sections, links and guest greetings on " + path,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const width of [375, 1280]) {
        await page.setViewportSize({ width, height: 850 });
        for (const query of [
          "",
          width === 375 ? "?to=Patel+Family" : "?name=Patel+Family",
        ]) {
          await page.goto(path + query);
          await expect(page.locator(".wax-seal")).toBeFocused();
          await expect(page.locator(".guest-nameplate")).toHaveCount(
            query ? 1 : 0,
          );
          await page.locator(".skip-opening").click();
          await expect(page.locator(".opening")).toHaveCount(0);
          for (const code of ["en", "gu"]) {
            await page
              .locator('.language-switch [lang="' + code + '"]')
              .click();
            const gu = code === "gu";
            await expect(page.locator("html")).toHaveAttribute("lang", code);
            await expect(page.locator(".guest-welcome")).toHaveCount(
              query ? 1 : 0,
            );
            if (query)
              await expect(page.locator(".guest-welcome strong")).toHaveText(
                "Patel Family",
              );
            await expect(page.locator(".invocation")).toContainText(
              short
                ? gu
                  ? "ગણેશાય"
                  : "Ganeshaya"
                : gu
                  ? "સ્વામિનારાયણાય"
                  : "Swaminarayanaya",
            );
            await expect(page.locator(".footer-blessing")).toContainText(
              short
                ? gu
                  ? "ગણેશ"
                  : "Ganesh"
                : gu
                  ? "સ્વામિનારાયણ"
                  : "Swaminarayan",
            );
            await expect(page.locator("nav a")).toHaveCount(short ? 3 : 4);
            await expect(page.locator("nav")).toBeVisible({
              visible: width >= 768,
            });
            await expect(
              page.locator("#venue, .scroll-cue, nav a[href='#venue']"),
            ).toHaveCount(short ? 0 : 3);
            await expect(page.locator(".portrait-caption")).toHaveCount(
              short ? 0 : 2,
            );
            await expect(
              page.locator(".portrait .parent-attribution"),
            ).toHaveCount(2);
            await expect(page.locator(".event-map")).toHaveCount(4);
            await expect(page.locator(".event-card h3")).toHaveText(
              gu
                ? ["પવિત્ર વિધિઓ", "હલ્દી વિધિ", "સંગીત સંધ્યા", "શુભ વિવાહ"]
                : [
                    "Sacred Rituals",
                    "Haldi Ceremony",
                    "Sangeet Ceremony",
                    "Shubh Vivah",
                  ],
            );
            await expect(page.locator(".event-caption")).toHaveCount(
              short ? 1 : 4,
            );
            await expect(page.locator(".event-mandva li")).toHaveCount(
              short ? 0 : 4,
            );
            await expect(page.locator(".event-mandva .event-time")).toHaveText(
              gu ? "સવારે ૯:૦૦" : "9:00 AM",
            );
            await expect(page.locator(".event-vivah")).toContainText(
              gu ? "હસ્તમેળાપ" : "Wedding (Hast Melap)",
            );
            await expect(page.locator(".event-vivah")).toContainText(
              gu ? "સવારે ૧૧:૦૦" : "11:00 AM",
            );
            await expect(page.locator(".event-vivah li")).toHaveCount(
              short ? 0 : 2,
            );
            const jaan = gu ? "જાન પ્રસ્થાન" : "Wedding Jaan Start";
            await expect(page.locator(".hero-time")).toContainText(jaan);
            if (short)
              await expect(page.locator(".event-vivah")).not.toContainText(
                jaan,
              );
            await expect(
              page.locator("main > section:last-child"),
            ).toHaveAttribute("id", short ? "celebrations" : "venue");
            await expect(page.locator(".venue-card")).toHaveCount(
              short ? 0 : 2,
            );
            expect(
              await page
                .locator(".event-map")
                .evaluateAll((links) =>
                  links.map((a) => a.getAttribute("href")),
                ),
            ).toEqual([aneri, aneri, aneri, mandir]);
            expect(
              await page
                .locator('a[href^="#"]')
                .evaluateAll((links) =>
                  links.every((a) =>
                    document.getElementById(a.getAttribute("href")!.slice(1)),
                  ),
                ),
            ).toBe(true);
            await page.evaluate(() => document.fonts.ready);
            expect(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
            ).toBe(true);
          }
        }
      }
    },
  );
  for (const width of [375, 412, 1280]) {
    test(`reveal cue and uninterrupted bilingual playback on ${path} at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: width < 500 ? 812 : 900 });
      await page.addInitScript(() => {
        const timeline = {
          finished: 0,
          shown: 0,
          elapsed: 0,
          plays: 0,
          pauses: 0,
          sources: [] as string[],
        };
        Object.assign(window, { timeline });
        window.Audio = class extends Audio {
          constructor() {
            super();
            this.addEventListener("play", () => timeline.plays++);
            this.addEventListener("timeupdate", () => {
              timeline.elapsed = this.currentTime;
            });
            this.addEventListener("pause", () => timeline.pauses++);
            this.addEventListener("loadstart", () =>
              timeline.sources.push(this.src),
            );
          }
        };
        const changes = new MutationObserver(() => {
          if (
            !timeline.finished &&
            document.querySelector(".hero") &&
            !document.querySelector(".opening")
          )
            timeline.finished = performance.now();
          if (document.querySelector("button[data-explore]")) {
            timeline.shown = performance.now();
            changes.disconnect();
          }
        });
        changes.observe(document, { childList: true, subtree: true });
      });
      await page.goto(path + "?guest=Patel+Family");
      await expect(page.locator(".gate-scene, .ribbon-display")).toHaveCount(
        short ? 0 : 2,
      );
      const cue = page.locator("button[data-explore]");
      const choose = (code: string) =>
        page.locator('.language-switch [lang="' + code + '"]').click();
      await expect(page.locator(".wax-seal")).toBeFocused();
      await expect(cue).toHaveCount(0);
      if (width === 412) {
        await choose("gu");
        await page.mouse.wheel(0, 80);
      } else await page.locator(".wax-seal").click();
      await expect(
        page.locator(short ? ".stage-flap" : ".stage-parting"),
      ).toBeVisible({
        timeout: 12000,
      });
      if (short) {
        await expect(page.locator(".stage-transition")).toBeVisible();
        await expect(page.locator(".gate-scene, .ribbon-display")).toHaveCount(
          0,
        );
      }
      await expect(cue).toHaveCount(0);
      await expect(cue).toHaveCSS("opacity", "1", { timeout: 8000 });
      await expect(page.locator(".opening")).toHaveCount(0);
      await expect(page.locator(".guest-welcome strong")).toHaveText(
        "Patel Family",
      );
      for (const code of ["gu", "en", "gu", "en"]) {
        await choose(code);
        await expect(cue).toHaveText(
          code === "gu" ? "આગળ જોવા સ્ક્રોલ કરો" : "Swipe up to explore",
        );
        await expect(page.locator(".audio-toggle")).toHaveAttribute(
          "aria-pressed",
          "true",
        );
        const gap = await cue.evaluate(
          (el) =>
            document.querySelector(".audio-toggle")!.getBoundingClientRect()
              .left - el.getBoundingClientRect().right,
        );
        expect(gap).toBeGreaterThan(8);
      }
      const result = await page.evaluate(
        () =>
          (
            window as typeof window & {
              timeline: {
                finished: number;
                shown: number;
                elapsed: number;
                plays: number;
                pauses: number;
                sources: string[];
              };
            }
          ).timeline,
      );
      expect(result.shown - result.finished).toBeGreaterThanOrEqual(550);
      expect(result.elapsed).toBeGreaterThan(2);
      expect(result.plays).toBe(1);
      expect(result.pauses).toBe(0);
      expect(result.sources).toEqual([
        new URL("/audio/Lover.mp3", page.url()).href,
      ]);
      if (width === 375) await cue.click();
      else await page.mouse.wheel(0, 250);
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(35);
      await expect(cue).toHaveCount(0);
      await page.locator(".audio-toggle").click();
      await choose("gu");
      await expect(page.locator(".audio-toggle")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      await page.reload();
      await expect(cue).toHaveCount(0);
      await page.locator(".wax-seal").click();
      await expect(page.locator(".opening")).toHaveCount(0, {
        timeout: short ? 6000 : 14000,
      });
      await expect(cue).toBeVisible();
      await expect(cue).toHaveText("આગળ જોવા સ્ક્રોલ કરો");
    });
  }
}
