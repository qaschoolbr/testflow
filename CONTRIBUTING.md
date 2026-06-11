# Contributing to TestFlow

Thank you for helping improve **TestFlow** — the open QA training platform maintained by [QA School](https://github.com/qaschoolbr).

TestFlow provides interactive portals, mock APIs, and labs for practicing test automation (Cypress, Playwright, pytest, REST Assured, and more). Contributions that improve learning outcomes, reliability, and accessibility are welcome.

---

## Ways to contribute

| Area | Examples |
|------|----------|
| **Portals & labs** | New scenarios, better copy, UI fixes, `data-testid` coverage |
| **Interview bank** | New questions, improved answers, typo fixes in `public/interviews/` |
| **API / backend** | Mock endpoints in `src/modules/`, seed data, realistic edge cases |
| **Documentation** | README, portal guides, `QA-INTERVIEW-PREP.md` content |
| **Bug reports** | Broken routes, contrast issues, flaky demo behavior |

---

## Getting started

```bash
git clone https://github.com/qaschoolbr/testflow.git
cd testflow
npm install
npm start
```

Open **http://localhost:5050** and verify your change locally before opening a PR.

### Regenerate interview markdown

After editing questions in `public/interviews/js/` or `scripts/interviews/`:

```bash
npm run generate:interviews-extra   # rebuild interviews-questions-extra.js (PT)
npm run generate:interviews-en      # rebuild interviews-questions-en.js (EN)
npm run generate:interviews-md      # rebuild QA-INTERVIEW-PREP.md + QA-INTERVIEW-PREP-EN.md
npm run validate:interviews-en      # fail if EN still contains PT fragments
```

When adding **new** PT questions (beyond the 34 core overrides), refresh the English cache once:

```bash
npm run generate:interviews-en-cache   # fills scripts/interviews/interviews-en-cache.json
npm run generate:interviews-en
npm run generate:interviews-md
```

The portal defaults to **English**; use the language toggle or `?lang=pt` for Portuguese.

---

## Pull request guidelines

1. **Fork** the repo and create a branch from `main` (e.g. `feat/cypress-lesson-timeout`, `fix/a11y-contrast`).
2. **Keep scope focused** — one feature or fix per PR when possible.
3. **Match existing style** — vanilla HTML/CSS/JS on the frontend; ES modules on the backend.
4. **Prefer stable selectors** — use `data-testid` for interactive elements in labs.
5. **Do not commit secrets** — no `.env`, tokens, or real credentials.
6. **Do not commit local tooling** — `.claude/`, `.playwright-mcp/`, `node_modules/`, `uploads/` are gitignored.

### Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(interviews): add senior-level API security questions
fix(cypress): improve contrast on lab code blocks
docs(readme): add shop portal to quick reference table
chore: regenerate QA-INTERVIEW-PREP.md after question update
```

---

## Interview question contributions

When adding or editing interview questions:

- Include **category**, **level** (`junior` | `mid` | `senior`), **answer**, **bullets**, and **tip**.
- Write in **Brazilian Portuguese** (pt-BR) to match the existing bank.
- Avoid company-specific or confidential content.
- Run both generators so the portal and `QA-INTERVIEW-PREP.md` stay in sync.

Source files:

| File | Purpose |
|------|---------|
| `public/interviews/js/interviews.js` | Core questions (~34) |
| `scripts/interviews/interviews-bulk-data.mjs` | Bulk question templates |
| `scripts/interviews/interviews-hand-crafted.mjs` | Hand-written extras |
| `scripts/interviews/generate-interviews-extra.mjs` | Builds `interviews-questions-extra.js` |
| `scripts/interviews/interviews-core-en.mjs` | Hand-crafted EN for 34 core questions |
| `scripts/interviews/interviews-en-cache.json` | Machine-translated EN for remaining questions |
| `scripts/interviews/generate-interviews-en-cache.mjs` | Refreshes EN cache (network required) |

---

## Code of conduct

Be respectful and constructive. TestFlow is an educational project — prioritize clarity for learners over cleverness.

---

## Questions?

Open a [GitHub Issue](https://github.com/qaschoolbr/testflow/issues) for bugs, ideas, or questions. For interview content suggestions, label the issue `interviews` if available.

---

## License

By contributing, you agree that your contributions will be licensed under the same terms as the project (MIT).
