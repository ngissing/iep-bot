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
