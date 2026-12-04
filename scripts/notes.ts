/**
 * Add notes and to-dos to the app's synced data from the command line (used by the notes chat: docs/NOTES-CHAT.md).
 *
 *   LEARNLY_SYNC_KEY=<your key> npm run notes -- list
 *   LEARNLY_SYNC_KEY=<your key> npm run notes -- add changes.json [--dry-run]
 *
 * The key is never stored. Only additions are possible; nothing is deleted or rewritten.
 */
import { readFileSync } from "node:fs";
import { codeFor, normalizeKey, pull, push } from "../src/lib/sync";
import { applyChanges, overview, type Changes } from "../src/lib/notesImport";
import type { Items } from "../src/lib/todo";

async function main() {
  const [cmd, file, ...flags] = process.argv.slice(2);
  const key = normalizeKey(process.env.LEARNLY_SYNC_KEY ?? "");
  if (!key) throw new Error("Set LEARNLY_SYNC_KEY to your sync key (the one in the app's sync screen).");
  const code = await codeFor(key);
  const remote = await pull(code);
  if (!remote) throw new Error("Nothing is synced under this key. Check the key, and that sync is on in the app.");

  if (cmd === "list") {
    console.log(overview(remote.data.items));
    return;
  }
  if (cmd === "add" && file) {
    const changes = JSON.parse(readFileSync(file, "utf8")) as Changes;
    const { items, added } = applyChanges(remote.data.items, changes);
    console.log(added.length ? `Adding:\n${added.join("\n")}` : "Nothing to add.");
    if (!added.length || flags.includes("--dry-run")) {
      if (flags.includes("--dry-run")) console.log("(dry run: nothing saved)");
      return;
    }
    // fetch again right before saving, so a change made on the phone meanwhile is not lost
    const fresh = await pull(code);
    const base = fresh ?? remote;
    const final = applyChangesOnto(base.data.items, items, remote.data.items);
    await push(code, { ...base.data, items: final });
    console.log("Saved. Open the app (or bring it to the front) to see it.");
    return;
  }
  throw new Error("Usage: npm run notes -- list | add <changes.json> [--dry-run]");
}

/** Put the items we added on top of the latest server items. */
function applyChangesOnto(latest: Items, withOurs: Items, before: Items): Items {
  const out = { ...latest };
  for (const [id, it] of Object.entries(withOurs)) if (!(id in before)) out[id] = it;
  return out;
}

main().catch((e: Error) => {
  console.error("Error: " + e.message);
  process.exit(1);
});
