# THE SIP — ScrollWorld

## Live Website

Live URL: [https://oliwiakmiecik22-arch.github.io/ScrollWorld/](https://oliwiakmiecik22-arch.github.io/ScrollWorld/)

GitHub repository: [oliwiakmiecik22-arch/ScrollWorld](https://github.com/oliwiakmiecik22-arch/ScrollWorld)

## Concept

THE SIP is an immersive scroll-driven journey through classic cocktails where every drink opens another surreal world.

The visitor moves through one continuous Magnific master film while the page maps scroll position to cinematic time. The result is neither a recipe catalogue nor eight separate pages: it is one reversible visual descent with optional history and recipe details.

## Screens and motion

Desktop opening and the Negroni chapter on mobile:

<img src="docs/images/the-sip-desktop.webp" alt="THE SIP opening portal on desktop" width="640"> <img src="docs/images/the-sip-mobile.webp" alt="Negroni chapter on a mobile screen" width="190">

[Watch the scroll-driven journey](docs/images/the-sip-scroll.webm) (short WebM recording, 2.7 MB). The screenshots and recording were captured from the running application.

## Purpose

The project explores how scrolling can become an editorial and cinematic control. It introduces classic cocktails, their stories, and their preparation while keeping generated visual storytelling at the center of the experience.

**Core message:** Every drink opens another world.

## Experience

Scroll through the opening portal and eight cocktail worlds in order: Negroni, Dirty Martini, Margarita, Mai Tai, Manhattan, Espresso Martini, Old Fashioned, and French 75.

Story and Recipe open optional reading panels for each cocktail. After the final portal, an eight-world archive lets visitors return to a selected cocktail; Replay returns to the beginning.

## Visual Direction

The visual language is surreal, psychedelic, retro-futuristic, cinematic, expressive, and maximalist. Highly saturated cocktail worlds contrast with a compact charcoal and vivid-magenta interface. Glass, liquid, chrome, crystal, fruit, mist, and portal light create continuity across otherwise distinct worlds.

The approved Magnific footage is the visual source of truth. The website does not recolor, filter, regenerate, or create fake scenery around the video.

## Interaction

ScrollTrigger maps page progress to one persistent 81-second video. Scrolling forward and backward seeks through the same film. The archive expands a selected image before returning to its corresponding point in the film. On mobile, a smaller video encode is used; reduced-motion mode presents still images instead.

## Technology

- React 18
- Vite 5
- GSAP 3 and ScrollTrigger
- Semantic HTML and responsive CSS
- Magnific
- Seedance 2.5
- ffmpeg and ffprobe media workflow
- H.264 MP4 delivery

## Video Pipeline

The approved visual master is `assets/video/cocktail-world-master-v2.mp4`. The browser uses `assets/video/cocktail-world-master-v2-scroll.mp4`.

Both files are 81.000 seconds, 1920×1080, 24 fps, H.264. The scroll encode contains a keyframe every 12 frames (0.5 seconds), making repeated forward and reverse browser seeking substantially more responsive than the irregular-GOP master.

The portal intro and approved Mai Tai woman/laser replacement were assembled into a new master without overwriting source clips. More detail is available in [the Magnific workflow](docs/magnific-workflow.md).

## Accessibility

- Story and recipe controls are buttons and do not depend on hover.
- Escape closes the reading panel; keyboard focus returns to its opener.
- Reduced-motion mode offers the cocktail worlds as still images with the same reading controls.
- Age acknowledgement and the storage notice are presented before the journey.

## Research and Planning

- [Interaction research](docs/research.md)
- [Final project plan](docs/project-plan.md)
- [Magnific production workflow](docs/magnific-workflow.md)
- [AI-assisted production workflow](docs/ai-workflow.md)
- [Submission audit](docs/submission-audit.md)

The root-level concept, storyboard, art-direction, asset-plan, and original technical-plan files are retained as historical pre-production artifacts. The documents above describe the final eight-cocktail implementation.

## Run Locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

The preview command serves the built `dist/` output. `dist/` and `node_modules/` are intentionally excluded from Git.

The public site is built and deployed from `main` by the GitHub Pages workflow in `.github/workflows/deploy-pages.yml`.

## Credits / Tools

- Visual generation and extension: Magnific with Seedance 2.5
- Frontend: React, Vite, GSAP, and ScrollTrigger
- Media inspection and encoding: ffmpeg and ffprobe
- AI-assisted coding, integration, testing, and documentation: Codex
- Creative direction, clip selection, approvals, interaction decisions, and final quality control: the student
- Method reference: [oso95/scroll-world](https://github.com/oso95/scroll-world/tree/main)

Third-party tools and reference projects remain the property of their respective creators. No reference-site assets, branding, or code are included in this project.
