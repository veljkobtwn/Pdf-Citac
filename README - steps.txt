PDF Čitač – how to put it on your phone (GitHub Pages, same as Lyttetrener)

1. On github.com create a new repository, e.g. "pdf-citac" (Public).
2. Upload EVERYTHING in this folder, keeping the "vendor" folder as a folder:
     index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png,
     icon-maskable-512.png, vendor/pdf.min.js, vendor/pdf.worker.min.js
   (Add file → Upload files → drag the whole folder content in → Commit.)
3. Settings → Pages → Source: "Deploy from a branch", Branch: main, folder: / (root) → Save.
4. After a minute the app is at  https://<your-github-name>.github.io/pdf-citac/
5. On the phone (Chrome): open that address → ⋮ menu → "Add to Home screen" / "Install app".

Using it
- "Open a PDF" → pick the PDF. It is saved inside the app, so next time tap it in the list
  and it continues where you stopped.
- Installed app: in the Files app or a mail/WhatsApp you can also tap Share → PDF Čitač.
- Type a page number (or use ◀ ▶) to choose where to start, then tap a sentence or ▶.
- Listen tab: Srpski / English / Norsk.  Overlap tab: Serbian sentence, then its Norwegian
  (or English) translation.
- ⚙︎ Settings: voices and speed per language, pauses, "read only the main text"
  (skips captions, pull quotes and page footers in magazines like Nedeljnik).

Voices on Android
- The app uses the phone's voices. If there is no Serbian voice it tries Bosnian/Croatian,
  then the Google online voice. Samsung phones often use Samsung's engine by default –
  switch to Google: Settings → Accessibility → Text-to-speech output → Preferred engine:
  "Speech Recognition & Synthesis from Google" → ⚙︎ → Install voice data → add Norwegian,
  and Serbian/Bosnian/Croatian if offered.
- Keep the screen on while listening (default setting) – Android stops voices when it sleeps.

Translation uses Google Translate's free web service (needs internet). Translations are
saved per page, so re-listening costs nothing.

Updating later: replace index.html and change VERSION in sw.js (pdfcitac-v1 → pdfcitac-v2),
so phones pick up the new version.
