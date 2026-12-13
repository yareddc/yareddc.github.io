# Portfolio site

A static, single-page portfolio. No build step, no dependencies.

## Add or edit a project

Edit `projects.js` only. Each entry in `projects` becomes a card. Set `featured: true` to show it at the top, and add any of `repo`, `demo` or `writeup` under `links`.

## Update the resume

Edit `resume.js`. It feeds the Experience section on the page and `resume.html`, the printable version. Then rebuild `resume.pdf` (the command is at the top of `resume.js`). Keep the phone number and street address out: this site is public.

## Preview locally

Open `index.html` in a browser, or run:

```powershell
python -m http.server 8080
```

and visit http://localhost:8080.

## Publish free on GitHub Pages

1. Create a public repo named `<your-username>.github.io` on GitHub.
2. Push this folder to it.
3. The site appears at `https://<your-username>.github.io` within a minute or two.

## Before publishing

- Fill in the `TODO`s in `projects.js` (name, email, LinkedIn).
- Check every `repo` link is public, or remove it. Private repos show a 404 to visitors.
- Don't link to anything containing API keys, tokens, `.env` files or account numbers.
