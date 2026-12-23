# Hydra VR

Landing page for a fictional virtual reality company. Single page built with React, TypeScript, Vite and styled-components, with desktop, tablet and mobile layouts.

[Versão em português](README.md)

```sh
npm ci
npm run dev
npm run build && npm run qa   # headless Chrome checks and screenshots in qa/saida
```

Tested with Node 24 and Chrome only. Outside macOS, set `CHROME=/path/to/chrome` for `npm run qa`.

Known limits: the contact form validates but sending is simulated, so nothing leaves the browser; some footer links and the social icons have no destination yet; the source photos are small.

Montserrat is licensed under the SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`).
