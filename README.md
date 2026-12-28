# les yeux de key — Personal Portfolio

A one-page personal portfolio for Keylin, built with React and Vite. The visual direction is **Whimsical Studio**: botanical details, warm editorial typography, playful micro-interactions and a professional content structure.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project is configured for the GitHub user site `https://lesyeuxdekey.github.io/`.

1. Create a **public** repository named exactly `lesyeuxdekey.github.io` under the `lesyeuxdekey` account.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source if it is not already selected.
4. The workflow at `.github/workflows/deploy.yml` installs dependencies, builds the site and publishes `dist` on every push to `main`.
5. Check the **Actions** tab for the deployment result. The public site will be available at `https://lesyeuxdekey.github.io/` once the first deployment succeeds.

## Project structure

```text
.github/
  workflows/
    deploy.yml
public/
  favicon.svg
  images/
    keylin-portrait.webp
src/
  App.jsx
  main.jsx
  styles.css
index.html
package.json
vite.config.js
```

## Design notes

- Main palette: forest green `#263D32`, warm cream `#F3EEE3`, terracotta `#A65D4E`, wine `#783D48`, olive `#B5A77D`.
- Typography: Fraunces, DM Sans and Caveat.
- Responsive one-page layout with anchor navigation.
- Subtle hover states, small decorative animations and reduced-motion support.
- The hero combines Keylin's photograph with original CSS/SVG botanical decorations.

## Featured projects

- **Cerca Madrid** — a resource-finder prototype exploring opening-hours logic and accessible interfaces. Its current dataset contains fictional test entries; it must not be used to find real-world assistance.
- **WeCare** — a Java/Spring Boot web application connecting families and nannies through profiles, city-based search and booking requests.
- **Chamber of Trivia** — a quiz-game backend in progress, with question categories, difficulty, answer options and quiz-session scoring data. The repository does not yet present a complete playable game interface.

## Before publishing

The portrait in `public/images/keylin-portrait.webp` is part of the public website. Keep it only if you are comfortable making that photograph publicly accessible. Review contact details and external links before the first deployment.
