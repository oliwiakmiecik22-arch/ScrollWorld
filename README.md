# THE SIP

A scroll-driven cinematic journey through eight cocktail worlds, combining generated visuals, motion and interactive storytelling.

[Explore the live experience](https://oliwiakmiecik22-arch.github.io/ScrollWorld/) · [Technical overview](docs/technical-overview.md) · [AI workflow](docs/ai-workflow.md)

![THE SIP Negroni scene, with cocktail controls over a cinematic world](docs/images/negroni-desktop.jpg)

[View the mobile scene](docs/images/negroni-mobile.jpg) · [See the Margarita world](docs/images/margarita-desktop.jpg) · [Download the scroll recording](docs/images/the-sip-scroll.webm) (WebM, 2.7 MB)

## Experience

Scroll forward or backward through one continuous film. A journey index lets visitors jump between cocktails; history and recipe panels offer context without interrupting the visual sequence.

I directed the visual concept, selected and approved clips, made interaction decisions and reviewed the final result. Magnific and Seedance were used for visual generation; Codex assisted with coding, integration, testing and documentation. See the [production workflow](docs/magnific-workflow.md) for details and credits.

## Design and implementation

React, Vite and GSAP ScrollTrigger map scroll progress to the current time of a persistent video. A short keyframe interval in the desktop encode supports seeking in both directions. The project includes a smaller mobile delivery file and an opening poster. The tracked video directory is roughly 296 MB, including source and master files; the desktop delivery file alone is roughly 99 MB. This makes bandwidth and loading time important considerations.

Buttons expose disclosure state, Escape closes panels, and focus styles support keyboard navigation. A reduced-motion mode uses still images and simplified transitions. These implementation features are not a substitute for an independent accessibility audit.

## Run locally

```bash
npm install
npm run dev
npm test
npm run build
```

The [technical overview](docs/technical-overview.md) retains the detailed implementation, media pipeline, deployment instructions and project credits. The site deploys from `main` via GitHub Pages.
