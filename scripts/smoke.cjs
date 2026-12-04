/**
 * Smoke test in a real browser: the app starts, every story opens (entry page, then the story with its
 * check), the end of the deck shows, and nothing logs an error. Run after `npm run build`:  npm run smoke
 */
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const PORT = 4179;
const total = (readFileSync(path.join(ROOT, "src/data/stories.ts"), "utf8").match(/^ {4}id: "/gm) || []).length;
let failed = false;
const check = (ok, msg) => { console.log(`${ok ? "ok  " : "FAIL"}: ${msg}`); if (!ok) failed = true; };

(async () => {
  const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { cwd: ROOT, stdio: "ignore" });
  const kill = () => { try { server.kill(); } catch {} };
  process.on("exit", kill);
  try {
    for (let i = 0; i < 40; i++) { try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
    const browser = await chromium.launch();
    const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(`http://localhost:${PORT}/`);

    check((await page.locator(".left").innerText()).startsWith(`${total} new stor`), `the deck offers all ${total} stories`);
    for (let n = 1; n <= total; n++) {
      const title = await page.locator("h1.intro-title").innerText();
      const words = await page.locator(".kw").count();
      const pills = await page.locator(".intro-pill").count();
      await page.getByRole("button", { name: /To the story/ }).click();
      const paras = await page.locator(".story-text .para").count();
      const quiz = await page.locator(".quiz-q").count();
      const ok = words >= 1 && words <= 5 && pills >= 1 && pills <= 2 && paras >= 2 && quiz >= 1;
      check(ok, `story ${n}/${total} “${title}” opens (${words} words, ${pills} pills, ${paras} paragraphs, ${quiz} questions)`);
      await page.getByRole("button", { name: /Skip/ }).click();
    }
    check((await page.locator(".empty h2").innerText()).includes("seen every story"), "end of the deck is reached");

    // English words: the logo opens the section picker
    await page.locator("button.brand").click();
    await page.locator(".section-row", { hasText: "Shakespeare" }).click();
    check((await page.locator(".brand-name").innerText()) === "Shakespeare", "the logo switches to the English words");
    const word = await page.locator(".en-word").innerText();
    await page.getByRole("button", { name: "Save to vocabulary" }).click();
    check((await page.locator(".en-actions .btn").first().innerText()).trim() === "Saved", "the save button then reads “Saved”");
    await page.getByRole("button", { name: /^Next/ }).click();
    check((await page.locator(".en-word").innerText()) !== word, `a word (“${word}”) is saved and Next shows the next one`);
    await page.locator(".tab", { hasText: "Vocabulary" }).click();
    await page.getByRole("button", { name: /Quiz me/ }).click();
    await page.locator(".wq-opt").first().click();
    check(await page.locator(".wq-feedback").isVisible(), "the English quiz answers");

    // To-do & Notes
    await page.locator("button.brand").click();
    await page.locator(".section-row", { hasText: "To-do" }).click();
    await page.getByRole("textbox", { name: "New topic" }).fill("Move house #move");
    await page.getByRole("button", { name: "Add: New topic" }).click();
    await page.getByRole("button", { name: "+ Add a step" }).click();
    await page.getByRole("textbox", { name: /New step for/ }).fill("Book the van");
    await page.getByRole("button", { name: "Tomorrow" }).click();
    await page.getByRole("textbox", { name: /New step for/ }).press("Enter");
    check((await page.locator(".todo-step .date-chip").count()) === 1, "a step is added with a quick date");
    await page.getByText("Book the van").click();
    await page.getByRole("textbox", { name: "Note for Book the van" }).fill("Van rental €89 a day");
    await page.getByRole("button", { name: "Add: Note for Book the van" }).click();
    await page.getByRole("button", { name: "Done", exact: true }).click();
    check((await page.locator(".todo-step .todo-note").innerText()).includes("€89"), "a note added to a step shows under it");
    await page.getByRole("checkbox", { name: "Done: Book the van" }).click();
    check((await page.locator(".todo-card").count()) === 0, "a topic whose steps are all done moves out of view");
    await page.getByText("Show done").click();
    check((await page.locator(".todo-card").count()) === 1, "Show done brings it back");
    await page.locator(".tab", { hasText: "Notes" }).click();
    check((await page.locator(".note-row .note-link").innerText()).includes("Book the van"), "the step's note is in Notes, with its link");
    await page.getByRole("textbox", { name: "New note" }).fill("Mont Blanc 4,806 m");
    await page.getByRole("button", { name: "Add: New note" }).click();
    check((await page.locator(".note-row strong").first().innerText()) === "4,806 m", "a note is added, with its value in bold");
    const before = await page.locator(".note-row").count();
    await page.locator(".note-row", { hasText: "Mont Blanc" }).locator(".note-archive").click();
    check((await page.locator(".note-row").count()) === before - 1, "a note moves to the archive");
    await page.locator(".archive-btn").click();
    check((await page.locator(".note-row").innerText()).includes("Mont Blanc"), "the archive shows it");
    check((await page.locator(".note-row .star").count()) === 0, "an archived note has no star");
    await page.locator(".archive-btn").click();
    await page.locator(".note-row").first().locator(".star").click();
    await page.locator(".note-star-filter").click();
    check((await page.locator(".note-row").count()) === 1, "the star filter shows only the highlighted note");
    await page.locator(".note-row").first().locator(".note-archive").click();
    await page.locator(".archive-btn").click();
    await page.locator(".note-row").first().locator(".note-archive").click(); // bring it back
    await page.locator(".archive-btn").click();
    check((await page.locator(".note-row").count()) === 0, "archiving took the highlight away");
    await page.locator(".note-star-filter").click();
    const count = await page.locator(".note-row").count();
    await page.locator(".note-row").first().locator(".note-delete").click();
    check((await page.locator(".note-row").count()) === count, "one tap on delete only asks");
    await page.locator(".note-row").first().locator(".note-delete").click();
    check((await page.locator(".note-row").count()) === count - 1, "a second tap deletes the note");
    await page.locator("button.brand").click();
    await page.locator(".section-row", { hasText: "Dutch class" }).click();
    check((await page.locator(".brand-name").innerText()).includes("Dutch Class"), "back to the Dutch class");
    check(errors.length === 0, "no console or page errors" + (errors.length ? ": " + JSON.stringify(errors) : ""));
    await browser.close();
  } finally {
    kill();
  }
  process.exit(failed ? 1 : 0);
})();
