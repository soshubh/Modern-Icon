import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { readdirSync } from "node:fs";

const baseURL = process.env.BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ baseURL });
  await page.addInitScript(() => {
    let value;
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async text => { value = text; },
      readText: async () => value,
    } });
  });
  page.setDefaultTimeout(8000);
  await page.goto("/");
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" && /hydrat/i.test(message.text())) errors.push(message.text());
  });
  const nav = page.getByRole("group", { name: "Animated navigation example" });
  const saved = nav.getByRole("button", { name: "Bookmark" });
  await saved.press("Space");
  assert.equal(await saved.getAttribute("aria-pressed"), "true");
  assert.equal(await saved.locator("svg").getAttribute("stroke-width"), "1.5");
  await nav.getByRole("button", { name: "Bell" }).press("Enter");
  assert.equal(await saved.locator("svg").getAttribute("data-active"), "false");
  assert.equal(await nav.locator('[aria-pressed="true"]').count(), 1);
  const search = page.getByLabel("Search icons");
  const catalog = page.locator("#library button[title]");
  assert.ok(await catalog.count() >= 100);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await catalog.evaluateAll(buttons => {
    for (const button of buttons) {
      button.addEventListener("animationend", () => {
        button.dataset.completed = "true";
      }, { once: true });
    }
  });
  await page.getByRole("button", { name: "Click", exact: true }).click();
  // Compare the actual movement, so renaming a repeated effect cannot hide it.
  const motions = await catalog.evaluateAll(buttons => buttons.map(button => {
    const frames = button.getAnimations({ subtree: true })
      .filter(animation => animation instanceof CSSAnimation)
      .map(animation => animation.effect.getKeyframes().map(frame =>
        [frame.computedOffset, frame.transform, frame.opacity]));
    return [button.title, JSON.stringify(frames)];
  }));
  const signatures = new Map();
  for (const [name, frames] of motions) {
    assert.notEqual(frames, "[]", name);
    assert.ok(!signatures.has(frames), name + " repeats " + signatures.get(frames));
    signatures.set(frames, name);
  }
  await page.waitForFunction(() =>
    !document.querySelector('#library button[title]:not([data-completed])'),
    null, { timeout: 5000 });
  await page.getByRole("button", { name: "Live", exact: true }).click();
  const totalIcons = await catalog.count();
  for (const [query, expected] of [
    ["haert", "Heart"], ["bookmrk", "Bookmark"], ["LOVE", "Heart"],
    ["save for later", "Bookmark"], ["go back", "ArrowLeft"],
    ["credit-card", "CreditCard"], ["credti card", "CreditCard"],
  ]) {
    await search.fill(query);
    assert.equal(await catalog.first().innerText(), expected, query);
  }
  await search.fill("payment");
  assert.deepEqual(await catalog.allTextContents(), ["Wallet", "CreditCard", "Contactless"]);
  await page.getByRole("button", { name: "Clear search" }).click();
  assert.equal(await catalog.count(), totalIcons);
  await search.fill("social");
  assert.deepEqual(await catalog.allTextContents(), [
    "Instagram", "YouTube", "WhatsApp", "Facebook", "LinkedIn",
    "X", "TikTok", "Telegram", "Pinterest", "Messenger",
    "Bluesky", "Mastodon", "Reddit", "Snapchat", "Threads", "Tumblr", "VK", "Weibo",
  ]);
  await search.fill("X");
  assert.equal(await catalog.first().innerText(), "X");
  await search.fill("twitter");
  assert.equal(await catalog.first().innerText(), "X");
  await search.fill("Life");
  await page.locator("#library button[title=Heart]").waitFor();
  assert.deepEqual(await catalog.allTextContents(), ["Heart"]);
  await search.fill("Buoy");
  assert.equal(await catalog.first().innerText(), "Buoy");
  await search.fill("not-a-real-icon");
  await page.getByText(/No icons found/).waitFor();
  await search.clear();
  const inspector = page.getByRole("complementary", { name: "Icon preview" });
  await page.locator("#library button[title=Camera]").click();
  await inspector.getByRole("heading", { name: "Camera" }).waitFor();
  await inspector.getByRole("button", { name: "Filled" }).click();
  await inspector.getByRole("slider").press("ArrowRight");
  const action = inspector.getByLabel("Export action");
  const format = inspector.getByLabel("Export format");
  const exportButton = inspector.getByRole("button", { name: /^(Copy|Download)$/ });
  const copyAs = async value => {
    await format.selectOption(value);
    await exportButton.click();
    await inspector.getByRole("button", { name: "Copied" }).waitFor();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    await exportButton.waitFor();
    return text;
  };
  const svgCopy = await copyAs("svg");
  assert.match(svgCopy, /stroke-width="1.5"/);
  assert.match(svgCopy, /stroke="#C8F560"/);
  assert.match(svgCopy, /<mask/);
  const tsx = await copyAs("tsx");
  assert.match(tsx, /export function CameraIcon\(/);
  assert.match(tsx, /strokeWidth="1.5"/);
  assert.doesNotMatch(tsx, / [a-z]+-[a-z]+=/);
  assert.match(await copyAs("react"), /<Camera variant="filled" size=\{24\} strokeWidth=\{1.5\} color="#C8F560" \/>/);
  assert.match(await copyAs("prompt"), /Modern Icon "Camera"/);
  const look = inspector.getByLabel("Preview state");
  const preview = inspector.getByRole("button", { name: "Interact with Camera" }).locator("svg.mi");
  await look.selectOption("loading");
  assert.equal(await preview.getAttribute("data-status"), "loading");
  assert.match(await copyAs("react"), /status="loading" \/>/);
  await look.selectOption("disabled");
  assert.equal(await preview.getAttribute("data-disabled"), "true");
  await inspector.getByRole("button", { name: "Interact with Camera" }).hover();
  assert.equal(await preview.getAttribute("data-s"), "idle");
  assert.match(await copyAs("react"), / disabled \/>/);
  await look.selectOption("default");
  await action.selectOption("download");
  for (const [type, name] of [["svg", "camera-filled.svg"], ["tsx", "CameraIcon.tsx"], ["png", "camera-filled-256.png"]]) {
    await format.selectOption(type);
    const saved = page.waitForEvent("download");
    await exportButton.click();
    assert.equal((await saved).suggestedFilename(), name);
  }
  await inspector.getByLabel(/Resolution multiplier/).fill("8");
  const large = page.waitForEvent("download");
  await exportButton.click();
  assert.equal((await large).suggestedFilename(), "camera-filled-512.png");
  await action.selectOption("copy");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator("#library button[title=Moon]").click();
  await inspector.getByRole("heading", { name: "Moon" }).waitFor();
  await inspector.getByText("Back to icons").click();
  assert.equal(await page.locator(":focus").getAttribute("title"), "Moon");
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.getByRole("link", { name: "Iconography" }).click();
  await page.getByRole("heading", { name: "Iconography" }).waitFor();
  await page.reload();
  const buttonNamed = name => page.getByRole("button", { name, exact: true });
  const camera = buttonNamed("Animate Camera");
  const grid = camera.locator("svg:not(.mi)");
  const gridOpacity = () => grid.evaluate(element => getComputedStyle(element).opacity);
  assert.equal(await buttonNamed("Grid").count(), 0);
  await page.mouse.move(0, 0);
  assert.equal(await gridOpacity(), "1");
  await camera.hover();
  assert.equal(await gridOpacity(), "1");
  await camera.click();
  assert.equal(await camera.locator("svg.mi").getAttribute("data-s"), "click");
  assert.equal(await gridOpacity(), "1");
  await buttonNamed("Filled").click();
  assert.equal(await buttonNamed("Animate Camera").locator("mask").count(), 1);
  assert.equal(await page.getByRole("slider").inputValue(), "1.25");
  assert.equal(await camera.locator("svg.mi").getAttribute("stroke-width"), "1.25");
  await page.getByRole("slider").press("ArrowRight");
  assert.equal(await buttonNamed("Animate Camera").locator("svg.mi").getAttribute("stroke-width"), "1.5");
  const picker = page.getByRole("group", { name: "Choose an icon" });
  const next = buttonNamed("Next icons");
  const previous = buttonNamed("Previous icons");
  const seen = new Set();
  const pickerHeight = (await picker.boundingBox()).height;
  assert.equal(await previous.count(), 0);
  while (true) {
    assert.equal((await picker.boundingBox()).height, pickerHeight);
    for (const choice of await picker.locator("button[aria-pressed]").all()) {
      const slug = await choice.getAttribute("aria-label");
      assert.ok(!seen.has(slug));
      seen.add(slug);
      const glyph = choice.locator("svg.mi");
      await choice.hover();
      assert.equal(await glyph.getAttribute("data-s"), "hover");
      await page.mouse.down();
      assert.equal(await glyph.getAttribute("data-s"), "press");
      await page.mouse.up();
      assert.equal(await glyph.getAttribute("data-s"), "click");
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      const name = await choice.getAttribute("aria-label");
      assert.ok(await page.getByRole("heading", { name, level: 2, exact: true }).isVisible());
      const caption = page.locator('section[aria-label="Icon construction"] [aria-live]');
      const tags = caption.locator("p");
      assert.equal(await tags.evaluate(el => getComputedStyle(el).textAlign), "right");
      const terms = await tags.innerText();
      assert.match(terms, /, /);
      assert.equal(await caption.evaluate(el => getComputedStyle(el).textAlign), "left");
      if (name === "Heart") assert.match(terms, /life/);
      if (name === "Download") assert.match(terms, /save, export, arrow/);
      const preview = buttonNamed("Animate " + name);
      assert.ok(await preview.isVisible());
      const examples = page.getByRole("group", { name: name + " examples", exact: true });
      const shape = svg => svg.evaluate(node => Array.from(node.querySelectorAll(":scope > g :is(path,rect,circle,line)"),
        part => [part.outerHTML, node.getAttribute("stroke-width")]));
      const expected = await shape(preview.locator("svg.mi"));
      assert.ok(expected.length);
      const figures = examples.locator("figure svg.mi");
      assert.equal(await figures.count(), 12);
      for (const index of [0, 1, 2, 3, 6, 10, 11]) {
        assert.deepEqual(await shape(figures.nth(index)), expected);
      }
      assert.equal(await examples.locator("figure[aria-current=true]").innerText(), "1.50");
      assert.ok(await examples.getByRole("button", { name: new RegExp("^" + name + " ") }).isVisible());
    }
    if (!(await next.count())) break;
    assert.equal(await picker.locator("button").last().getAttribute("aria-label"), "Next icons");
    const selected = await picker.locator('[aria-pressed="true"]').getAttribute("aria-label");
    await next.click();
    assert.equal(await picker.locator("button").first().getAttribute("aria-label"), "Previous icons");
    assert.ok(await buttonNamed("Animate " + selected).isVisible());
  }
  assert.equal(seen.size, readdirSync("library/dist/icons").filter(file => file.endsWith(".js")).length);
  while (await previous.count()) await previous.press("Enter");
  assert.equal(await picker.locator("button").first().getAttribute("aria-label"), "Heart");
  await picker.getByRole("button", { name: "Camera", exact: true }).click();
  await buttonNamed("Animate Camera").press("Enter");
  assert.equal(await buttonNamed("Animate Camera").locator("svg.mi").getAttribute("data-s"), "click");
  for (const name of ["Liquid", "Bloom", "Sweep"]) {
    const example = page.getByRole("button", { name: new RegExp(name, "i") });
    await example.click();
    assert.equal(await example.locator("svg").getAttribute("data-active"), "true");
  }
  assert.equal(await page.getByRole("link", { name: "View design standards" }).count(), 0);
  const intro = page.locator("#iconography-introduction");
  assert.ok(await intro.isHidden());
  await buttonNamed("Read more").click();
  await intro.waitFor();
  const styles = await intro.evaluate(section =>
    Array.from(section.parentElement.querySelectorAll("p"), paragraph => {
      const { fontFamily, fontSize, fontWeight, lineHeight, color } = getComputedStyle(paragraph);
      return [fontFamily, fontSize, fontWeight, lineHeight, color].join("|");
    }));
  assert.equal(new Set(styles).size, 1);
  await buttonNamed("Show less").click();
  await intro.waitFor({ state: "hidden" });
  const standards = page.getByRole("table", { name: "How to create a consistent icon set" });
  assert.equal(await standards.getByRole("rowheader").count(), 11);
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 812 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.ok(await standards.evaluate(table => table.scrollWidth <= table.clientWidth));
  }
  const guides = standards.getByRole("button");
  const previewCaption = page.locator("#guide-preview figcaption");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.mouse.move(0, 0);
  await standards.evaluate(table => table.scrollIntoView({ block: "center" }));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const captionTitle = previewCaption.locator("span").first();
  await page.locator('#guide-preview figcaption[aria-live="off"]').waitFor();
  const firstTitle = await captionTitle.innerText();
  await page.waitForFunction(title => document.querySelector("#guide-preview figcaption span").innerText !== title, firstTitle);
  const previewBounds = await page.locator("#guide-preview").boundingBox();
  const listBounds = await standards.boundingBox();
  assert.ok(Math.abs(previewBounds.y + previewBounds.height / 2 - listBounds.y - listBounds.height / 2) < 1);
  await guides.first().hover();
  await page.waitForTimeout(1150);
  assert.equal(await captionTitle.innerText(), await guides.first().innerText());
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const guide of await guides.all()) {
    await guide.hover();
    assert.equal(await previewCaption.locator("span").first().innerText(), await guide.innerText());
  }
  const circle = buttonNamed("Circular keylines");
  await circle.click();
  await page.mouse.move(0, 0);
  assert.equal(await circle.getAttribute("aria-pressed"), "true");
  const opacity = id => page.locator(`#guide-preview [data-guide="${id}"]`).evaluate(el => Number(getComputedStyle(el).opacity));
  assert.equal(await opacity("circle"), 1);
  assert.ok(await opacity("boxes") < 0.25);
  await page.keyboard.press("Tab");
  assert.equal(await opacity("boxes"), 1);
  assert.ok(await opacity("circle") < 0.25);
  await page.keyboard.press("Escape");
  assert.equal(await previewCaption.locator("span").first().innerText(), "Construction guides");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const walkthrough = page.locator('section[aria-labelledby="process-title"] ol');
  await walkthrough.evaluate(list => list.scrollIntoView({ behavior: "instant", block: "center" }));
  const activeStep = walkthrough.locator('[aria-current="step"] h3');
  for (const title of ["Draw the shape", "Define the fill", "Set the pivot", "Test in context", "Draw the shape"]) {
    await activeStep.filter({ hasText: title }).waitFor({ timeout: 3000 });
  }
  const pivot = buttonNamed("Rotate clock hands");
  await pivot.click();
  assert.equal(await pivot.locator("svg.mi").getAttribute("data-s"), "click");
  const reminder = buttonNamed("Reminder");
  await reminder.press("Space");
  assert.equal(await reminder.getAttribute("aria-pressed"), "true");
  await reminder.click();
  assert.equal(await reminder.getAttribute("aria-pressed"), "false");
  await activeStep.filter({ hasText: "Define the fill" }).waitFor({ timeout: 3000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await activeStep.waitFor({ state: "hidden" });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await activeStep.waitFor();
  assert.deepEqual(errors, []);
  await page.goto("/");
  const aiCopy = page.getByRole("button", { name: "Copy for AI" });
  await aiCopy.hover();
  assert.equal(await aiCopy.locator("svg.mi").getAttribute("data-s"), "hover");
  await aiCopy.press("Space");
  await page.getByRole("button", { name: "Copied", exact: true }).locator('svg.mi[data-s="click"]').waitFor();
  const aiClipboard = await page.evaluate(() => navigator.clipboard.readText());
  const aiResponse = await page.request.get("/ai.txt");
  assert.equal(aiClipboard, await aiResponse.text());
  const machineLink = page.getByRole("link", { name: /^machine$/i });
  assert.equal(await machineLink.getAttribute("href"), "/ai.txt");
  assert.equal(await machineLink.getAttribute("target"), "_blank");
  const [machineTab] = await Promise.all([page.waitForEvent("popup"), machineLink.click()]);
  await machineTab.waitForLoadState();
  assert.match(await machineTab.locator("body").innerText(), /# Modern Icon/);
  await machineTab.close();
  await page.goto("/documentation");
  const response = await page.request.get("/ai.txt");
  assert.equal(response.status(), 200);
  assert.match(response.headers()["content-type"], /text\/plain/);
  const full = await response.text();
  assert.ok(full.includes("Project architecture"));
  assert.ok(full.includes("Native integration examples"));
  assert.ok(full.includes("Available icons"));
  const installs = await page.locator("#install code, #mobile code").allTextContents();
  assert.equal(new Set(installs).size, 8);
  for (const install of installs) assert.ok(full.includes(install), install);
  await page.goto("/");
  const platforms = page.getByRole("button", { name: /Choose installation platform/ });
  await platforms.click();
  const options = page.getByRole("listbox", { name: "Platform" }).getByRole("option");
  assert.equal(await options.count(), installs.length);
  for (let index = 0; index < installs.length; index++) {
    if (index) await platforms.click();
    await options.nth(index).click();
    const snippet = await page.locator("code[aria-live]").innerText();
    assert.ok(installs.includes(snippet), snippet);
    const installCopy = page.locator('button[aria-label="Copy install command"], button[aria-label$="setup snippet"]');
    await installCopy.click();
    assert.equal(await installCopy.locator("svg.mi").getAttribute("data-s"), "click");
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), snippet);
  }
  await page.goto("/documentation");
  const commands = full.match(/^npm install modern-icon(?:-[a-z]+)?$/gm);
  assert.equal(new Set(commands).size, 4);
  for (const command of commands) {
    const name = command.slice("npm install ".length);
    const link = page.locator("#install a").filter({ has: page.getByText(command, { exact: true }) });
    assert.equal(await link.getAttribute("href"), "https://www.npmjs.com/package/" + name);
  }
  await page.setViewportSize({width: 375, height: 812});
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.route("**/example.html", route => route.fulfill({
    contentType: "text/html",
    body: '<button><modern-icon name="heart"></modern-icon></button><script type="module" src="/modern-icon.js"></script>',
  }));
  await page.goto("/example.html");
  const button = page.locator("button");
  const svg = button.locator("svg");
  await svg.waitFor();
  await button.hover();
  assert.equal(await svg.getAttribute("data-s"), "hover");
  await page.mouse.down();
  assert.equal(await svg.getAttribute("data-s"), "press");
  await page.mouse.up();
  assert.equal(await svg.getAttribute("data-s"), "click");
  assert.equal(await svg.locator("g").first().evaluate(g => getComputedStyle(g).animationName), "mi-beat");
  await page.waitForFunction(() => document.querySelector("modern-icon").shadowRoot.querySelector("svg").dataset.s === "hover");
  await button.focus();
  await page.keyboard.down("Space");
  assert.equal(await svg.getAttribute("data-s"), "press");
  await page.keyboard.up("Space");
  assert.equal(await svg.getAttribute("data-s"), "click");
  const tile = page.locator("modern-icon");
  await tile.evaluate(icon => {
    icon.setAttribute("name", "grid");
    icon.setAttribute("state", "idle");
    icon.setAttribute("active", "false");
  });
  const levels = svg.locator(".mi-liquid");
  const transforms = () => levels.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transform));
  const empty = await transforms();
  assert.equal(empty.length, 4);
  await tile.evaluate(icon => {
    icon.setAttribute("active", "true");
    icon.setAttribute("state", "click");
  });
  assert.deepEqual(await levels.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transitionDelay)),
    ["0.06s", "0.11s", "0.16s", "0.21s"]);
  assert.match(await svg.locator("g").first().evaluate(g => getComputedStyle(g).animationName), /mi-select/);
  await page.waitForTimeout(150);
  await tile.evaluate(icon => icon.setAttribute("active", "false"));
  assert.deepEqual(await levels.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transitionDelay)),
    ["0.054s", "0.036s", "0.018s", "0s"]);
  await page.waitForTimeout(300);
  assert.deepEqual(await transforms(), empty);
  await tile.evaluate(icon => icon.setAttribute("active", "true"));
  await page.waitForTimeout(700);
  assert.deepEqual(await transforms(), Array(4).fill("none"));
  await tile.evaluate(icon => {
    icon.removeAttribute("active");
    icon.setAttribute("name", "heart");
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await svg.locator("g").first().evaluate(g => getComputedStyle(g).animationName), "none");
  await tile.evaluate(icon => icon.setAttribute("state", "press"));
  assert.equal(await svg.locator("g").first().evaluate(g => getComputedStyle(g).transform), "none");
  const names = readdirSync("library/dist/icons").filter(f => f.endsWith(".js")).map(f => f.slice(0,-3));
  await page.evaluate(names => {
    const icon = document.querySelector("modern-icon");
    icon.setAttribute("size", "32");
    icon.setAttribute("state", "idle");
    for (const name of names) {
      icon.setAttribute("name", name);
      for (const variant of ["outline", "filled"]) {
        icon.setAttribute("variant", variant);
        for (let width = 1; width <= 2.5; width += 0.25) {
          icon.setAttribute("stroke-width", String(width));
          const drawing = icon.shadowRoot.querySelector('svg[width="32"]');
          const shapes = drawing.querySelectorAll(":scope > g .mi-part:not(.mi-fx) > :is(path,circle,rect,line)");
          if (!shapes.length) throw Error(name);
          // getBBox omits the stroke. Round joins and caps extend by at most half its width.
          const bounds = Array.from(shapes, shape => {
            let { x, y, width: w, height: h } = shape.getBBox();
            const matrix = shape.transform.baseVal.consolidate()?.matrix;
            if (matrix) {
              const corners = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => new DOMPoint(px, py).matrixTransform(matrix));
              const xs = corners.map(c => c.x), ys = corners.map(c => c.y);
              x = Math.min(...xs); y = Math.min(...ys); w = Math.max(...xs) - x; h = Math.max(...ys) - y;
            }
            const style = getComputedStyle(shape);
            const pad = style.stroke === "none" ? 0 : parseFloat(style.strokeWidth) / 2;
            const margin = Math.min(x, y, 24 - x - w, 24 - y - h) - pad;
            if (margin < 2 - 0.001) throw Error(`${name} ${variant} at ${width} has margin ${margin}`);
            return { top: y - pad, bottom: y + h + pad };
          });
          if (name === "bell" || name === "user") {
            const gap = bounds[1].top - bounds[0].bottom;
            if (gap < 0.75 - 0.001) throw Error(`${name} ${variant} at ${width} has gap ${gap}`);
          }
        }
      }
    }
  }, names);
  console.log("Verified design standards, margins, AI copy, downloads, responsive layout and interactions for", names.length, "icons.");
} finally {
  await browser.close();
}
