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
