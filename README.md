# Vijaya Sivanjan Kommuri — Portfolio

Source for my [static portfolio](https://darthaether.github.io/), focused on applied AI, NLP, backend engineering, and research software.

## Why

I wanted one place to explain what I have built, link to the original projects, and make the supporting research and limitations easy to find.

## What I built

I built the site's project, research, experience, and contact sections. The site links to my public work and includes a downloadable CV.

## How it works

- Vite builds the HTML, styles, scripts, and assets into `dist/`.
- JavaScript adds animations and interactions. The main content and hero statistics are available when JavaScript is disabled.
- GitHub Actions deploys the generated site to GitHub Pages from `main`.

## How to run

Use Node.js 22.12 or later on the Node.js 22 release line, or a newer supported release such as Node.js 24.

```bash
npm ci
npm run dev    # Local development
npm run build  # Build the production site
```

## Results and limitations

The live site provides an overview of my work. The outage-model benchmark shown on the site uses physics-informed synthetic outage targets. Source repositories contain project details and reproduction steps.

## What I'd do next

Keep project links and the downloadable CV current, and continue checking the mobile and keyboard experience when the site changes.
