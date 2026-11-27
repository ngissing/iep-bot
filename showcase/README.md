# Showcase presentation

A Prezi-style presentation of the IEP Goal Builder for other schools: one navy canvas with
the Student Support Group at the centre, and the app's steps on a gold route around it.

- `presentation/index.html` — the presentation (the published version). Images in `presentation/img/`.
- `presentation/offline.html` — the same thing as a standalone page; open it from this folder
  if there's no internet at the venue (fonts fall back to system fonts offline).
- `capture/scenario.js` — the fictional Year 9 student used for the screenshots.
- `shots/` — full-resolution screenshots, the filled `IEP-draft.docx` and its PDF.

All student details in the screenshots are made up. The AI's replies were scripted to follow
the app's rules, so the real interface could be captured without the access password.

## Presenting

`→`, space, Page Down or a clicker go forward; `←` goes back. `O` shows the whole map (click a
stop to jump there). `F` is fullscreen. A link ending in `#chat`, `#quality` and so on opens at that stop.

## Retaking the screenshots

1. Serve the project folder: `py -m http.server 8765` from the project root.
2. Open http://localhost:8765, then in the browser console run:
   `s=document.createElement('script');s.src='showcase/capture/scenario.js';document.body.append(s)`
3. `SHOWCASE.unlock(); SHOWCASE.fillForm(); SHOWCASE.submitForm();` then
   `SHOWCASE.say(0)`, `SHOWCASE.say(1)`, `SHOWCASE.say(2)` to play the conversation.

After editing `presentation/index.html`, regenerate `offline.html` from the project root with:

```
py -c "s=open('showcase/presentation/index.html',encoding='utf-8').read();open('showcase/presentation/offline.html','w',encoding='utf-8').write('<!doctype html><html lang=\"en-AU\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"></head><body>'+s+'</body></html>')"
```

---

# Live show (`showcase/live/`) — the three-act version

A 15–20 minute presentation in three acts on one 1920×1080 stage:

1. **One sentence** — "Jordan will improve his writing." becomes a SMART goal: red-pen questions,
   pseudonym, evidence, student voice, a starfield of the 571 real curriculum codes, the goal
   assembling, the rubric, a DRAFT stamp, and the SSG agreeing it.
2. **The app, live** — a copy of the real app in `live/app/` plays the fictional scenario by
   itself (typing, form, chat, plan, rubric, an invented code, the privacy guard, the build),
   with the camera zooming to each feature. Then the filled DET pages "print".
3. **Your turn** — the room picks an interest, strength, challenge and level; the AI drafts a goal
   live (artifact `sample` capability, under the presenter's account) from the real curriculum
   bank, and the app-style checks run. If the AI isn't available it shows a clearly labelled
   prepared draft instead.

Keys: → / space / clicker next, ← back (in Act 2, ← restarts the act), 1–4 jump to an act,
N speaker notes, F fullscreen.

- `live/app/` is a **copy** of the app at the time the show was made, plus `scenario.js`,
  `live-driver.js` and `template/iep-template.json` (the DET template as base64, because a
  published artifact can't serve .docx). Re-copy the app if it changes.
- `live/offline.html` needs the folder served over http (`py -m http.server` from `showcase/live`),
  because Act 2 runs the app in a frame. Offline, Act 3 uses the prepared draft.
