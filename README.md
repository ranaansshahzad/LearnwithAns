# Learn with Ans

Dynamics 365 CE, Power Platform and Copilot Studio **interview questions**, **learning roadmaps**, **training programs**, **articles on the latest updates**, **real implementations** and **certifications**, by Rana Ans Shahzad.

Live site: https://ranaansshahzad.github.io/LearnwithAns/

Plain HTML, CSS and JavaScript. No framework and no build step, so GitHub Pages serves it as it is.

---

## Folder structure

```
index.html                    Home
interview-questions.html      Interview Q&A (search, topics grouped in tracks, levels)
roadmaps.html                 Interactive learning roadmaps (roadmaps.html?path=<id>&stage=<n>&topic=<id>)
roadmap.html                  Old address: forwards to roadmaps.html
training.html                 Training programs: certification, technical and professional development programs
program.html                  One program's syllabus (opened as program.html?id=...)
articles.html                 Articles: new features, changes and retirements
article.html                  One article (opened as article.html?id=...)
implementations.html          All implementations (projects), with filters
implementation.html           One case study (opened as implementation.html?id=...)
certifications.html           Microsoft certification roadmaps (six road-style tracks)
certification.html            One of Ans's certifications (opened as certification.html?id=...)
about.html                    Profile, experience, projects, skills, certifications, education, contact
404.html                      "Page not found" page
assets/css/style.css          Design for the whole site (colours, fonts, layout)
assets/js/                    Site JavaScript (vendor/marked.umd.js turns Markdown into HTML)
assets/img/                   Photo, icons, link-preview image, answer diagrams (qa/) and article images (articles/)
assets/img/logos/             Original logos: Microsoft products, companies, schools, LinkedIn, GitHub
assets/img/badges/            Official Microsoft Certified and Applied Skills badges used on the roadmaps
data/topics.js                Interview tracks (LWA_PARTS) and topics (LWA_TOPICS)
data/questions/*.md           Questions for each topic (one Markdown file per topic)
data/learning-paths.js        The learning roadmaps: paths, stages, topics, "Where do I start?" routes
data/training.js              Training programs: the path cards, certification programs and every program's syllabus
data/articles.js              List of articles and article categories
data/articles/*.md            One Markdown file per article
data/profile.js               About page and Implementations content (experience, projects, skills, contact)
data/implementations/*.md     One Markdown file per case study
data/certifications.js        Ans's own certifications and badges (shown on the About page)
data/cert-roadmaps.js         The Microsoft certification roadmaps (tracks, stages, exams, retirements)
.nojekyll                     Keep this file: GitHub Pages then serves the .md files as they are
```

---

## Add a new interview question

1. On GitHub, open the `data/questions/` folder and pick the topic file, for example `plugins.md`.
2. Click the pencil icon (**Edit this file**).
3. Paste this block at the end of the file and write your question and answer:

```markdown
## Your question goes here?
Level: Intermediate

**Simple Answer:** Short answer in one or two lines.

**In simple words:** Explain it the way you would to a beginner.

- start bullet points with "- "
- `inline code`, **bold**, tables and [links](https://learn.microsoft.com) all work
```

4. Click **Commit changes**. The site updates in a minute or two.

- Level: `Basic`, `Intermediate`, `Advanced` or `Scenario` (the old `Beginner` also works and shows as Basic).
- For a code block, use three backticks: <code>```csharp</code> … <code>```</code>
- Images: upload the image to `assets/img/qa/` and write `![Diagram](assets/img/qa/file.png)` in the answer.
- A paragraph that starts with `**In simple words:**` shows in an orange box, and writing `[Verify]` shows a "Verify" badge.
- Numbering (Q1, Q2…) and question counts update by themselves. Questions show in the same order as in the file.

## Add a new topic

1. In `data/topics.js`, add a new block to the `LWA_TOPICS` list. The `id` must be unique, for example `power-bi`.
   - `part`: the track it shows in (`LWA_PARTS` ids: core, integration, data, governance, platform, devops, senior)
   - `short`: a short name for menus; with `featured: true` it also shows on the Home page
2. Create `data/questions/power-bi.md`. Copying an existing file is the easiest way to start.

## Add a new article

1. Write the article in Markdown and upload it to `data/articles/`, for example `data/articles/copilot-studio-new-feature.md`.
   Start with the first paragraph (the title and summary come from `data/articles.js`, so don't repeat the title as `#`).
   Use `## Headings`, lists, tables, `> quotes` and links as usual.
2. Optional image: upload it to `assets/img/articles/`. A tall infographic works well as `image`; a wide crop (about 960 × 420) works best as `cardImage` for the list.
3. In `data/articles.js`, copy an existing `{ ... },` block to the **top** of `LWA_ARTICLES` (newest first) and change the values:
   - `category`: `power-platform`, `dynamics-365`, `copilot-agents` or `azure-ai`
   - `type`: `New feature`, `Update`, `Retirement`, `Licensing` or `Guide`
   - `sources`: links to Microsoft Learn or the Message Center post, so readers can check the facts
   - `linkedin`: link to your LinkedIn post (optional)

## Add a new implementation (project)

1. In `data/profile.js`, copy a block in the `projects` list and change the values. Give it a unique `id` and one or more `categories`:
   `ai`, `dynamics-365`, `power-apps`, `integration`, `sharepoint`, `reporting`.
2. Optional case study: write it in Markdown, upload it to `data/implementations/`, and add `caseStudy: "data/implementations/<file>.md"` to the project.
3. Optional diagram: add a `flow` list (icon, title, text for each step), like the Teams Meeting Automation project.
4. `featured: true` shows the project in the big "Featured case study" block at the top of the Implementations page.

The About page shows the first six projects and links to the Implementations page for the rest.

## Update the learning roadmaps

Open `data/learning-paths.js`.

- `LWA_LP_PATHS`: every path (Power Platform, Dynamics 365 CRM, Copilot, Azure, the Dynamics 365 apps and the Power Platform modules). A path has `stages`; a stage has `topics`.
- A topic looks like this:

```js
{ id: "pp-licensing", t: "Licensing basics", a: "licensing", d: "One-line summary.",
  learn: ["What to learn", "..."], pre: ["pp-overview"], next: ["pp-environments"],
  lab: "A hands-on task.", tools: ["Tool"], cert: "PL-900", qa: "power-apps" }
```

- `a` is one of the lifecycle areas in `LWA_LP_AREAS` (licensing, setup, config, customize, develop, integrate, security, testing, deploy, operate, functional, data, ai).
- `pre` and `next` are topic ids from any path; `qa` is an interview topic id from `data/topics.js`; `cert` is an exam code.
- `LWA_LP_GROUPS` sets the six cards at the top; `LWA_LP_ROUTES` sets the "Where do I start?" options.
- Topic ids must be unique. Visitors' progress is saved in their own browser.

## Update the training programs

Open `data/training.js`. The Training page (`training.html`), every syllabus page (`program.html?id=<id>`) and the "Training programs" tiles on the Home page update by themselves.

- `LWA_TRAINING_TRACKS`: the three path cards at the top of the Training page (certifications, technical, professional development).
- `LWA_CERT_PROGRAMS`: the certification programs. The exam name, level and the "New 2026" tag come from `data/cert-roadmaps.js`, so change an exam code there first.
  `stage` is `foundation` or `specialist`, `replaces` shows the old exam code and `study` is the suggested study time
  (`part‑time` is written with a non-breaking hyphen so the card never splits it across two lines).
- `LWA_PROGRAMS`: every program. `track` is `technical`, `professional` or `flagship` (the big 90-day program at the top of the page). A program looks like this:

```js
{ id: "power-automate", track: "technical", title: "Power Automate Cloud Flows", short: "Power Automate",
  icon: "🔄", logo: "assets/img/logos/power-automate.png", kicker: "Automation",
  summary: "One sentence for the program card and the top of its page.",
  duration: "18 hours", level: "Beginner → Intermediate", format: "Hands-on labs", outcome: "Working cloud flows",
  highlights: ["🛠️ Build as you learn", "🔁 Real approval flows", "🧯 Error handling"],
  overview: { title: "A heading for the program overview", text: "Two or three sentences." },
  modules: [
    { title: "Module title", points: ["What you learn", "`Function` names in backticks show as code"] }
  ],
  result: { title: "What you can do at the end", text: "One sentence.",
    items: [{ icon: "✅", title: "Short title", text: "One line." }] },
  roadmapTopics: ["pp-automate"], interviewTopics: ["power-automate"], certs: ["AB-410"] }
```

- `id` must be unique: it is the page address (`program.html?id=power-automate`).
- `roadmapTopics` are topic ids from `data/learning-paths.js`, `interviewTopics` are ids from `data/topics.js` and `certs` are exam codes. They show as links under "Practise next".
- The flagship program also has `label` on each phase (for example `"Weeks 1–3 · Days 1–21"`), a `stack` list, `realWorld` and `related` (ids of programs to suggest).
- The "Ask about this program" buttons open an email to the address in `data/profile.js`.

## Update the certification roadmaps

Open `data/cert-roadmaps.js`. Each track has `stops` (the stages along the road), a `goal` (the destination) and `retired` (recently retired exams).
To add an exam to a stage, copy a line like this into that stage's `certs` list:

```js
{ code: "AB-410", name: "Intelligent Applications Builder Associate", level: "associate", status: "new", note: "Replaced PL-200." },
```

- `level`: `fundamentals`, `associate`, `expert` or `business` (this picks the official Microsoft Certified badge for that level)
- `status` (optional): `new`, `beta` or `renamed`
- `earned: true` adds the green "Earned by Ans" tag
- The exam code links to its Microsoft Learn page automatically.

Change `window.LWA_CERT_CHECKED` at the top when you re-check the dates on Microsoft Learn. The road is drawn automatically, on desktop and mobile.

## Add one of your certifications

Your own certifications show on the About page (and each has a details page).
Open `data/certifications.js`, copy a `{ ... },` block, paste it into the list and change the values.
The certification with the newest date moves to the top by itself. An example of an "In progress" certification is at the top of the file.
In `relatedTopics`, write topic ids from `data/topics.js`.

## Update your profile

`data/profile.js` holds your experience, projects, skills, education and contact details. Whatever you change there shows on the About and Implementations pages.
The Home page hero and the "Meet your trainer" text are in `index.html`.

## Logos and badges

Logos are square PNG files in `assets/img/logos/` (badges in `assets/img/badges/`). To show one, add a `logo` path next to the `icon`:

- experience and education in `data/profile.js` (`logo: "assets/img/logos/uet.png"`), and `companyLogos` for project cards
- skill groups (`expertise`) in `data/profile.js`, topics in `data/topics.js`, tracks in `data/cert-roadmaps.js`
- your certifications in `data/certifications.js`: `logo: "microsoft"`, `"google"` or an image path

Without a `logo`, the emoji in `icon` is shown. A certification that Microsoft gives its own badge (like PL-900) is set in `CODE_BADGES` in `assets/js/cert-roadmaps.js`.

---

## Local preview

Questions, articles and case studies load from Markdown files, so they won't show if you open `index.html` by double-clicking it.
Use the **Live Server** extension in VS Code, or run this command in the site folder:

```
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## GitHub Pages setting

Settings → Pages → Source: **Deploy from a branch** → Branch: `master`, folder `/ (root)` → Save.

## If you rename the repository

In `404.html`, change `<base href="/LearnwithAns/">`, and in every page change `LearnwithAns` in `og:url` / `og:image` to the new name.
