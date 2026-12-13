import { test, expect } from "@playwright/test";

const site = "https://pekmen.net";
const locales = ["en", "tr", "de"];
const localized = (lang, path) => (lang === "en" ? "" : "/" + lang) + path;

test.beforeEach(async ({ context, baseURL }) => {
  // No external requests or actual API calls, even if a form endpoint changes.
  await context.route("**/*", route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== baseURL || req.method() !== "GET" || url.pathname.startsWith("/api/")) {
      return route.abort();
    }
    return route.continue();
  });
});

for (const [index, lang] of locales.entries()) {
  const path = suffix => localized(lang, suffix);

  test(lang + " desktop navigation and language switch", async ({ page }) => {
    await page.goto(path("/"));
    for (const section of ["projects", "blog", "about", "contact"]) {
      const target = path("/" + section + "/");
      const link = page.locator('.site-nav a[href="' + target + '"]');
      await link.click();
      await expect(page).toHaveURL(target);
      await expect(link).toHaveAttribute("aria-current", "page");
    }
    const next = locales[(index + 1) % locales.length];
    await page.locator('header a[hreflang="' + next + '"]').click();
    await expect(page).toHaveURL(localized(next, "/contact/"));
    await expect(page.locator("html")).toHaveAttribute("lang", next);
  });

  test(lang + " mobile menu and keyboard focus", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path("/"));
    const toggle = page.locator("[data-menu-toggle]");
    const projects = page.locator('[data-menu] a[href="' + path("/projects/") + '"]');
    await toggle.press("Enter");
    await expect(projects).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await projects.click();
    await expect(page).toHaveURL(path("/projects/"));
    await toggle.click();
    await page.setViewportSize({ width: 1024, height: 844 });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("header .brand")).toBeFocused();
  });

  test(lang + " contact validation and simulated delivery", async ({ page }) => {
    let sent;
    await page.route("**/api/contact", route => {
      sent = route.request().postDataJSON();
      return route.fulfill({ json: { ok: true } });
    });
    await page.goto(path("/contact/"));
    const form = page.locator("[data-contact-form]");
    const submit = form.locator("[data-form-submit]");
    await submit.click();
    await expect(form.locator('[name="name"]')).toBeFocused();
    await form.locator('[name="name"]').fill("Browser Test");
    await form.locator('[name="message"]').fill("Local regression test");
    const email = form.locator('[name="email"]');
    await email.fill("invalid");
    await submit.click();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    expect(sent).toBeUndefined();
    await email.fill("test@example.invalid");
    await submit.click();
    await expect(form.locator("[data-form-status]")).toHaveAttribute("data-state", "success");
    expect(sent).toMatchObject({ name: "Browser Test", email: "test@example.invalid", message: "Local regression test" });
    await expect(email).toHaveValue("");
  });

  test(lang + " booking selection and validation without a calendar", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.clock.setFixedTime(new Date("2030-04-08T08:00:00Z"));
    await page.goto(path("/contact/"));
    await page.locator('main a[href="' + path("/appointment/") + '"]').click();
    await expect(page.locator("[data-scheduler]")).toHaveAttribute("data-endpoint", "");
    await page.locator("[data-slots] button").first().click();
    const form = page.locator("[data-booking-form]");
    await expect(form).toBeVisible();
    await form.locator("[data-booking-submit]").click();
    await expect(form.locator('[name="name"]')).toBeFocused();
    await form.locator('[name="name"]').fill("Browser Test");
    await form.locator('[name="email"]').fill("invalid");
    await form.locator("[data-booking-submit]").click();
    await expect(form.locator('[name="email"]')).toHaveAttribute("aria-invalid", "true");
  });
}

for (const width of [320, 390, 1440]) {
  test("sitemap pages and layout at " + width + "px", async ({ page, request }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 844 });
    const sitemap = await request.get("/sitemap-index.xml", { maxRedirects: 0 });
    expect(sitemap.status()).toBe(200);
    const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
    const paths = new Set(urls.map(url => url.pathname));
    expect(paths.size).toBe(urls.length);
    for (const required of ["/", "/about/", "/contact/", "/appointment/", "/projects/", "/blog/"]) {
      expect(paths.has(required)).toBe(true);
    }
    for (const url of urls) {
      expect(url.origin).toBe(site);
      const route = url.pathname;
      const lang = route.match(/^\/(tr|de)\//)?.[1] ?? "en";
      const neutral = route.replace(/^\/(tr|de)\//, "/");
      await test.step(route, async () => {
        const res = await page.goto(route);
        expect(res.status()).toBe(200);
        await expect(page).toHaveURL(route);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator("h1")).toHaveCount(1);
        if (width === 1440) {
          await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + route);
          const alternates = page.locator('link[rel="alternate"][hreflang]');
          await expect(alternates).toHaveCount(4);
          for (const code of [...locales, "x-default"]) {
            const target = localized(code === "x-default" ? "en" : code, neutral);
            expect(paths.has(target)).toBe(true);
            await expect(page.locator('link[hreflang="' + code + '"]')).toHaveAttribute("href", site + target);
          }
        }
        const layout = await page.evaluate(async () => {
          await document.fonts.ready;
          const doc = document.documentElement;
          const links = [...document.querySelectorAll(".hero__actions a, .hero__panel-links a")];
          return { overflow: doc.scrollWidth - doc.clientWidth, heights: links.map(a => a.offsetHeight) };
        });
        expect(layout.overflow).toBeLessThanOrEqual(0);
        if (width < 400 && neutral === "/") {
          expect(layout.heights.length).toBeGreaterThan(0);
          expect(Math.min(...layout.heights)).toBeGreaterThanOrEqual(44);
        }
      });
    }
  });
}
