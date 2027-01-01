# My Portfolio Website

Personal full-stack portfolio website for **Vishal Gangwar**.

## Structure

- `index.html` — Main portfolio page
- `css/` — Modular section stylesheets
- `js/` — Client-side interactions (typewriter, scroll reveal, navbar, contact form, visitor counter)
- `assets/` — Static media (`pic.jpg`, `RESUME_2026.pdf`)
- `tests/validate-site.mjs` — Automated validation and hygiene test suite (zero dependencies, uses Node's built-in `node:test`)

> **Security notice:** The previously committed `README.zip` archive (which bundled `node_modules/`, duplicate nested folders, and a `.env` file) has been removed from this branch and its safe frontend assets were extracted cleanly. If that archived `.env` contained live credentials, please rotate them and consider purging the archive from Git history with [`git-filter-repo`](https://github.com/newren/git-filter-repo).

> **Note:** The contact form (`/api/contact`), visitor counter (`/api/stats/visit`), and `/admin/dashboard` link expect the optional Express + MongoDB backend when self-hosted.

## Verification

Run the automated checks locally (Node.js 22+):

```bash
node --test tests/validate-site.mjs
```

These checks run automatically on pushes and pull requests to `main` via `.github/workflows/ci.yml`.
