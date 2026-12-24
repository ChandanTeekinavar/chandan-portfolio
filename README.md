# chandan-portfolio

Personal portfolio of **Chandan M Teekinavar**, DevOps Engineer.

**Live site: <https://chandanteekinavar.netlify.app/>**

A second copy is published on GitHub Pages at <https://chandanteekinavar.github.io/chandan-portfolio/>. Share the Netlify address; it is the one on the resume.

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
| Hosting | Netlify, with GitHub Pages as a second copy | Both are free for a site like this, and a static site needs no server |
| Delivery | Netlify builds and GitHub Actions | Every merge to `main` publishes to both |

## Run it locally

Requires Node.js 22 or newer.

```sh
npm ci          # install dependencies
npm run dev     # dev server with live reload on http://localhost:4321
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

### In a container

The image is optional. It exists so the site can be run anywhere without Node.js; neither Netlify nor GitHub Pages uses it.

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

After any change, check it locally before you publish:

```sh
npm run build && npm run preview   # then open the URL it prints
```

### Update the resume

1. Export the new resume as a PDF.
2. Save it over `public/Chandan_Teekinavar_DevOps_Resume.pdf`, keeping the same file name.
3. If you want a different file name, also change `person.resumeFile` in `src/data/profile.ts`.
4. Open the site and click **Download resume** to confirm the new file opens.

The PDF is published as it is. Anything in it, such as a phone number, is public once the site is deployed.

### Update the photo

The photo appears on the ID card in the About section (the captain's deck). Two things control it:

- **The image file** is `public/chandan.webp`.
- **The setting** `person.photo` holds that file name. It is not a file or folder: it is the `photo: 'chandan.webp'` line inside `person` in [`src/data/profile.ts`](src/data/profile.ts).

To change the photo, replace the image file and keep the same name; no code change is needed.

1. Use a head-and-chest portrait. The card shows it at a 20:23 ratio (slightly taller than wide), so 800 x 920 pixels is a good size.
2. Crop it, shrink it and remove the camera metadata (location, device) in one command with ImageMagick:

   ```sh
   magick my-photo.jpg -auto-orient -gravity north -crop 20:23 +repage \
     -resize 800x920 -strip -quality 80 public/chandan.webp
   ```

   `-gravity north` keeps the top of the picture. If the crop cuts in the wrong place, crop the photo by hand first and then run the command.
3. If the file name is not `chandan.webp`, set `person.photo` in `src/data/profile.ts` to the new name.
4. To show the "CT" monogram instead of a photo, set `person.photo` to `''`.

### Add or change a job, project or skill

Everything below is in `src/data/profile.ts`. Copy an existing entry and edit it.

| To add | Where | Notes |
|---|---|---|
| A job | `experience` | Newest first. Mark the present one with `current: true`. `impact` holds the big numbers, `more` the plain bullets. |
| A project | `projects` | Each needs `problem`, `approach`, `results` and `tools`. Add `migration` rows for a before-and-after table, or `flow` steps for a pipeline strip. |
| A container in the yard | `stack` | `group` sets the colour: `cloud`, `delivery`, `platform`, `data` or `observability`. `fact` is the sentence shown when it is selected. |
| A skill group or item | `skills` | `tags` lists the `stack` ids that should outline this row when that container is selected. |
| A boarding pass line | `contact.pass` | The heading on the yellow stub is `contact.passStub`. |

### Change the look

- **Colours and fonts:** the variables at the top of `src/styles/global.css`. The light theme is the default set; the dark theme is the `[data-theme='dark']` set.
- **Sky:** the sun, moon, clouds and stars are in the "Night sky" block of `src/styles/global.css`.
- **Link preview image:** `public/og.png` (1200 x 630). This is the picture shown when the link is shared on LinkedIn or WhatsApp.
- **Browser tab icon:** `public/favicon.svg`, `public/favicon.png` and `public/apple-touch-icon.png`.

### Publish a change

`main` is what is live. Do not commit on it directly.

```sh
git checkout main && git pull
git checkout -b chore/update-resume        # a branch named for the change
# ...edit, then check with: npm run build && npm run preview
git add -A && git commit -m "chore(resume): update resume"
git push -u origin chore/update-resume
```

Open a pull request on GitHub. The CI workflow builds the site and the container image; when it is green, merge. Netlify and GitHub Pages then publish the change within a few minutes.

### Saved versions

Earlier designs are kept as git tags. To look at one: `git checkout <tag>`, then `npm ci && npm run dev`.

| Tag | Design |
|---|---|
| `v1.0-container-yard` | Container yard hero with plain sections |
| `v2.0-kubernetes-ship` | Adds the scroll scene of a crane loading a ship |
| `v3.0-ship-tour` | Every section is a part of the ship, with day and night skies. `main` adds later fixes |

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

### Netlify (the main address)

Link the repository to the Netlify project and set the production branch to `main`; `netlify.toml` holds the build command, the publish folder and the site address. Every merge to `main` then publishes to Netlify. If the address changes, update `SITE_URL` in `netlify.toml`.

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

## Copyright

Copyright © 2026 Chandan M Teekinavar. All rights reserved.

This repository is public so that you can see how the site is built. It is not open source: please do not reuse the design, code, text, photo or resume as your own without written permission. Third-party libraries and fonts keep their own licences.
