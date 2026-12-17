# Muhammad Okasha Rao — Portfolio Website

Source code for my personal portfolio website, hosted on GitHub Pages at **[mokasharao.github.io](https://mokasharao.github.io/)**.

I am a BS Physics student at NUST (Islamabad) focused on learning computational modelling, scientific simulation, numerical solvers, and physics-informed machine learning.

## Features

- **Zero-dependency static site:** Built with plain HTML, CSS, and vanilla JavaScript—no frameworks or build steps required.
- **Data-driven project cards:** All projects are managed from a single `PROJECTS` array in `projects.js`.
- **Cyclic image carousels:** Each project card supports multiple plots with arrow navigation, indicator dots, and mobile touch-swipe.
- **Direct technical assets:** Links out to GitHub repositories, YouTube demos, compiled LaTeX reports, and handwritten derivation notes.

## Repository Structure

```text
mokasharao.github.io/
├── index.html          # Page layout, navigation, bio, current work, skills, and footer
├── style.css           # Cool-blue theme, responsive grid, and carousel styles
├── projects.js         # Project entries and cyclic image carousel logic
├── icon.jpeg           # Browser tab favicon (δS = 0)
└── assets/
    ├── plots/          # Simulation figures and convergence plots
    └── docs/           # CV, LaTeX reports, and handwritten notes (PDF)
