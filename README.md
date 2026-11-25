# Md. Siyam Hossain — Portfolio & Research Profile

A two-page personal website built with **plain HTML5, CSS3 and vanilla JavaScript**. There are no frameworks and no build step.

| Page | File | Theme | For |
| --- | --- | --- | --- |
| Main portfolio | `index.html` | Dark: black / charcoal / white + bottle green | Recruiters, engineers |
| Research profile | `research.html` | Light: white / off-white / charcoal + bottle green | Professors, labs, collaborators |

Both pages share the same green accent family (`#245B43` bottle, `#356B4F` forest). A few muted secondary colours are used sparingly:

| Colour | Dark page | Light page | Used for |
| --- | --- | --- | --- |
| Sand | `#D9B779` | `#8A6420` | Numbers, dates, section labels, certificates |
| Steel blue | `#8EB4D6` | `#2F5D85` | Small labels, captions, Computer Vision projects |
| Clay | `#D69A80` | `#A2502F` | Explainable-ML projects, small highlights |

Each project category has its own colour: Environmental = sage green, Vision = steel blue, AgriTech = sand, Explainable ML = clay.

---

## 1. Run it

**Option A, just open it.** Double-click `index.html`. Everything works straight from your disk. Content is stored in `.js` data files because browsers block loading `.json` files from disk.

**Option B, local server (recommended while editing):**

```bash
python -m http.server 5500
```

Then open <http://localhost:5500>.

---

## 2. Project structure

```
portfolio/
├── index.html              Main portfolio (dark)
├── research.html           Research profile (light)
├── sitemap.xml, robots.txt
│
├── css/
│   ├── base.css            Shared: reset, accessibility, image placeholders
│   ├── style.css           Main portfolio design
│   ├── research.css        Research profile design
│   └── animations.css      ALL motion: scroll reveals, floating icons, modal, reduced-motion
│
├── js/
│   ├── common.js           Shared: navigation + sliding indicator, links, scroll animations, auto-images
│   ├── interactions.js     Detail windows (modals) + the shared project window
│   ├── project-art.js      Animated illustration for each project (until you add a screenshot)
│   ├── main.js             Tech icons, skill cards, project cards/filter, contact form
│   └── research.js         Interest cards, publications + filter, research projects
│
├── data/                   ← EDIT THESE to change content
│   ├── site.js             Links (email, GitHub, Scholar, ORCID, ResearchGate, CV) + form endpoint
│   ├── projects.js         Projects: cards AND detail windows (problem, dataset, method, results)
│   ├── publications.js     Publications
│   ├── interests.js        The six research-interest cards and their detail windows
│   ├── skills.js           Skill categories + TECH_STACK (animated icon grid)
│   ├── certificates.js     Certificates (cards + PDF preview)
│   └── brand-icons.js      Technology logos from Simple Icons (generated, CC0)
│
├── Certificates/           Certificate PDFs (linked from data/certificates.js)
├── images/                 ← DROP YOUR PHOTOS HERE (see images/README.txt)
│   ├── profile/  projects/  research/  thesis/  education/
│
└── assets/
    ├── images/             Decorative contour-line backgrounds
    ├── icons/              favicon.svg
    └── documents/          Put your CV PDF here
```

The brief asked for `projects.json` / `publications.json`. They are `.js` files instead so the site works when opened from disk. The content inside uses the same format as JSON: edit the values between the quotes.

---

## 3. Adding your images: no code needed

Every image slot already knows its file name. **Save the photo with the right name in `images/`** and it appears automatically. Until then a clean placeholder shows.

| Slot | File |
| --- | --- |
| Profile photo (hero) | `images/profile/profile.jpg`, 4:5 |
| Optional About photo | `images/profile/about.jpg`, 4:3 |
| University logo | `images/education/university-logo.png`, 1:1 |
| Project screenshots | `images/projects/<project-id>.jpg`, 16:10 |
| Research hero | `images/research/hero.jpg`, 4:3 |
| Interest cards | `images/research/interest-1.jpg` … `interest-6.jpg`, 16:10 |
| Thesis figures | `images/thesis/study-area.jpg`, `grid-map.jpg`, `flood-map.jpg`, `cyclone-map.jpg`, `explainability.jpg`, `workflow.jpg`, 4:3 |

The full list is in **`images/README.txt`**. To use a different name or a `.png`, find the slot's `data-img="…"` in the HTML and change the path.

> **About the 404 messages in the browser console:** each empty image slot makes one request that fails until you add the photo. These messages are harmless and disappear once your images are in place. They are not JavaScript errors.

---

## 4. Updating content

**Links and CV** go in `data/site.js`. Paste each URL between the quotes. Empty links show as a faded "(soon)" link, never a broken one. For the CV, save the PDF in `assets/documents/` and set `cv: "assets/documents/your-cv.pdf"`.

**Projects** go in `data/projects.js`. The `problem`, `dataset`, `methodology` and `results` fields fill the detail window. Leave `results` empty until they are verified. `showOnPortfolio` / `showOnResearch` choose which page shows each project.

**Publications** go in `data/publications.js`. Empty fields show *To be added*. Titles, venues and statuses for the three co-authored papers came from co-author Nadim Mahmud's website, so **please confirm them**.

**Research interests** go in `data/interests.js`.

**Certificates** go in `data/certificates.js`. Put the PDF in `Certificates/`, then copy a block and edit the title, issuer, date, credential ID and verify link. Courses that belong to a specialization use `partOf: "<specialization id>"` and appear inside its card.

**Skills and the tech icons** go in `data/skills.js`. To add a logo (e.g. scikit-image), copy its SVG path and colour from <https://simpleicons.org> into `data/brand-icons.js`, then add its key to `TECH_STACK`.

**Text, experience, education and thesis** are written directly in the HTML. Every section is marked with a comment block.

---

## 5. Interactions and animations

- **Project illustrations:** until you add a screenshot, each project shows a small animated line drawing in its category colour, e.g. a satellite finding a methane plume or YOLOv8 boxes on a conveyor. They only run while visible on screen. Add `images/projects/<id>.jpg` and the screenshot replaces the drawing.
- **Project cards:** they tilt slightly toward the mouse, with a soft light following the cursor. Filtering fades cards out and back in.
- **Certificates:** the seal turns on hover. "Preview" opens the PDF on the page; "Verify" opens Coursera's official check.
- **Clickable cards:** project cards, publications and research-interest cards open a detail window. Close it with the × button, the Escape key, or a click outside it.
- **Tech icons:** greyscale until you hover or focus them. They then lift, tilt slightly, take their brand colour, get a soft green outline and show their name. A few float very gently.
- **Scroll animations:** sections fade up as they come into view. Grids appear card by card, and the timeline slides in from the left.
- **Navigation:** sticky bar with a green indicator that slides to the current section, plus a full-screen mobile menu.
- **Reduced motion:** visitors who turn on "reduce motion" on their device get no animation (see the end of `css/animations.css`).

---

## 6. Contact form

A static site cannot send email by itself. The form always checks the name, email and message, and it has basic spam protection. Delivery depends on `data/site.js → contactEndpoint`:

- **Empty (current setting):** the form opens the visitor's email app with the message pre-filled. The page says this clearly.
- **Formspree:** create a free form at <https://formspree.io> and paste its endpoint, e.g. `"https://formspree.io/f/abcd1234"`. Messages then arrive directly in your inbox.

---

## 7. Deploy (GitHub Pages)

1. Commit and push to `main`.
2. GitHub → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)`.

The site will be at `https://codebysiyam.github.io/portfolio/`. If that address changes, update the `canonical` and `og:url` tags and `sitemap.xml`.

---

## 8. Still to fill in

- [ ] Photos and figures (see `images/README.txt`)
- [ ] Google Scholar, ORCID, ResearchGate URLs and the CV in `data/site.js`
- [ ] GitHub/demo links, datasets and methods for each project in `data/projects.js`
- [ ] Full author lists, DOIs, abstracts and contributions in `data/publications.js`
- [ ] Confirm the paper details taken from the co-author's site, and the microplastic baseline metrics
- [ ] Years for the activities (ICPC, Bangla LLM Competition, etc.)
- [ ] Specific thesis datasets in the `research.html` Data sources section
- [ ] Optional: a Formspree endpoint for the contact form
