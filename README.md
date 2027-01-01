# Ramprasad V — Portfolio

React 18 + TypeScript + Vite, plain CSS. Pre-rendered to static HTML at build time, so it deploys
to Vercel as a static site: no server, no database, no environment variables required.

## Run it on Windows

1. Install **Node.js LTS** from https://nodejs.org, then close and reopen any terminal.
2. Right-click the ZIP → **Extract All…**
3. Open the extracted `Ramprasad-V-Portfolio` folder (the one that contains `package.json`).
4. Click the File Explorer address bar, type `cmd` and press Enter.
5. Run:

```bat
npm install
npm run dev
```

Open the address it prints (normally http://localhost:5173). Press `Ctrl + C` to stop.

To test the real production build:

```bat
npm run build
npm run preview
```

The finished site is in the new `dist` folder. Don't double-click `dist\index.html`: it has to be
served, which `npm run preview` does (http://localhost:4173).

If PowerShell says *running scripts is disabled*, use Command Prompt (step 4) instead.

## First deployment on Vercel

### Option A: Vercel CLI (no GitHub needed)

In the same folder:

```bat
npx vercel login
npx vercel
npx vercel --prod
```

`npx vercel` asks a few questions the first time: set up and deploy **Yes**, link to an existing
project **No**, pick a name, code directory `./`. Vercel detects **Vite**; keep the defaults.
The last command publishes the production site and prints its address.

### Option B: GitHub import

1. Create a repository (it can be private) and upload the project **without** `node_modules` or `dist`.
2. On https://vercel.com choose **Add New → Project** and import it.
3. Framework preset **Vite**, build command `npm run build`, output directory `dist`. Click **Deploy**.

### After deploying

- Send yourself one message through the contact form and check the inbox **and spam folder** of the
  address your Web3Forms key is registered to.
- Run `npx vercel --prod` once more (or redeploy) if social-preview links are missing: the site reads
  its production address from Vercel at build time.
- With a custom domain, add `VITE_SITE_URL=https://your-domain` in Vercel → Settings →
  Environment Variables, then redeploy.
- Add your domain in the Web3Forms settings if your plan offers domain restriction.

## What changed in this version

- Obsidian and warm ivory palette, set as CSS variables in `tokens.css`; Sora, Manrope and IBM Plex Mono.
- Hero: your photograph with Interface, API and Data layers behind it that respond to pointer and scroll.
  Three.js, the floating cubes and the scrolling ticker are removed.
- Each project has a case study: problem, solution, your contribution, features and architecture.
- Skills, About, Internships and Certifications have their own layouts.

## Needs your own setup or files

| Item | Status |
|---|---|
| Contact form (Web3Forms) | Key already set. Send one real test message after deploying. |
| Site address for canonical and social tags | Filled in by Vercel; set `VITE_SITE_URL` for a custom domain. |

## Editing content

| What | Where |
|---|---|
| Section order and numbering | `src/config/sections.ts` (the single source; register new components in `src/App.tsx`) |
| Name, LinkedIn, resume path, form key | `src/config/site.ts` |
| Internships, projects, skills, education | `src/data/` |
| Certificates | `src/data/certificates.ts` |
| Hero photograph and the layer planes behind it | `public/images/ramprasad-v-portrait-*`, `src/components/HeroPhoto.tsx` |
| Project gallery and concept previews | `src/sections/Projects.tsx`, `src/components/ProjectPreview.tsx` |
| About text, interests | `src/sections/About.tsx` |
| Project demos | `src/components/overlays/ProjectDemo.tsx` (sample data only) |
| Colours and type | `src/styles/tokens.css` |

**Internship certificates / LORs:** put the PDFs in `public/documents/`, then set `certificateUrl` /
`lorUrl` in `src/data/experience.ts`.

**Project links and screenshots:** set `liveUrl`, `sourceUrl` or `screenshot` in `src/data/projects.ts`.

**New certificate:** add the file to `public/certificates/additional/`, a small and a large `.webp`
image named after its `id` to `certificates/previews/` and `certificates/large/`, and one entry in
`certificates.ts`.

**New resume:** (mask email and CGPA in the preview image again) replace `public/documents/Ramprasad_V_Resume.pdf` **and** the page image
`public/images/resume/resume-page-1.webp` (the on-site preview is an image of the PDF). For more
pages, list them in `resumePages` in `site.ts`.

## Privacy notes

- The site's text, metadata and JavaScript contain no email address, phone number or CGPA.
- Your **resume PDF** still contains your email and CGPA, and anyone can download it. Both are masked
  in the on-site preview image only.
- The certificate files are public too, including roll numbers and the photo on NPTEL certificates.
- The Web3Forms access key is visible in the browser by design. It is not a secret. The hidden
  `botcheck` field reduces simple spam but cannot stop a determined sender.

`THIRD_PARTY_NOTICES.md` credits the Java icon, fonts and animation library. `docs/` is not deployed: it holds the original certificate file names and two unlisted duplicates.
Portfolio source code maintained on GitHub
