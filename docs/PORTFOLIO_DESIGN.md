# PORTFOLIO_DESIGN.md: Build spec for Abdullah's portfolio website

Read this whole file before writing any code. It is the single source of truth for design, structure, and content. Where it conflicts with a default you would normally choose, follow this file.

Do not ask questions. Make reasonable decisions inside these rules and keep going.

---

## 1. Goal

A personal portfolio for Abdullah, an AI engineer in Karachi, Pakistan. Visitors are hiring managers, engineering leads, and clients who skim for 30 seconds. In that time they should understand what he builds, see proof (real numbers and system diagrams), and know how to contact him.

Pages:
- `/` Home: hero, work, about, experience, stack, contact.
- `/work/[slug]` Case study, one per project, driven by `content/projects.ts`.

Nothing else. No blog, no contact form, no dark-mode toggle, no analytics, no cursor effects, no testimonials, no logos, no stats that are not in section 8.

---

## 2. Stack and setup

- Next.js (latest stable), App Router, TypeScript, `app/` at the repo root (no `src/`), import alias `@/*`.
- **Tailwind CSS v3.4**, with the classic `tailwind.config.ts` and `@tailwind base/components/utilities` directives. If the scaffold installed Tailwind v4 (`@tailwindcss/postcss`), remove it and install `tailwindcss@3.4`, `postcss`, and `autoprefixer` instead.
- No other runtime dependencies. No UI kits (no shadcn, MUI), no animation libraries, no icon libraries. Use inline SVG where an icon is truly needed.
- Fonts through `next/font/google` (section 4).
- Use the package manager the repo already uses (npm if none).
- Every page is statically generated. Use `generateStaticParams` for `/work/[slug]`.
- Deploy target is Vercel. No environment variables are needed.

Suggested structure:

```
app/
  layout.tsx
  page.tsx
  globals.css
  icon.svg
  work/[slug]/page.tsx
components/
  Nav.tsx
  Hero.tsx
  Work.tsx
  ProjectBlock.tsx
  About.tsx
  Experience.tsx
  Stack.tsx
  Contact.tsx
  FactList.tsx
  Metrics.tsx
  InView.tsx            (client component, see section 9)
  diagrams/
    SatQuestDiagram.tsx
    AgentLoopDiagram.tsx
content/
  site.ts
  projects.ts
```

---

## 3. Design direction: "Remote sensing"

The palette and diagrams come from the subject matter: satellite imagery and systems engineering. Pale haze, deep-water navy, and a single infrared-magenta "signal" color (false-color infrared imagery shows vegetation in magenta-red).

Principles:

1. **Type is the hero.** A huge, extended, heavy grotesk name. Quiet serif body text. No hero image, no stock photo, no abstract background art.
2. **The diagrams are the visuals.** Each project is shown by its system diagram, not a mockup or screenshot. This is the one memorable element. Keep everything else quiet.
3. **One accent, one job.** The signal color marks the active path in diagrams, hover underlines, focus rings, and the single primary button. Nothing else.
4. **Sentence case everywhere.** No ALL CAPS, no tracked-out labels, no monospace labels, no eyebrow labels above headings.
5. **Structure only where it carries information.** No numbered markers (01, 02, 03) on projects or sections, because they are not a sequence. No middle-dot-joined strings ("A · B · C"). No arrows appended to links (links are underlined). No spaced em-dash labels.
6. **Whitespace over dividers.** Separate sections with generous vertical space (128px), not hairline rules. The only borders in the design are the thin frame around each diagram and the frames used on tables if needed.

Banned: gradients of any kind, shadows, glow or neon, glassmorphism, dark "cyber" backgrounds, particle or neural-network art, robot/brain/chip illustrations, typewriter effects, emoji, identical rounded cards in a grid, pill tags, skill bars or percentage circles, fade-and-slide-up entrances on every section, hover transitions on everything, stock photos, "Hi, I'm ... 👋" greetings.

Layout concept (desktop 1440px, left-aligned throughout, nothing centered):

```
+------------------------------------------------------------------+
| Abdullah                         Work  About  Experience  Contact |
|                                                                    |
| Abdullah                                  (name spans full width)  |
|                                                                    |
| AI engineer building agents,           Now       Associate AI ...  |
| retrieval systems, and vision-         Based in  Karachi, Pakistan |
| language models.                       Focus     LLM agents, ...   |
|                                                                    |
|                                                                    |
| Work            | SatQuest                              2026       |
| (section title  | summary text                                     |
|  in cols 1-3,   | [ system diagram in a thin frame ]               |
|  content in     | 84.6% exact match   0.846 ROUGE-L   2B params     |
|  cols 4-12)     | Read the case study                              |
|                 |                                                  |
|                 | Shopping Assistant                    2026       |
|                 | ...                                              |
+------------------------------------------------------------------+
```

---

## 4. Design tokens

### Colors (CSS variables in `globals.css`)

| Token | Hex | Use |
|---|---|---|
| `--haze` | `#EDEFEA` | Page background |
| `--ink` | `#0B2239` | Text, diagram lines, inverse section background |
| `--slate` | `#56677A` | Secondary text |
| `--line` | `#C5CCC8` | Thin frames |
| `--tint` | `#DCE5EA` | Diagram node fill |
| `--signal` | `#D6246E` | The one accent |
| `--mist` | `#9FB0C2` | Secondary text on the navy section |
| white | `#FFFFFF` | Text on `--signal` only |

Rules:
- Never set body or small text in `--signal`. Use it as a fill (with white text), a thick underline, a stroke, or a focus ring.
- The contact section uses `--ink` as the background with `--haze` text and `--mist` secondary text.
- No other colors anywhere. Do not use opacity modifiers on these colors.

### `tailwind.config.ts`

The config removes Tailwind's default colors, shadows, and gradients so generic styles cannot appear by accident.

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      haze: "var(--haze)",
      ink: "var(--ink)",
      slate: "var(--slate)",
      line: "var(--line)",
      tint: "var(--tint)",
      signal: "var(--signal)",
      mist: "var(--mist)",
    },
    borderRadius: { none: "0px", DEFAULT: "4px" },
    boxShadow: { none: "none" },
    backgroundImage: {},
    fontFamily: {
      display: ["var(--font-display)", "Arial", "sans-serif"],
      serif: ["var(--font-body)", "Georgia", "serif"],
    },
    extend: {
      borderColor: { DEFAULT: "var(--line)" },
    },
  },
  plugins: [],
};
export default config;
```

Do not use `ring-*` or `divide-*` utilities (their default colors are generic blue and gray). Use explicit `border-line` classes.

### Fonts (`app/layout.tsx`)

Two clearly different families:
- **Archivo** (display and all UI text: nav, buttons, labels, dates, numbers). Load as a variable font with the width axis so extended widths work.
- **Source Serif 4** (all body copy).

```tsx
import { Archivo, Source_Serif_4 } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});
const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
```

If `axes: ["wdth"]` is rejected by next/font, load Archivo with `weight: ["500", "700", "800"]` and skip `font-stretch` (everything below still works with the normal width).

Apply both variables on `<html className={`${display.variable} ${body.variable}`}>`.

### `globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --haze: #EDEFEA;
  --ink: #0B2239;
  --slate: #56677A;
  --line: #C5CCC8;
  --tint: #DCE5EA;
  --signal: #D6246E;
  --mist: #9FB0C2;
}

@layer base {
  html { background: var(--haze); color: var(--ink); scroll-behavior: smooth; }
  body { @apply font-serif text-[20px] leading-[1.6]; }
  :focus-visible { outline: 2px solid var(--signal); outline-offset: 3px; }
  ::selection { background: var(--signal); color: #fff; }
}

@layer components {
  /* Hero name: size it so "Abdullah" fits on ONE line across the 1440px content width. */
  .t-name {
    font-family: var(--font-display); font-weight: 800; font-stretch: 125%;
    letter-spacing: -0.03em; line-height: 0.9;
    font-size: clamp(64px, 13vw, 200px);
  }
  .t-section {
    font-family: var(--font-display); font-weight: 800; font-stretch: 112%;
    letter-spacing: -0.02em; line-height: 1;
    font-size: clamp(36px, 4.4vw, 64px);
  }
  .t-project { font-family: var(--font-display); font-weight: 700; font-size: 40px; line-height: 1.1; letter-spacing: -0.01em; }
  .t-sub     { font-family: var(--font-display); font-weight: 700; font-size: 28px; line-height: 1.2; }
  .t-ui      { font-family: var(--font-display); font-weight: 500; font-size: 15px; line-height: 1.4; }
  .t-metric  { font-family: var(--font-display); font-weight: 800; font-stretch: 112%; font-size: 56px; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }

  .link {
    text-decoration: underline; text-decoration-thickness: 1px;
    text-underline-offset: 5px; text-decoration-color: currentColor;
    transition: text-decoration-color .15s, text-decoration-thickness .15s;
  }
  .link:hover { text-decoration-color: var(--signal); text-decoration-thickness: 3px; }

  .button {
    display: inline-block; background: var(--signal); color: #fff;
    font-family: var(--font-display); font-weight: 500; font-size: 15px;
    padding: 12px 20px; border-radius: 4px; transition: background .15s;
  }
  .button:hover { background: var(--ink); }
}

/* Diagram signal path draws once when it scrolls into view (section 9). */
.signal-path { stroke-dasharray: 1; stroke-dashoffset: 1; }
.in-view .signal-path { animation: draw 1.4s ease-out forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * { transition: none !important; animation: none !important; }
  .signal-path { stroke-dashoffset: 0; }
}
```

Body text sits in serif at 20px with 1.6 line height. Keep line lengths under 70 characters (`max-w-[62ch]` on paragraphs).

---

## 5. Layout rules

- Page container: `max-w-[1440px] mx-auto px-20` (80px side padding). Under 900px, padding drops to 24px.
- 12-column grid, `gap-x-6` (24px).
- Home sections (Work, About, Experience, Stack): section title in columns 1 to 3, content in columns 4 to 12. Vertical padding 128px top and bottom, no divider lines.
- Everything left-aligned. Nothing centered.
- Corner radius: 4px on the button and the diagram frame. Nothing else is rounded.
- Nav: not sticky. Name on the left in Archivo 700, links on the right in `.t-ui`, then the primary button "Email me" (mailto). Links: Work, About, Experience, Contact (anchor links).

---

## 6. Components

**Hero**
- The word "Abdullah" in `.t-name`, spanning the full content width on one line, color ink.
- Below it, a two-column row. Left (cols 1 to 6): the tagline in serif 32px, max width 20em. Right (cols 8 to 12): the facts list (`FactList`) from `site.facts`.
- No highlight bars, no single-word accents, no scroll cue, no hero image.

**FactList**
A definition list. Label in `.t-ui` slate, value in serif 18px ink. Label column 120px wide. A vertical gap of 12px between rows. No borders.

**ProjectBlock** (on Home, one per project in `projects`)
- Row: title (`.t-project`) on the left, year (`.t-ui`, slate) on the right.
- Summary paragraph in serif 22px, `max-w-[56ch]`, margin-top 12px.
- The project's diagram component inside a frame: `border border-line rounded` (4px), frame background `--haze`, padding 24px. Nodes inside the diagram use `--tint`.
- If the project has `metrics`, render `Metrics` below the diagram: each metric is a value in `.t-metric` over a label in `.t-ui` slate, laid out in a row with 48px gaps.
- Stack as one plain line of serif 17px, items separated by commas (not dots, not tags).
- Link "Read the case study" using `.link`. No arrow.
- 96px of vertical space between project blocks. No rules between them.

**About**
Title in cols 1 to 3. Content: the paragraphs from `site.about` (serif 20px), then a `FactList` from `site.aboutFacts`.

**Experience**
Title in cols 1 to 3. Content: each entry is a row with the dates on the left (`.t-ui`, slate, 220px column, tabular numbers), then organization and role (`.t-sub` for the org, serif 18px for the role), then the summary in serif 18px. 48px between entries. No numbering, no dividers.

**Stack**
Title in cols 1 to 3. Content: `site.stack` groups in a 2-column grid. Each group has a heading in `.t-ui` weight 700 (ink) and the items as a plain vertical list in serif 18px. No icons, no logos, no bars.

**Contact** (inverse section)
Full-bleed `--ink` background, text `--haze`, secondary `--mist`. Title "Contact" in `.t-section`. One sentence: "The quickest way to reach me is email." Then the email address as a huge link (Archivo 800, `clamp(28px, 4.5vw, 64px)`, with a 4px signal-colored underline at rest). On hover the underline thickens to 8px. Below: GitHub and LinkedIn as `.link` links. Footer line in `.t-ui` mist: "© 2026 Abdullah". Focus rings in this section stay `--signal`.

---

## 7. Pages

### Home (`app/page.tsx`)
Order: Nav, Hero, Work (id `work`), About (id `about`), Experience (id `experience`), Stack, Contact (id `contact`). Stack has no nav link; it sits between Experience and Contact.

### Case study (`app/work/[slug]/page.tsx`)
- Top: "All work" link (`.link`) back to `/#work`.
- Title in `.t-name` sized down: `clamp(48px, 8vw, 120px)`, Archivo 800 expanded.
- Summary in serif 26px, max width 40em.
- `FactList` with: Year, Context, Stack (comma-joined).
- The diagram, full content width, in the same frame as on Home.
- `Metrics` row if present.
- Then each item in `project.sections`: heading in `.t-sub`, body in serif 20px (`max-w-[62ch]`), and, if `facts` exist, a plain list (no bullets styled as cards).
- Optional `figures`: render an `<img>` with caption only when the array exists. Render nothing if it is missing.
- Optional `links`: render as a row of `.link` links only when they exist.
- Bottom: "Next project: <title>" as a `.link` to the next project (wraps to the first). Hide it when there is only one project.
- Reuse `Contact` as the footer.

Generate metadata per page (`generateMetadata`): title `"{project} | Abdullah"`, description = summary.

---

## 8. Content (copy these files exactly, then edit the wording freely)

Every fact on the site must come from these files. Do not invent employers, numbers, awards, or links. Lines marked `EDIT` are wording I could not verify; keep them but leave the comment so they are easy to find.

### `content/site.ts`

```ts
export const site = {
  name: "Abdullah",
  tagline:
    "AI engineer building agents, retrieval systems, and vision-language models.",
  email: "abdullah.habib7575@gmail.com",
  github: "https://github.com/Abdullah-habib0",
  linkedin: "https://www.linkedin.com/in/abdullah-habib-a6965428a/",

  facts: [
    { label: "Now", value: "Associate AI Engineer at Tafsol Technologies" },
    { label: "Based in", value: "Karachi, Pakistan" },
    {
      label: "Focus",
      value: "LLM agents, retrieval-augmented generation, vision-language models",
    },
    {
      label: "Studied",
      value:
        "Computer Science (AI specialization), NED University of Engineering and Technology",
    },
  ],

  // EDIT: rewrite in your own voice.
  about: [
    "I'm an AI engineer in Karachi. I build systems that take a model out of a notebook and put it behind something people can use: agents that call tools, retrieval pipelines, and fine-tuned vision-language models served through an API.",
    "I graduated from NED University of Engineering and Technology in June 2026, specializing in AI. My final year project, SatQuest, fine-tunes a vision-language model to answer questions about satellite imagery. At Tafsol Technologies I build agentic systems with LangGraph and FastAPI.",
  ],
  aboutFacts: [
    { label: "Degree", value: "Computer Science, AI specialization" },
    { label: "Graduated", value: "June 2026" },
    { label: "GPA", value: "3.57" },
  ],

  experience: [
    {
      dates: "March 2026 to present",
      org: "Tafsol Technologies",
      role: "Associate AI Engineer",
      summary:
        "Builds agentic systems with LangGraph and FastAPI, including a conversational shopping assistant.",
    },
    {
      dates: "June to July 2025",
      org: "Mazik Global",
      role: "Power Platform Intern",
      summary:
        "Built Power Automate flows and Power Apps (canvas and model-driven) on Dataverse.",
    },
  ],

  stack: [
    {
      group: "Models and training",
      items: ["Hugging Face", "LoRA", "Unsloth", "scikit-learn", "pandas", "NumPy"],
    },
    { group: "Agents and retrieval", items: ["LangGraph", "LangChain", "RAG systems"] },
    { group: "Backend and data", items: ["Python", "FastAPI", "SQL", "NoSQL", "SQLite"] },
    {
      group: "Frontend and low-code",
      items: ["React", "Vite", "Tailwind CSS", "Power Apps", "Power Automate"],
    },
  ],
};
```

### `content/projects.ts`

```ts
export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  context: string;
  stack: string[];
  diagram: "satquest" | "agent-loop";
  metrics?: { value: string; label: string }[];
  sections: { heading: string; body?: string; facts?: string[] }[];
  links?: { label: string; href: string }[]; // add GitHub, paper, slides when ready
  figures?: { src: string; alt: string; caption: string }[]; // e.g. an evaluation chart in /public/work
};

export const projects: Project[] = [
  {
    slug: "satquest",
    title: "SatQuest",
    summary:
      "A fine-tuned vision-language model that answers questions about satellite images.",
    year: "2026",
    context: "Final Year Project, NED University",
    stack: ["Qwen2-VL-2B", "LoRA", "Unsloth", "HRVQA", "FastAPI"],
    diagram: "satquest",
    metrics: [
      { value: "84.6%", label: "Exact match" },
      { value: "0.846", label: "ROUGE-L" },
      { value: "2B", label: "Model parameters" },
    ],
    sections: [
      {
        heading: "The problem",
        // EDIT: confirm this framing matches your report.
        body: "Satellite images hold answers to practical questions, such as what is in an area and how many objects there are, but reading them takes expert time. SatQuest lets someone ask in plain language and get a short answer.",
      },
      {
        heading: "Approach",
        body: "A small vision-language model, Qwen2-VL-2B-Instruct, takes an image and a question and writes an answer. I fine-tuned it with LoRA adapters using Unsloth on the HRVQA satellite imagery question-answering dataset, which keeps training affordable on a single GPU.",
      },
      {
        heading: "Training",
        facts: [
          "Hardware: A100 GPU on Google Colab Pro",
          "Length: about 4,000 to 5,000 steps",
          "Effective batch size: 16",
          "Base model: Qwen2-VL-2B-Instruct",
          "Method: LoRA through Unsloth",
        ],
      },
      {
        heading: "Results",
        body: "The best checkpoint reached 84.60% exact match and a ROUGE-L of 0.8460.",
      },
      {
        heading: "Deployment",
        body: "The model is served with FastAPI and exposed through ngrok from a Colab GPU runtime, so the demo runs on free hardware.",
      },
    ],
  },
  {
    slug: "shopping-assistant",
    title: "Shopping Assistant",
    summary:
      "A conversational shopping agent with 18 tools and a recommender that learns from feedback.",
    year: "2026",
    context: "Internship project, Tafsol Technologies",
    stack: ["LangGraph", "FastAPI", "SQLite", "React", "Vite", "Tailwind CSS"],
    diagram: "agent-loop",
    metrics: [{ value: "18", label: "Agent tools" }],
    sections: [
      {
        heading: "What it does",
        // EDIT: confirm what the assistant helps shoppers do.
        body: "A shopper chats with the assistant to find and choose products. On each turn a LangGraph agent decides whether to answer directly or call one of its 18 tools.",
      },
      {
        heading: "How it works",
        body: "An epsilon-greedy contextual bandit picks which products to recommend and updates from user feedback. Intent tracking over a sliding window lets the assistant follow a shopper who changes topic mid-conversation.",
      },
      {
        heading: "Stack",
        facts: [
          "Agent: LangGraph",
          "Backend: FastAPI with SQLite",
          "Frontend: React, Vite, and Tailwind CSS",
        ],
      },
    ],
  },
];
```

To add a third project, append another object. Home and the case-study routes render whatever is in the array. If a new `diagram` value is needed, add a component in `components/diagrams/`.

---

## 9. Diagrams and motion

The diagrams are the one memorable element. Build them by hand as inline SVG React components. No images, no diagram libraries.

Shared style (`viewBox="0 0 960 320"`, `width: 100%`, `height: auto`):
- Nodes: `<rect rx="4">` with fill `--tint`, stroke `--ink` 1.5px. Labels in Archivo 15px weight 500, ink.
- Connectors: ink, 1.5px, with small arrowheads (a `<marker>` defined in the SVG).
- The **signal path** is the main flow, drawn as a `<path>` with stroke `--signal`, 3px, `pathLength="1"`, class `signal-path`. It is drawn on top of the ink connectors along the primary route.
- Add `role="img"` and a plain-language `aria-label` describing the flow.
- Only the signal path is animated.

**SatQuestDiagram.** Left: two stacked input nodes, "Satellite image" and "Question". Both feed into a central larger node "Qwen2-VL-2B". A smaller node attached beneath it reads "LoRA adapters (Unsloth)". Right: an output node "Answer". Below, a small caption in slate: "Fine-tuned on HRVQA". Signal path: Satellite image, model, Answer.

**AgentLoopDiagram.** Left: "Shopper message" node. Center: "LangGraph agent". A looping connector from the agent to a node "18 tools" and back. Below the agent: "Contextual bandit recommender". Further below: "FastAPI and SQLite". Right: "Reply" node. Signal path: Shopper message, agent, Reply.

**`InView.tsx`** is the only client component besides anything strictly required. It wraps a diagram, observes it once with `IntersectionObserver` (threshold 0.4), and adds the class `in-view` to the wrapper the first time it is visible. No other scroll animation anywhere on the site. With reduced motion, the signal path is shown fully drawn immediately (handled in CSS).

Allowed motion, and nothing else: the one-time signal path draw, the link underline thickening on hover, the button background change on hover.

---

## 10. Accessibility, SEO, quality floor

- Semantic landmarks: `header`, `nav`, `main`, `section` with headings, `footer`. One `h1` per page (the name on Home, the project title on case studies).
- Add a "Skip to content" link as the first focusable element, styled like `.button`, visible on focus only.
- Visible focus ring everywhere (defined in `globals.css`).
- Text contrast meets WCAG AA. `--slate` is only used for text at 15px or larger. White text appears only on `--signal` or `--ink`.
- Root metadata: title `"Abdullah | AI engineer"`, description `"Portfolio of Abdullah, an AI engineer in Karachi building agents, retrieval systems, and vision-language models."`, `lang="en"`.
- `app/icon.svg`: a 32x32 favicon, a `--ink` square with a `--signal` circle in its center.
- Responsive floor: desktop at 1440px is the primary design. Under 900px, stack all grids into one column, put the section titles above their content, let the nav links wrap onto a second line (no hamburger menu), and keep the hero name fitting on one line through `clamp`. Do not spend time polishing mobile beyond this, but nothing may overflow horizontally.

---

## 11. Build order

1. Scaffold the app, install Tailwind v3.4, write `tailwind.config.ts`, `globals.css`, and the fonts in `layout.tsx`. Run the dev server and confirm the fonts and colors load.
2. Write `content/site.ts` and `content/projects.ts` exactly as in section 8.
3. Nav and Hero. Check at 1440px that "Abdullah" fits on one line and spans the width.
4. The two diagram components and `InView`. Check that the signal path draws once on scroll.
5. Work section with `ProjectBlock`.
6. About, Experience, Stack, Contact.
7. The `/work/[slug]` route and its metadata.
8. Responsive pass (section 10), skip link, favicon, root metadata.
9. Self-review: take screenshots at 1440px and 390px. Critique the result against section 3, fix problems, then remove one more piece of decoration.

---

## 12. Definition of done

- `npm run build` and `npm run lint` both pass with no warnings.
- This command returns no results:

```bash
grep -rnE "gradient|shadow|rounded-(md|lg|xl|2xl|3xl|full)|ring-|divide-|uppercase|font-mono|tracking-wid|text-signal|→" app components content
```

- No Tailwind default color classes are used (`bg-gray-*`, `text-blue-*`, and similar).
- `--signal` appears only in: diagram signal paths, link hover underlines, the primary button, focus rings, the favicon dot, and the contact email underline.
- No section uses numbered markers, ALL CAPS, or monospace type.
- Every claim, number, and name on the site comes from `content/`.
- Lighthouse accessibility score is 95 or higher on both Home and a case study page.
