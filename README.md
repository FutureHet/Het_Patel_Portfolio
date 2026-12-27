# Het Patel — Engineering Portfolio

**Live Site:** https://futurehet.github.io/Het_Patel_Portfolio/  
**Resume PDF (CI-compiled):** https://futurehet.github.io/Het_Patel_Portfolio/Het_Patel_Resume.pdf

Zero-dependency static engineering portfolio showcasing backend systems, identity infrastructure, and applied AI work, paired with interactive architecture diagrams, live browser sandboxes, and an automated LaTeX-to-PDF resume build pipeline.

---

## Highlights
- **Interactive Architecture Case Studies:** Clickable SVG system diagrams with node-level trade-off explanations for the AI document-extraction pipeline, zero-downtime SOAP-to-REST migration, and `earnings-intel`.
- **Live Browser Labs:**
  - **LLM Numeric & Citation Validator Sandbox:** Client-side validator modeled on `earnings-intel/validator.py` testing grounded vs. hallucinated financial claims, chunk citations, and prohibited advisory language.
  - **Kafka Failover & Offset Lag Simulator:** Interactive broker/partition failover and consumer lag demo linked to [KafkaEngineSim](https://futurehet.github.io/KafkaEngineSim/).
- **Role-Focus Filter & `⌘K` Palette:** Highlight AI vs. Systems experience inline, jump between sections, or query grounded summaries via keyboard shortcut (`⌘K` / `Ctrl+K`).
- **Automated Resume Compilation:** GitHub Actions (`.github/workflows/deploy.yml`) compiles `resume/Het_Patel_Resume_Senior_Final.tex` via `xu-cheng/latex-action` and publishes `_site/Het_Patel_Resume.pdf` alongside the static site to GitHub Pages on every push to `main`.

---

## Structure
```text
.
├── index.html                           # Semantic layout, sections, labs, modals
├── style.css                            # Dark/light themes, responsive split-screen layout
├── main.js                              # Scrollspy, ⌘K palette, SVG diagrams, live labs, GitHub API feed
├── favicon.svg                          # Site icon
├── resume/
│   └── Het_Patel_Resume_Senior_Final.tex # LaTeX resume source compiled in CI
├── GITHUB_PROFILE_README.md             # Source copy of github.com/FutureHet profile README
└── .github/workflows/deploy.yml         # LaTeX build + GitHub Pages deployment
```

---

## Run Locally
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.
