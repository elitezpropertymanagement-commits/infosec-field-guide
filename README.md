# InfoSec Field Guide

A day-to-day companion for people working in information security, and for anyone learning it.

- **76 interactive lessons** in 17 chapters, from networking basics to AI agent security, each told on an animated network diagram with voice narration.
- **Read deeper** tabs on every lesson: how it works, the workflow at work, the tools people use, and recent data with sources.
- **Playbooks**: step-by-step runbooks for common situations at work (phishing report, ransomware, leaked secret, audit evidence request, AI tool request, deepfake payment fraud and more).
- **Tools directory**, **Practice** drills, a **Security Lab**, and **Cheatsheets**.

## Run it

It's a static site with no build step. Open `index.html` through any web server, for example:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or turn on GitHub Pages for this repository (Settings → Pages → Deploy from branch → `main`, root).

## Structure

| Path | What it is |
|---|---|
| `index.html` | App shell and styles |
| `engine.js` | Routing, diagrams, lesson steps, playbooks, tools |
| `layout.js` | Diagram label placement and edge routing |
| `course/c1.js` … `c17.js` | Lesson content, one chapter per file |
| `deep1.js`, `deep2.js` | Deep-dive reading for each lesson |
| `playbooks.js` | Field playbooks and the tools directory |
| `voice.js`, `audio/v/` | Voice note manifest and MP3 clips |

## Notes

The guidance is general and educational. Follow your organization's own incident response plan, and get legal advice for breach and notification decisions. Use offensive tools only on systems you're authorized to test.
