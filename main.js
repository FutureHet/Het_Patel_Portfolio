// Spotlight cursor glow
const spotlight = document.getElementById("spotlight");
window.addEventListener("pointermove", (e) => {
  if (!spotlight) return;
  spotlight.style.setProperty("--mx", `${e.clientX}px`);
  spotlight.style.setProperty("--my", `${e.clientY}px`);
});

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
themeBtn?.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
});

// Strictly sequential scrollspy highlighting (01 -> 02 -> 03 -> 04 -> 05 -> 06)
const sections = Array.from(document.querySelectorAll("main > section.section"));
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

function setActiveNav(sectionId) {
  for (const link of navLinks) {
    link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
  }
}

let scrollTicking = false;
function updateActiveSection() {
  scrollTicking = false;
  if (!sections.length) return;

  // Snap to last section when scrolled to bottom of page
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
  if (nearBottom) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }

  // Pick the last section whose top crossed 30% down the viewport
  const triggerY = window.innerHeight * 0.3;
  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= triggerY) {
      activeId = section.id;
    } else {
      break;
    }
  }
  setActiveNav(activeId);
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateActiveSection);
    }
  },
  { passive: true }
);
window.addEventListener("resize", updateActiveSection, { passive: true });
for (const link of navLinks) {
  link.addEventListener("click", () => {
    const targetId = (link.getAttribute("href") || "").replace("#", "");
    if (targetId) setActiveNav(targetId);
  });
}
updateActiveSection();

// Grounded Q&A knowledge base (strictly from verified experience)
const QA_ENTRIES = [
  {
    keywords: ["rag", "llm", "ai", "document", "textract", "docusign", "genai"],
    answer:
      "At Goldman Sachs, Het architected an AI document-intelligence platform (DocuSign APIs, AWS Textract OCR, LLM services) with tuned vector-search retrieval and context packing across 16,000+ documents and 1,100 client accounts, plus human-in-the-loop annotation workflows."
  },
  {
    keywords: ["oauth", "oidc", "security", "iam", "auth", "gateway"],
    answer:
      "At Goldman Sachs, Het designed automated OAuth 2.0/OIDC vendor provisioning and delegate management for 1,000+ business users, cutting unauthorized access attempts by 17% and potential API security incidents by 25%."
  },
  {
    keywords: ["soap", "rest", "microservices", "java", "spring", "kafka"],
    answer:
      "Het led the migration of legacy SOAP APIs to high-concurrency Java/Spring Boot RESTful microservices with versioned contracts and backward-compatible rollouts for zero disruption, and built KafkaEngineSim + earnings-intel."
  },
  {
    keywords: ["c++", "samsung", "speech", "ml", "pytorch"],
    answer:
      "At Samsung R&D (Bangalore), Het built C++/Python MFCC feature-extraction pipelines (24 features) on Common Voice audio and trained CNN/TDNN speech models for Bixby, reaching 82% accuracy."
  },
  {
    keywords: ["anthropic", "cert", "mcp", "claude"],
    answer:
      "Het holds two Anthropic certifications (Dec 2026): 'Claude Academy: Claude on Google Cloud' (MCP, Claude Code) and 'Claude Academy: AI Fluency: Framework and Foundations'."
  }
];

const COMMANDS = [
  { label: "01 · Jump to About", action: () => (location.hash = "#about") },
  { label: "02 · Jump to Experience", action: () => (location.hash = "#experience") },
  { label: "03 · Jump to Projects & Interactive Lab", action: () => (location.hash = "#projects") },
  { label: "04 · Jump to Live GitHub Repos", action: () => (location.hash = "#github-live") },
  { label: "05 · Jump to Writing & Engineering Notes", action: () => (location.hash = "#writing") },
  { label: "06 · Jump to Stack & Anthropic Certifications", action: () => (location.hash = "#skills") },
  { label: "Copy Email (hetpatel30401@gmail.com)", action: () => navigator.clipboard?.writeText("hetpatel30401@gmail.com") },
  { label: "Open GitHub (FutureHet)", action: () => window.open("https://github.com/FutureHet", "_blank", "noreferrer") },
  { label: "Open LinkedIn", action: () => window.open("https://linkedin.com/in/het-patel-913877172", "_blank", "noreferrer") }
];

const backdrop = document.getElementById("cmd-backdrop");
const input = document.getElementById("cmd-input");
const body = document.getElementById("cmd-body");

function openCmd() {
  if (!backdrop || !input) return;
  backdrop.hidden = false;
  backdrop.style.display = "flex";
  input.value = "";
  renderCmd("");
  input.focus();
}

function closeCmd() {
  if (!backdrop) return;
  backdrop.hidden = true;
  backdrop.style.display = "none";
}

function renderCmd(query) {
  if (!body) return;
  body.innerHTML = "";
  const q = query.trim().toLowerCase();

  if (q) {
    const match = QA_ENTRIES.find((item) => item.keywords.some((k) => q.includes(k)));
    if (match) {
      const ans = document.createElement("div");
      ans.className = "cmd-answer";
      ans.textContent = match.answer;
      body.appendChild(ans);
    }
  }

  const filtered = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q));
  for (const cmd of filtered) {
    const btn = document.createElement("button");
    btn.className = "cmd-item";
    btn.type = "button";
    btn.textContent = cmd.label;
    btn.addEventListener("click", () => {
      cmd.action();
      closeCmd();
    });
    body.appendChild(btn);
  }
}

document.getElementById("open-cmd")?.addEventListener("click", openCmd);
document.getElementById("close-cmd")?.addEventListener("click", closeCmd);
backdrop?.addEventListener("click", (e) => {
  if (e.target === backdrop) closeCmd();
});
input?.addEventListener("input", (e) => renderCmd(e.target.value));
window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    backdrop?.hidden ? openCmd() : closeCmd();
  } else if (e.key === "Escape") {
    closeCmd();
    closeCase();
  }
});

// --- ARCHITECTURE CASE STUDIES ---
const CASE_STUDIES = {
  "ai-doc": {
    title: "AI Document-Intelligence Platform (Goldman Sachs)",
    problem:
      "Advisors manually reviewed thousands of multi-page client documents for missing schedules and compliance gaps.",
    diagram:
      "[DocuSign APIs] --> [AWS Textract OCR] --> [Chunking + Context Packing]\n" +
      "                                                |\n" +
      "[Advisor Review UI + Citations] <-- [LLM Services + Vector Search]\n" +
      "        |\n" +
      "        +--> [Structured Corrections] --> [Eval & Fine-Tuning Dataset]",
    tradeoffs:
      "Used structured context-window packing and source-document citation anchors instead of ungrounded free-form summaries so advisors can verify every flagged item in seconds.",
    outcome:
      "Scaled across 16,000+ documents and 1,100 client accounts with a closed-loop human-in-the-loop dataset."
  },
  "soap-rest": {
    title: "Zero-Disruption SOAP-to-REST Migration (Goldman Sachs)",
    problem:
      "Legacy SOAP endpoints created tight coupling, inconsistent security controls, and scaling bottlenecks across downstream consumers.",
    diagram:
      "[Downstream Consumers] --> [Versioned API Gateway (OAuth 2.0 / OIDC)]\n" +
      "                                  |\n" +
      "             +--------------------+--------------------+\n" +
      "             v                                         v\n" +
      "   [New REST Microservices]                 [Legacy SOAP Adapter]\n" +
      "   (Java / Spring Boot)                     (Incremental Sunset)",
    tradeoffs:
      "Defined explicit API contracts, versioning, and backward-compatible rollout plans so consumers migrated incrementally without a risky big-bang cutover.",
    outcome:
      "Consolidated enterprise data access, standardized OAuth 2.0/OIDC security, and onboarded 1,000+ business users."
  },
  "earnings-intel": {
    title: "earnings-intel — Point-in-Time SEC Intelligence (Open Source)",
    problem:
      "LLMs frequently hallucinate financial figures or leak future restatements when querying SEC filings.",
    diagram:
      "[SEC EDGAR] --(<=5 rps)--> [XBRL Metrics Engine] ----> [Allowed Values]\n" +
      "     |                                                       |\n" +
      "     +--> [10-K/10-Q Chunker] --> [pgvector + FTS + RRF] --> [LLM] --> [Validator]",
    tradeoffs:
      "Separated deterministic XBRL math from LLM narrative synthesis; added a strict post-generation validator that flags any number not in the computed XBRL set.",
    outcome:
      "Point-in-time (filed_date <= as_of) correctness, null + reason_code on missing tags, and CI regression gates."
  }
};

const caseBackdrop = document.getElementById("case-backdrop");
const caseTitle = document.getElementById("case-title");
const caseBody = document.getElementById("case-body");

function openCase(key) {
  const data = CASE_STUDIES[key];
  if (!data || !caseBackdrop || !caseTitle || !caseBody) return;
  caseTitle.textContent = data.title;
  caseBody.innerHTML = "";
  const blocks = [
    ["Problem", data.problem, false],
    ["Architecture Flow", data.diagram, true],
    ["Key Trade-offs", data.tradeoffs, false],
    ["Outcome", data.outcome, false]
  ];
  for (const [heading, text, isDiagram] of blocks) {
    const div = document.createElement("div");
    div.className = "case-block";
    const h4 = document.createElement("h4");
    h4.textContent = heading;
    div.appendChild(h4);
    const content = document.createElement(isDiagram ? "div" : "p");
    if (isDiagram) content.className = "case-diagram";
    content.textContent = text;
    div.appendChild(content);
    caseBody.appendChild(div);
  }
  caseBackdrop.hidden = false;
  caseBackdrop.style.display = "flex";
}

function closeCase() {
  if (!caseBackdrop) return;
  caseBackdrop.hidden = true;
  caseBackdrop.style.display = "none";
}

document.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const caseBtn = target.closest("[data-case]");
  if (caseBtn) {
    openCase(caseBtn.getAttribute("data-case"));
    return;
  }
  if (target.id === "close-case" || target === caseBackdrop) {
    closeCase();
  }
});

// --- MINI KAFKA FAILOVER & LAG LAB ---
const labBrokersEl = document.getElementById("lab-brokers");
const labStatusEl = document.getElementById("lab-status");

function initialLabState() {
  return {
    brokers: [
      { id: "broker-0", online: true, controller: true, leaderOf: [0] },
      { id: "broker-1", online: true, controller: false, leaderOf: [1] },
      { id: "broker-2", online: true, controller: false, leaderOf: [2] }
    ],
    produced: 0,
    consumed: 0
  };
}

let labState = initialLabState();

function renderLab() {
  if (!labBrokersEl || !labStatusEl) return;
  labBrokersEl.innerHTML = labState.brokers
    .map(
      (b) => `
    <div class="broker-node ${b.online ? "" : "offline"}">
      <div class="broker-head">
        <span>${b.id}</span>
        <span>${b.online ? (b.controller ? "CTRL" : "UP") : "DOWN"}</span>
      </div>
      <div>Partitions: ${b.leaderOf.length ? b.leaderOf.map((p) => "P" + p).join(", ") : "none"}</div>
    </div>`
    )
    .join("");
  const lag = Math.max(0, labState.produced - labState.consumed);
  labStatusEl.textContent = `Produced: ${labState.produced} | Consumed: ${labState.consumed} | Consumer Lag: ${lag}`;
}

document.getElementById("lab-produce")?.addEventListener("click", () => {
  labState.produced += 5;
  renderLab();
});

document.getElementById("lab-failover")?.addEventListener("click", () => {
  const online = labState.brokers.filter((b) => b.online);
  if (online.length <= 1) return;
  const victim = online[0];
  victim.online = false;
  victim.controller = false;
  const survivors = labState.brokers.filter((b) => b.online);
  survivors[0].controller = true;
  survivors.forEach((b) => (b.leaderOf = []));
  [0, 1, 2].forEach((p, idx) => survivors[idx % survivors.length].leaderOf.push(p));
  renderLab();
});

document.getElementById("lab-reset")?.addEventListener("click", () => {
  labState = initialLabState();
  renderLab();
});

setInterval(() => {
  if (labState.consumed < labState.produced) {
    labState.consumed += 1;
    renderLab();
  }
}, 450);

renderLab();

// --- LIVE GITHUB REPOS (CALLED ONCE ON PAGE LOAD) ---
async function loadGitHubRepos() {
  const grid = document.getElementById("github-repos");
  if (!grid) return;
  try {
    const res = await fetch("https://api.github.com/users/FutureHet/repos?sort=updated&per_page=10");
    if (!res.ok) throw new Error("GitHub API unavailable");
    const raw = await res.json();
    const repos = Array.isArray(raw)
      ? raw.filter((r) => !r.fork && r.name !== "FutureHet").slice(0, 4)
      : [];
    if (!repos.length) throw new Error("No repos");
    grid.innerHTML = repos
      .map((r) => {
        const liveUrl = r.homepage
          ? r.homepage
          : r.has_pages
            ? `https://futurehet.github.io/${r.name}/`
            : "";
        const liveLink = liveUrl
          ? `<a href="${liveUrl}" target="_blank" rel="noreferrer">Live Dashboard &#8599;</a>`
          : "";
        return `
      <div class="repo-card">
        <h4>${r.name}</h4>
        <p>${r.description ? r.description.slice(0, 95) : "Engineering repository"}</p>
        <div class="repo-meta">${r.language || "Code"} &middot; &#9733; ${r.stargazers_count}</div>
        <div class="repo-links">
          <a href="${r.html_url}" target="_blank" rel="noreferrer">Source Code &#8599;</a>
          ${liveLink}
        </div>
      </div>`;
      })
      .join("");
  } catch {
    grid.innerHTML = `<div class="repo-card"><h4>github.com/FutureHet</h4><p>View repositories, commits, and open-source work on GitHub.</p><div class="repo-links"><a href="https://github.com/FutureHet" target="_blank" rel="noreferrer">Source Code &#8599;</a></div></div>`;
  }
}

loadGitHubRepos();
