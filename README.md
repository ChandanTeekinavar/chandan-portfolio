# chandan-portfolio

Personal portfolio of **Chandan M Teekinavar**, DevOps Engineer.

The hero is a container yard: every tool I work with is a shipping container that a gantry crane drops into a pile. Visitors can grab and throw the containers, and selecting one shows what I did with that tool.

The page is laid out as a tour of the ship: the captain's deck (About), the cargo hold where containers are lowered in as you scroll (Skills), a sea route with a ship that follows your scroll (Experience), containers whose doors swing open and whose light comes on (Projects), and an enquiry office with a boarding pass (Contact).

A small cargo ship in the navigation bar tracks how far down the page you are. The light theme has a sun and drifting clouds behind the page; the dark theme is a night sky with a moon, glowing stars and falling stars.

## Stack

| Part | Choice | Why |
|---|---|---|
| Site generator | [Astro](https://astro.build) | Builds to plain static HTML and ships JavaScript only where a component needs it |
| Language | TypeScript | Typed content file, so a typo in the data fails loudly |
| Styling | Plain CSS with custom properties | No framework to download; light and dark themes are two sets of variables |
| Physics | [matter-js](https://brm.io/matter-js/) | Loaded on demand, after the page is readable |
| Fonts | Self-hosted through Fontsource | No requests to third-party font servers |
| Hosting | GitHub Pages | Free, and a static site needs no server |
| Delivery | GitHub Actions | Every push to `main` builds and publishes the site |

## Run it locally

Requires Node.js 22 or newer.

```sh
npm ci          # install dependencies
npm run dev     # dev server with live reload on http://localhost:4321
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

### In a container

The image is optional. It exists so the site can be run anywhere without Node.js; GitHub Pages does not use it.

```sh
docker build -t chandan-portfolio .
docker run --rm -p 8080:8080 chandan-portfolio
# open http://localhost:8080
```

The build is multi-stage: Node.js compiles the site, then the files are copied into an unprivileged nginx image that runs as a non-root user on port 8080.

## Edit the content

All text on the site lives in one file: [`src/data/profile.ts`](src/data/profile.ts).

| To change | Edit |
|---|---|
| Name, role, tagline, email, links | `person` |
| The four results under the hero | `metrics` |
| About paragraphs | `about` |
| Containers in the yard and what each one says | `stack` |
| Skill groups | `skills` |
| Jobs and their impact numbers | `experience` |
| Projects, results and diagrams | `projects` |
| Education and certifications | `education`, `certifications` |
| Contact section text | `contact` |

Other things you may want to change:

- **Resume:** replace `public/Chandan_Teekinavar_DevOps_Resume.pdf`. If the file name changes, update `person.resumeFile`.
- **Photo:** put a head-and-shoulders photo in `public/` and set `person.photo` to its file name. It appears in the About section in place of the monogram.
- **Colours and fonts:** the variables at the top of `src/styles/global.css`.
- **Link preview image:** `public/og.png` (1200 x 630).

## Deploy

### GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The `Deploy to GitHub Pages` workflow builds the site and publishes it.

The workflow reads the Pages URL and base path from GitHub, so the same build works for `https://<user>.github.io/chandan-portfolio/` and for a custom domain.

### Custom domain

1. Add the domain under **Settings > Pages > Custom domain** and create the DNS records GitHub shows.
2. Add a file `public/CNAME` containing only the domain name.
3. Push to `main`.

No code change is needed: the workflow picks up the new URL on the next run.

### Netlify

The site can also be served from Netlify. Link the repository to the Netlify project and set the production branch to `main`; `netlify.toml` holds the build command, the publish folder and the site address. Every merge to `main` then publishes to Netlify as well.

## Pipelines

| Workflow | Trigger | What it does |
|---|---|---|
| `.github/workflows/ci.yml` | Pull request | Builds the site and the container image |
| `.github/workflows/deploy.yml` | Push to `main`, or manual run | Builds the site and deploys it to GitHub Pages |

The deploy workflow has only the permissions Pages needs (`pages: write`, `id-token: write`, `contents: read`) and never runs two deployments at once.

## Project layout

```text
src/
  data/profile.ts      all content
  components/          one file per section, plus the container yard
  layouts/Base.astro   <head>, meta tags, fonts
  pages/index.astro    page assembly
  styles/global.css    theme variables and shared styles
public/                resume, icons, link preview image
docker/nginx.conf      web server config for the container image
Dockerfile             multi-stage build
.github/workflows/     CI and deploy pipelines
```

## Accessibility and performance

- Name, role and contact buttons are plain HTML and visible before any script runs.
- Every container is a real button: reachable with Tab, selectable with Enter or Space.
- Visitors who ask for reduced motion get a static stack of containers and no animation.
- The physics engine is loaded after the page is readable and stops when the pile is at rest or off screen.
