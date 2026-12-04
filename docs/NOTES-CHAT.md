# Notes chat: turning screenshots and messages into notes and to-dos

This chat adds things to the owner's **To-do & Notes** section of the app (not the Dutch stories). The owner sends a
screenshot or a message; you turn it into notes and/or to-dos in the app's format and save them to the owner's synced
data. The app shows them the next time it opens or comes to the front.

## The sync key
The owner gives the sync key in the chat (or it is set as `LEARNLY_SYNC_KEY` in the environment). **Never write the key
into a file, a commit, a note or a message.** The repository is public. Pass it only as an environment variable on the
command itself: `LEARNLY_SYNC_KEY='…' npm run notes -- …`. If you have no key, ask for it.

## Every time
1. Make sure the project is installed (`npm ci` if `node_modules` is missing).
2. `LEARNLY_SYNC_KEY='…' npm run notes -- list` to see the open topics, steps and latest notes (to link correctly and
   avoid duplicates).
3. Read the screenshot carefully. Write the changes as JSON in your scratchpad (never in the repository), for example:
   ```json
   {
     "notes": [
       { "text": "ASML closed at €612.40 #stock", "date": "2026-12-04" },
       { "text": "Vodafone customer no. 88-1234; notice period 1 month", "link": "Vodafone cancel" }
     ],
     "topics": [
       { "text": "Tax return", "date": "2027-03-01", "steps": [{ "text": "Collect receipts" }, { "text": "File online", "date": "2027-02-20" }] }
     ],
     "steps": [{ "topic": "Closing Germany", "text": "Deregister address", "date": "2026-12-20" }]
   }
   ```
4. `LEARNLY_SYNC_KEY='…' npm run notes -- add <file> --dry-run`, check the output, then run it again without `--dry-run`.
5. Reply in a few lines with exactly what was added (the output of the command), so the owner can check it.

## How to write a good note
- **One fact per note, short and complete**: what, the number with its unit or currency, and context.
  `ASML closed at €612.40 (Euronext, 4 Dec 2026) #stock`, `Mont Blanc: 4,806 m #travel`.
- Write values the way the app makes them bold: a currency sign or unit next to the number (€612.40, $85.10, 4,806 m,
  12 kg, 3.5%).
- **Date**: the date the fact is about (the screenshot’s date when it shows one), otherwise leave it out (today, in
  Amsterdam time; set `TZ` on the command if the owner is elsewhere).
  Dates are `YYYY-MM-DD`.
- **Tags** (optional): reuse tags the owner already uses (see `list`); add one only when it clearly groups things
  (#stock, #travel). Lowercase, no spaces.
- **Link** a note to a topic or step when it clearly belongs to it (`"link"`: its text, a unique part of it, or its id
  from `list`). If two match, the command refuses: use the id.
- Several values in one screenshot (for example a portfolio): one note per item unless the owner asks for one summary.
- Copy numbers exactly. If something in the screenshot is unreadable or uncertain, say so instead of guessing.

## To-dos
- A **topic** is the goal ("Closing Germany"); **steps** are the actions ("Vodafone cancel"). Dates are follow-up dates.
- Add a step to an existing topic with `"steps"`, not a new topic with the same name.

## Limits
- The command only **adds**. It never deletes, ticks or edits. If the owner asks for that, tell them to do it in the
  app (tap the item), or ask before building anything new.
- Only to-dos and notes. Never touch the Dutch class, the English words or the other progress.
