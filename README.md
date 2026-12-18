# Learn with Ans

Dynamics 365 CE, Power Platform and Copilot Studio **interview questions**, **learning roadmaps**, **certifications** and **real project lessons**, by Rana Ans Shahzad.

Live site: https://ranaansshahzad.github.io/LearnwithAns/

Plain HTML, CSS and JavaScript. No framework and no build step, so GitHub Pages serves it as it is.

---

## Folder structure

```
index.html                 Home
interview-questions.html   Interview Q&A (search, topics grouped in tracks, levels)
roadmaps.html              All learning roadmaps
roadmap.html               Roadmap reader (opened as roadmap.html?id=...)
certifications.html        All certifications
certification.html         One certification (opened as certification.html?id=...)
about.html                 Profile, experience, projects, skills, education, contact
404.html                   "Page not found" page
assets/css/style.css       Design for the whole site (colours, fonts, layout)
assets/js/                 Site JavaScript (vendor/marked.umd.js turns Markdown into HTML)
assets/img/                Photo, icons, link-preview image, answer diagrams (qa/) and roadmap images (roadmap/)
assets/docs/               PDF roadmap
data/topics.js             Interview tracks (LWA_PARTS) and topics (LWA_TOPICS)
data/questions/*.md        Questions for each topic (one Markdown file per topic)
data/roadmaps.js           List of roadmaps, their sessions and PDF sections
data/roadmaps/<id>/*.md    One Markdown file per roadmap session
data/certifications.js     Certifications and badges
data/profile.js            About page content (experience, projects, skills, contact)
.nojekyll                  Keep this file: GitHub Pages then serves the .md files as they are
```

---

## Naya interview question add karna (add a new question)

1. GitHub par `data/questions/` folder kholein aur topic ki file select karein, jaise `plugins.md`.
2. Pencil icon (**Edit this file**) dabayein.
3. File ke end par ye block paste karein aur apna question/answer likhein:

```markdown
## Your question goes here?
Level: Intermediate

**Simple Answer:** Short answer in one or two lines.

**Roman Urdu mein:** *Yahan Roman Urdu mein samjhayein.*

- bullet points "- " se shuru karein
- `inline code`, **bold**, tables aur [links](https://learn.microsoft.com) bhi chalte hain
```

4. **Commit changes** dabayein. Ek do minute mein site update ho jayegi.

- Level: `Basic`, `Intermediate`, `Advanced` ya `Scenario` (purana `Beginner` bhi chalta hai, Basic dikhayi deta hai).
- Code block ke liye teen backticks use karein: <code>```csharp</code> … <code>```</code>
- Tasveer: image `assets/img/qa/` mein upload karein aur answer mein likhein `![Diagram](assets/img/qa/file.png)`.
- `**Roman Urdu mein:**` se shuru hone wala paragraph orange box mein dikhta hai, aur `[Verify]` likhne se "Verify" badge aata hai.
- Numbering (Q1, Q2…) aur question count khud update hotay hain. Site par questions file ki tarteeb se dikhte hain.

## Naya topic add karna (add a new topic)

1. `data/topics.js` mein `LWA_TOPICS` list mein ek naya block add karein. `id` unique ho, jaise `power-bi`.
   - `part`: kis track mein dikhe (`LWA_PARTS` ki ids: core, integration, data, governance, platform, devops, senior)
   - `short`: chhota naam (menu ke liye), `featured: true` ho to Home page par bhi dikhe
2. `data/questions/power-bi.md` file banayein. Kisi purani file ko copy kar ke template bana lein.

## Roadmap mein session add karna

1. `data/roadmaps/copilot-agentic-ai/` mein nayi `.md` file banayein, jaise `28-session-28.md` (pehli line `# Session 28: Title`).
2. `data/roadmaps.js` mein us roadmap ki `sessions` list mein ek line add karein:
   `{ id: "session-28", n: 28, short: "Short title", title: "Session 28: Full title", file: "data/roadmaps/copilot-agentic-ai/28-session-28.md" },`
3. Images `assets/img/roadmap/` mein rakhein.

Naya PDF roadmap: PDF `assets/docs/` mein upload karein aur `data/roadmaps.js` mein `type: "pdf"` wala block copy kar ke values badal dein.

## Nayi certification add karna (add a certification)

`data/certifications.js` kholein, kisi `{ ... },` block ko copy kar ke list mein paste karein aur values badal dein.
Sab se nayi date wali certification khud sab se upar aa jati hai. "In progress" certification ka example file ke top par diya hua hai.
`relatedTopics` mein `data/topics.js` ki topic ids likhein.

## Profile update karna

`data/profile.js` mein experience, projects, skills, education aur contact details hain. Jo text badlein, About page par wahi nazar aayega.
Home page ka hero aur "Meet your trainer" text `index.html` mein hai.

---

## Local preview

Questions aur roadmaps Markdown files se load hotay hain, is liye `index.html` ko double-click kar ke kholne par woh nahi dikhenge.
VS Code ki **Live Server** extension use karein, ya site folder mein ye command chalayein:

```
python -m http.server 8000
```

Phir browser mein http://localhost:8000 kholein.

## GitHub Pages setting

Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.

## Agar repo ka naam badlein

`404.html` mein `<base href="/LearnwithAns/">` aur har page ke `og:url` / `og:image` mein `LearnwithAns` ko naye naam se badal dein.
