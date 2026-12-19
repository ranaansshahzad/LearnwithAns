# Learn with Ans

Dynamics 365 CE, Power Platform and Copilot Studio **interview questions**, **learning roadmaps**, **articles on the latest updates**, **real implementations** and **certifications**, by Rana Ans Shahzad.

Live site: https://ranaansshahzad.github.io/LearnwithAns/

Plain HTML, CSS and JavaScript. No framework and no build step, so GitHub Pages serves it as it is.

---

## Folder structure

```
index.html                    Home
interview-questions.html      Interview Q&A (search, topics grouped in tracks, levels)
roadmaps.html                 All learning roadmaps
roadmap.html                  Roadmap reader (opened as roadmap.html?id=...)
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
assets/img/                   Photo, icons, link-preview image, answer diagrams (qa/), roadmap images (roadmap/) and article images (articles/)
assets/docs/                  PDF roadmap
data/topics.js                Interview tracks (LWA_PARTS) and topics (LWA_TOPICS)
data/questions/*.md           Questions for each topic (one Markdown file per topic)
data/roadmaps.js              List of roadmaps, their sessions and PDF sections
data/roadmaps/<id>/*.md       One Markdown file per roadmap session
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

## Add a roadmap session

1. Create a new `.md` file in `data/roadmaps/copilot-agentic-ai/`, for example `28-session-28.md` (the first line is `# Session 28: Title`).
2. In `data/roadmaps.js`, add a line to that roadmap's `sessions` list:
   `{ id: "session-28", n: 28, short: "Short title", title: "Session 28: Full title", file: "data/roadmaps/copilot-agentic-ai/28-session-28.md" },`
3. Put images in `assets/img/roadmap/`.

New PDF roadmap: upload the PDF to `assets/docs/`, then copy the `type: "pdf"` block in `data/roadmaps.js` and change the values.

## Update the certification roadmaps

Open `data/cert-roadmaps.js`. Each track has `stops` (the stages along the road), a `goal` (the destination) and `retired` (recently retired exams).
To add an exam to a stage, copy a line like this into that stage's `certs` list:

```js
{ code: "AB-410", name: "Intelligent Applications Builder Associate", level: "associate", status: "new", note: "Replaced PL-200." },
```

- `level`: `fundamentals`, `associate`, `expert` or `business` (this sets the badge colour)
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

---

## Local preview

Questions, roadmaps, articles and case studies load from Markdown files, so they won't show if you open `index.html` by double-clicking it.
Use the **Live Server** extension in VS Code, or run this command in the site folder:

```
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## GitHub Pages setting

Settings → Pages → Source: **Deploy from a branch** → Branch: `master`, folder `/ (root)` → Save.

## If you rename the repository

In `404.html`, change `<base href="/LearnwithAns/">`, and in every page change `LearnwithAns` in `og:url` / `og:image` to the new name.
