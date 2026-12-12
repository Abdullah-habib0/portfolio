---
name: portfolio-build
description: How to code Abdullah's portfolio site (Next.js App Router, TypeScript, Tailwind v3.4) from PORTFOLIO_DESIGN.md, including adding the InvoiceProof and ShopCompass case studies. Make sure to use this skill whenever the user mentions the portfolio, PORTFOLIO_DESIGN.md, content/projects.ts, a case study, a project diagram, or the Vercel deploy of the site, and whenever you build, change, review, or deploy this repo or fix its styling, build, or lint problems. Use it together with PORTFOLIO_DESIGN.md, even for small edits.
---

# Portfolio build

## 1. Source of truth and precedence

- `PORTFOLIO_DESIGN.md` (repo root) defines the design, structure, and starting copy. Read all of it before writing code. If the file is missing, stop and tell the owner.
- This skill defines how to code it: process, code quality, adding projects, honesty rules, and verification.
- If the two conflict: the design file wins on anything visual or written on the site. This skill wins on process, code quality, verification, adding projects, and honesty.
- The design file says "do not ask questions". That applies to design and wording choices. It does not allow guessing facts. When a fact about a project is missing (section 5), leave a visible `EDIT` placeholder, keep going, and list it in the final report.
- Do not edit `PORTFOLIO_DESIGN.md` or this file. The owner maintains both.

## 2. Working loop

1. **Orient.** Run `git status`, `node -v`, and check which package manager the repo uses (lockfile). Never overwrite existing owner work. If there is no git repo, run `git init`.
2. **Build in the design file's order** (its section 11), one step at a time. Run the dev server and check each step before the next. Commit after each step.
3. **Get the two design-file projects (SatQuest, Shopping Assistant) fully working first.** Only then add InvoiceProof and ShopCompass (section 5). This proves the pipeline before you extend it.
4. **Verify** (section 6), then **report** (section 7).

## 3. Code rules

These keep a small site from turning into spaghetti. If you must break one, say why in the report.

**Structure**
- All copy and data live in `content/`. Components hold no copy except the fixed UI strings the design file specifies: section titles (Work, About, Experience, Contact; the Stack title), nav labels, the "Email me" button, "Read the case study", "All work", "Next project:", the skip link, the contact sentence "The quickest way to reach me is email.", and the footer line.
- Server components by default. `InView.tsx` is the only client component. If another one is truly required, justify it in the report.
- Page files are thin. They read content and params, then compose components. No layout logic or styling decisions beyond that.
- One component per file, with a named props type. No `any`. No non-null assertions (`!`) without a one-line reason.
- Keep components under about 120 lines and split them if they grow. Diagram files are the exception, because SVG is long.

**Diagrams** (these are the memorable element, so keep them tidy)
- Define each diagram's nodes and connectors as typed constants at the top of the file and render them by mapping. Do not scatter coordinates through the JSX.
- Put the shared pieces (arrowhead marker, node rectangle, label, signal path) in `components/diagrams/parts.tsx`. Do not copy them into each diagram.
- Give each diagram's marker a unique id derived from the diagram name (for example `arrow-satquest`). Several diagrams render on Home at once, and duplicate ids collide.
- Register diagrams in one place: `components/diagrams/index.ts` exports `diagrams: Record<Project["diagram"], ComponentType>`. `ProjectBlock` and the case-study page look diagrams up there. No `if` chains or `switch` on diagram names.
- Every diagram has `role="img"` and a plain-language `aria-label` that describes the flow.
- Color SVG with Tailwind classes, not hex: `fill-tint`, `stroke-ink`, `stroke-signal`, `fill-ink`, `fill-slate`. They resolve to the design tokens because the config replaces the default colors. If a SVG presentation attribute needs a color, use `currentColor` or a class, never a hex value.
- Keep the label style (Archivo, 15px, weight 500) in one shared class or in `parts.tsx`, not repeated per node.

**Styling**
- Use only the tokens and classes the design file defines (`.link`, `.button`, `.t-*`, the colors in `tailwind.config.ts`). Repeated style bundles become a class in `@layer components`, not a long class string pasted in several places.
- No inline `style` except SVG presentation attributes and the `clamp()` font sizes the design file requires. No hex values in components.
- Follow the design file's bans exactly (gradients, shadows, `ring-*`, `divide-*`, uppercase, monospace, pill tags, arrows in links, opacity modifiers on the tokens, and so on).
- Under 900px, use Tailwind's arbitrary variant `max-[900px]:` (for example `px-20 max-[900px]:px-6`, `grid-cols-12 max-[900px]:grid-cols-1`). Do not add new breakpoints to the config.

**Routing and data**
- Every route is statically generated. Use `generateStaticParams` for `/work/[slug]` and `notFound()` for an unknown slug.
- In current Next.js versions `params` is a Promise. Check the installed version and `await` it in both the page and `generateMetadata`.
- No dependencies beyond Next.js, React, TypeScript, ESLint, Tailwind 3.4, postcss, and autoprefixer. Do not add packages. `next/image` is part of Next.js and is allowed.
- Case-study figures use `next/image` with explicit width and height, even though the design file says `<img>`. A plain `<img>` triggers a lint warning, and the design file requires lint to pass with no warnings. Report this as a deviation only if figures exist.

**Hygiene**
- No commented-out code, no `console.log`, no unused files or exports, and no TODOs. The only allowed markers are `EDIT` comments.
- Write copy in sentence case with no emoji, middle dots, or arrows.

## 4. Known setup traps

- `create-next-app` may install Tailwind v4. Replace it with v3.4 as the design file says. Check that `package.json` has `tailwindcss` `^3.4`, that `postcss.config` uses `tailwindcss` and `autoprefixer` (not `@tailwindcss/postcss`), and that no `@import "tailwindcss"` is left in `globals.css`.
- If `axes: ["wdth"]` is rejected for Archivo, use the fallback in the design file. The `font-stretch` rules then have no effect, which is fine.
- The scaffold leaves boilerplate. Delete the default `favicon.ico` (the design uses `app/icon.svg`), unused files in `public/`, and any `page.module.css`.
- Make sure `npm run lint` exists and works. If `next lint` is not available in the installed version, point the script at `eslint .` with `eslint-config-next`. Do not skip lint.
- Because the config replaces Tailwind's default colors, classes like `bg-gray-100` or `text-blue-500` silently produce nothing. If something looks unstyled, check for a default color class first.
- Check that "Abdullah" fits on one line at 1440px and at 390px before moving on from the hero.

## 5. Adding projects

The design file ships SatQuest and Shopping Assistant. Add the two below after them, in this order: InvoiceProof, then ShopCompass. Page order follows the array, so the owner can reorder by moving the objects.

**How to add any project**
1. Append the object to `content/projects.ts` using the existing `Project` type.
2. Add the new value to the `diagram` union in the type (`"invoiceproof"`, `"shopcompass"`).
3. Write `components/diagrams/<Name>Diagram.tsx` using the shared parts and the shared style from the design file's section 9 (`viewBox="0 0 960 320"`, 4px node corners, tint fill, ink 1.5px strokes, signal path 3px with `pathLength="1"` and class `signal-path`). Keep it to 6 nodes or fewer. The signal path follows the main flow and is drawn on top of the ink connectors.
4. Register it in `components/diagrams/index.ts`.
5. Run a build. Confirm `/work/<slug>` is generated, the Home block renders, and the "Next project" link wraps from the last project to the first.

**Honesty rules (strict)**
- Every fact, number, name, and link on the site comes from the design file or from the owner-supplied facts below. Do not invent metrics, users, clients, awards, benchmarks, or links.
- If a field is missing, use a short, true, neutral placeholder with an `// EDIT:` comment, and list it in the report. Never use lorem ipsum.
- Leave `metrics` out of a project unless real numbers are supplied.
- Demo data must be described as demo data. Never put real customer, client, or invoice data in copy, figures, or diagrams unless the owner says it is cleared.
- A blank field written as "none" means omit it. Do not print the word "none" on the site, and do not render an empty section.
- Obey "Anything not to claim" for the project. It is a constraint, not content.

**Section mapping.** Each project's `sections` come from the owner's fields. Use these headings, in this order, and skip any whose source is empty.

| Heading | Source | Format |
|---|---|---|
| The problem (InvoiceProof) / What it is (ShopCompass) | Problem it solves / What it is | `body` |
| How it works | How it works | `body` for prose, or `facts` with one step per item in order. Write each step as a plain sentence with no numbers |
| What is included | Features | `facts` |
| About the data | Scope note | `body` |
| Stack | Stack | `facts`, only if the owner gave a role for each tool (for example "Backend: FastAPI"). Otherwise skip this section, because the stack line already shows it |
| Results | Real numbers | `body` or `facts`, only if numbers were supplied |

The `summary`, `year`, `context`, `stack`, `links`, and `metrics` fields fill from the matching owner fields. Put an `// EDIT:` comment on any field the owner marked as unconfirmed.

**InvoiceProof**

- Required fields: Year, Context, One-line summary, Problem, How it works, Stack, Diagram flow. If any required field is blank, do not create the entry and do not invent what the project does. Finish everything else and report exactly which fields InvoiceProof is waiting on.
- Optional fields: Status and links, Real numbers, Figures. Leave out what is "none" or blank.
- Diagram: build it only from the owner's "Diagram flow". Use their boxes, their labels, and their main-flow path for the signal path. Do not add boxes. If more than 6 boxes are listed, stop at 6, merge nothing silently, and report it.
- Diagram layout: a linear flow runs left to right at mid-height. A side branch (for example a review step or a database) sits beneath the box it attaches to.

**ShopCompass**

Build it from the block below. Include the assistant (in the diagram, summary, and stack) only if the owner has set `Assistant live` to `yes`.

- Diagram geometry: three nodes in one row, about 220 by 64 each, with the left node near x=40, the center node near x=370, and the right node near x=700, all vertically centered above y=200. The caption sits in slate at the bottom left (about y=300). If the assistant is live, its node attaches beneath the storefront node with a short connector, and the caption stays below it.
- `aria-label`: "Diagram: a customer uses the storefront, which reads and writes data in Supabase with row-level security keeping each customer's data separate." Add the assistant to the label only if it is live.
- Stack line: Next.js, Supabase, Postgres. Do not add Python, FastAPI, or LangGraph unless the assistant is live.

## 6. Verification

A task is done only when you have run these and they pass. If you could not run something, say so. Never write "verified" for something you did not run.

- `npm run build` and `npm run lint` pass with no warnings.
- The build output lists a page for `/` and for every `/work/<slug>`.
- The design file's grep check (its section 12) returns nothing. Also search for hex colors and `style=` in `components/` and `app/` and confirm every hit is an allowed exception (the `clamp()` font sizes, SVG attributes, `globals.css` tokens).
- No Tailwind default color classes are used.
- Every diagram marker id is unique across `components/diagrams/`.
- Check Home and one case study in a browser at 1440px and 390px if you can take screenshots: the name fits on one line, nothing overflows horizontally, and the signal path draws once and shows fully drawn under reduced motion.
- Run Lighthouse accessibility on Home and one case study if you can. Report the scores. Aim for 95 or higher.
- Report local checks and deployed checks separately.

## 7. Final report

End with this, in plain language:

1. **Built:** what exists now, in a few lines.
2. **Checks:** each check you ran and its result. Say which ones you could not run.
3. **Placeholders:** every `EDIT` left in the code, with file and line, and anything waiting on the owner (for example InvoiceProof fields).
4. **Deviations:** anything you did differently from the design file, and why.
5. **Git:** branch, commits, pushed or not.

## 8. Authorization

**Freely:** create and edit files in the repo, install the allowed packages, run dev, build, lint, and tests, and commit.

**Ask first:** adding any other dependency, deploying to Vercel, pushing or merging, and changing the design tokens. No environment variables are needed for the deploy.

**Never:** invent facts about the owner or the projects, edit `PORTFOLIO_DESIGN.md` or this skill, commit `.env` files or secrets, use `--force`, or mark a check as passed that you did not run.

---

## Owner-supplied project facts

Everything on the site about these projects comes from here. The owner edits this section. Do not edit it yourself.

### ShopCompass (pre-filled, owner to confirm)

- slug: `shopcompass`
- Year: 2026
- Context: Personal project
- Live demo: https://shopcompass.vercel.app (render as a `links` entry labelled "Live demo")
- Repository link: none supplied (omit)
- Assistant live: no (change to `yes` only when the shopping assistant is deployed and working)
- Stack: Next.js, Supabase, Postgres. Add Python, FastAPI, and LangGraph only if the assistant is live.
- Summary (draft): A demo online store with real customer accounts, order and parcel tracking, and database-enforced privacy between customers. `// EDIT: confirm wording.`
- What it is: A demo e-commerce storefront built to show a complete customer experience end to end.
- How it works: Customers sign in through Supabase Auth. Sessions are refreshed on the server and stored in HttpOnly cookies. Postgres row-level security makes sure each customer can only read their own orders, favorites, and parcels.
- Features (for the facts list):
  - Catalog of 500 demo listings with search, filters, sorting, pagination, product details, and related products
  - Favorites that customers can save and remove
  - Order history, order details, warehouse items, and parcel information
  - Tracking timelines from seeded events
  - Shipping quotes calculated on the server from destination, weight, and dimensions
- Scope note: Listings, tracking events, and shipping rates are demo data. `// EDIT: confirm whether checkout and payments exist before saying anything about them. Until then, say nothing about either.`
- Metrics: one metric allowed, `500` labelled "Demo listings". `// EDIT: confirm.`
- Diagram `shopcompass`: left "Customer", center "Storefront (Next.js)", right "Supabase (Auth and Postgres)". Caption in slate below: "Row-level security keeps each customer's data separate". Signal path: Customer, Storefront, Supabase. If the assistant is live, add a node "Shopping assistant (FastAPI, LangGraph)" attached beneath the storefront.

### InvoiceProof (owner to fill in; leave blank fields as "none")

- slug: `invoiceproof`
- Year:
- Context (personal, client, internship, hackathon):
- One-line summary (what it does and for whom):
- Problem it solves (2 to 3 sentences):
- How it works (main steps in order):
- Stack (only what it actually uses):
- Status and links (live URL, GitHub, demo video):
- Real numbers (accuracy, speed, volume):
- Figures (file path under public/work and what each one shows; only sanitized or demo images):
- Diagram flow (inputs, steps, output; up to 6 boxes; which path is the main flow):
- Anything not to claim:
