# Muhammad Farhan Iqbal — Portfolio

**Live site: https://farhaniqbal.online**

iOS 26/27 liquid-glass portfolio, dark theme, silver and black only.
Plain static files for GitHub Pages — no frameworks, no build step,
system fonts only (`-apple-system`, SF Pro style).

## Files

- `index.html` — all content and sections
- `style.css` — liquid glass / glassmorphism styles, responsive
- `app.js` — smooth scroll, glass navbar on scroll, reveal-on-scroll, subtle card tilt
- `assets/farhan.jpg` — profile photo, from https://farhaniqbal.online/assets/farhan.jpg
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Preview locally

No build step is needed — serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Opening `index.html`
directly from the file system also works, but serving it over HTTP
matches how GitHub Pages serves it.

## Publish on GitHub Pages

1. Create a public repository on GitHub (for example `portfolio`)
   — or use an existing repo.
2. Upload all files in this folder to the repository root
   (`index.html`, `style.css`, `app.js`, `README.md`, `.nojekyll`,
   and the `assets/` folder).
3. In the repository: **Settings → Pages → Deploy from a branch**,
   choose the `main` branch and the `/ (root)` folder, then Save.
4. The site will be live at
   `https://muhammadfarhaiqbal.github.io/` (or
   `https://muhammadfarhaiqbal.github.io/<repo-name>/` if the repo
   has a different name).

## Content

All content comes from Farhan's CV and https://farhaniqbal.online —
no invented jobs, experience, certificates or contact details.
Contact is email and GitHub only; no phone number is included.

- Name: Muhammad Farhan Iqbal (Farhan Iqbal Dhuddi)
- Tagline: Cybersecurity & Digital Forensics · Front-End Developer
- Location: Pakistan, PKT UTC+5
- GitHub: https://github.com/muhammadfarhaiqbal
- Email: mfarhaniqbal.devv@gmail.com
- Website: https://farhaniqbal.online

© 2026 Muhammad Farhan Iqbal
