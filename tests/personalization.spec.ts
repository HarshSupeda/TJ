import { test, expect } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`guest names and localized navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [query, expected] of [
      ["", ""],
      ["?guest=Patel+Family", "Patel Family"],
      ["?guest=પટેલ+પરિવાર", "પટેલ પરિવાર"],
      ["?to=Rameshbhai+%26+Family", "Rameshbhai & Family"],
      ["?name=%3Cb%3EShah%3C%2Fb%3E+++Family", "Shah Family"],
    ]) {
      await page.goto("/" + query);
      const plate = page.locator(".guest-nameplate");
      if (expected) await expect(plate.locator("em")).toHaveText(expected);
      else await expect(plate).toHaveCount(0);
      await page.locator(".skip-opening").click();
      if (expected)
        await expect(page.locator(".guest-welcome strong")).toHaveText(
          expected,
        );
      else await expect(page.locator(".guest-welcome")).toHaveCount(0);
      await page.locator('.language-switch [lang="gu"]').click();
      if (expected)
        await expect(page.locator(".guest-welcome")).toContainText(
          "પ્રિય " + expected,
        );
      if (width >= 768)
        await expect(page.locator("nav a").first()).toHaveCSS(
          "font-size",
          "15px",
        );
      else await expect(page.locator("nav")).toBeHidden();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator(".event-mandva h3")).toHaveText("પવિત્ર વિધિઓ");
      await expect(page.locator(".event-mandva .event-time")).toHaveText(
        "સવારે ૯:૦૦",
      );
    }
  });
}
test("actual localized recordings switch through one player and respect pause", async ({
  page,
  request,
}) => {
  for (const file of ["AngelBaby.mp3", "saibo.mp3"]) {
    const res = await request.get("/audio/" + file);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/audio/);
  }
  await page.addInitScript(() => {
    const elements: HTMLAudioElement[] = [];
    Object.assign(window, { weddingTestMedia: elements });
    window.Audio = class extends Audio {
      constructor(src?: string) {
        super(src);
        elements.push(this);
      }
    };
  });
  const media = () =>
    page.evaluate(() => {
      const elements = (
        window as unknown as Window & { weddingTestMedia: HTMLAudioElement[] }
      ).weddingTestMedia;
      return {
        count: elements.length,
        track: elements[0]?.currentSrc.split("/").pop(),
        playing: !!elements[0] && !elements[0].paused,
      };
    });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const choose = (lang: string) =>
    page.locator('.language-switch [lang="' + lang + '"]').click();
  await choose("gu");
  expect((await media()).count).toBe(0);
  await page.locator(".wax-seal").click();
  await expect
    .poll(media)
    .toEqual({ count: 1, track: "saibo.mp3", playing: true });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  for (const lang of ["en", "gu", "en", "gu", "en"]) await choose(lang);
  await expect
    .poll(media)
    .toEqual({ count: 1, track: "AngelBaby.mp3", playing: true });
  await page.locator(".audio-toggle").click();
  await choose("gu");
  await expect(page.locator(".audio-toggle")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  expect((await media()).playing).toBe(false);
  await page.locator(".audio-toggle").click();
  await expect
    .poll(media)
    .toEqual({ count: 1, track: "saibo.mp3", playing: true });
});
