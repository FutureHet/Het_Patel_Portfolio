// Spotlight cursor glow
const spotlight = document.getElementById("spotlight");
window.addEventListener("pointermove", (e) => {
  if (!spotlight) return;
  spotlight.style.setProperty("--mx", `${e.clientX}px`);
  spotlight.style.setProperty("--my", `${e.clientY}px`);
});

// Theme toggle (persisted)
const rootEl = document.documentElement;
const savedTheme = localStorage.getItem("hp-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  rootEl.setAttribute("data-theme", savedTheme);
}
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", next);
  localStorage.setItem("hp-theme", next);
});

// Role emphasis switcher (All / AI Platform / Systems)
const focusStatusEl = document.getElementById("focus-status");
function setFocus(mode) {
  const safeMode = mode === "ai" || mode === "systems" ? mode : "all";
  document.body.setAttribute("data-focus", safeMode);
  document.querySelectorAll(".focus-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-focus") === safeMode);
  });
  if (focusStatusEl) {
    if (safeMode === "all") {
      focusStatusEl.textContent = "";
    } else {
      const label = safeMode === "ai" ? "AI Platform" : "Systems";
      const bulletCount = document.querySelectorAll(`[data-track="${safeMode}"]`).length;
      const cardCount = document.querySelectorAll(`[data-track-card="${safeMode}"]`).length;
      focusStatusEl.textContent = `Highlighting ${label}: ${bulletCount} bullets, ${cardCount} cards`;
    }
  }
}
document.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const focusBtn = target.closest(".focus-btn");
  if (focusBtn) {
    setFocus(focusBtn.getAttribute("data-focus") || "all");
  }
});
setFocus("all");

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
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
  if (nearBottom) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }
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

// --- COMMAND PALETTE & GROUNDED AI Q&A ---
const QA_ENTRIES = [
  {
    keywords: ["why", "hire", "ai", "rag", "llm", "document", "textract", "docusign", "genai", "pipeline"],
    answer:
      "At Goldman Sachs, Het built a Python document-extraction pipeline (DocuSign APIs, AWS Textract OCR, vector search, LLM APIs) across 16,000+ client documents for 1,100 accounts (estimated to save 16,500+ advisor hours annually), paired with a React review workflow that captures corrections as structured evaluation datasets."
  },
  {
    keywords: ["oauth", "oidc", "security", "iam", "auth", "gateway", "impact"],
    answer:
      "Het automated OAuth 2.0/OIDC vendor provisioning and delegate management for 1,000+ internal users at Goldman Sachs, reducing gateway authorization failures by 17%, and added multi-stage request validation and E2E API tests across internal REST gateways."
  },
  {
    keywords: ["distributed", "soap", "rest", "microservices", "java", "spring", "kafka", "systems", "backend"],
    answer:
      "Het migrated legacy SOAP services to versioned Java/Spring Boot REST microservices with zero unplanned downtime, cut average GitLab CI job duration by 20%, and built KafkaEngineSim and CS-Drive."
  },
  {
    keywords: ["earnings", "xbrl", "sec", "validator", "hybrid"],
    answer:
      "earnings-intel separates deterministic XBRL financial math from hybrid RAG (pgvector + Postgres FTS + RRF + bge-reranker-base), enforcing point-in-time filing dates and a strict numeric/citation validator."
  },
  {
    keywords: ["c++", "samsung", "speech", "ml", "pytorch"],
    answer:
      "At Samsung R&D (Bengaluru), Het built C++/Python audio pipelines extracting 24 MFCC and spectral features from Common Voice datasets, trained CNN/TDNN speech models for Bixby research, and prototyped a vocal-biomarker model."
  }
];

const COMMANDS = [
  { label: "01 · Jump to About", action: () => (location.hash = "#about") },
  { label: "02 · Jump to Experience", action: () => (location.hash = "#experience") },
  { label: "03 · Jump to Projects & Interactive Labs", action: () => (location.hash = "#projects") },
  { label: "04 · Jump to Live GitHub Repos", action: () => (location.hash = "#github-live") },
  { label: "05 · Jump to Writing & Engineering Notes", action: () => (location.hash = "#writing") },
  { label: "06 · Jump to Technical Stack", action: () => (location.hash = "#skills") },
  { label: "Download Resume PDF (Het_Patel_Resume.pdf)", action: () => window.open("Het_Patel_Resume.pdf", "_blank", "noreferrer") },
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
document.querySelectorAll("[data-prompt]").forEach((chip) => {
  chip.addEventListener("click", () => {
    if (!input) return;
    input.value = chip.getAttribute("data-prompt") || "";
    renderCmd(input.value);
    input.focus();
  });
});

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    backdrop?.hidden ? openCmd() : closeCmd();
  } else if (e.key === "Escape") {
    closeCmd();
    closeCase();
  }
});

// --- INTERACTIVE SVG ARCHITECTURE CASE STUDIES ---
const CASE_STUDIES = {
  "ai-doc": {
    title: "AI Document-Intelligence Platform (Goldman Sachs)",
    problem:
      "Advisors manually reviewed thousands of multi-page client documents for missing schedules and compliance gaps.",
    tradeoffs:
      "Used structured context-window packing and source-document citation anchors instead of ungrounded free-form summaries so advisors can verify every flagged item in seconds.",
    outcome:
      "Deployed across 16,000+ client documents for 1,100 accounts (estimated to save 16,500+ advisor hours annually) with a closed-loop evaluation dataset.",
    nodes: [
      { id: "n1", x: 10, y: 20, w: 120, h: 48, label: "DocuSign APIs", sub: "Ingestion", why: "Pulls signed multi-page client packets asynchronously with idempotent tracking." },
      { id: "n2", x: 165, y: 20, w: 130, h: 48, label: "AWS Textract", sub: "OCR + Layout", why: "Preserves tables, bounding boxes, and page coordinates for downstream citation pinning." },
      { id: "n3", x: 330, y: 20, w: 135, h: 48, label: "Vector Search", sub: "Retrieval", why: "Retrieves relevant document sections and preserves page citations within prompt token budgets." },
      { id: "n4", x: 500, y: 20, w: 125, h: 48, label: "LLM Services", sub: "Extraction", why: "Generates structured findings anchored strictly to source page/snippet citations." },
      { id: "n5", x: 245, y: 104, w: 155, h: 48, label: "Advisor UI", sub: "HITL Review", why: "Surfaces confidence-scored findings so advisors accept/correct directly inline." },
      { id: "n6", x: 440, y: 104, w: 165, h: 48, label: "Eval Datasets", sub: "Feedback Loop", why: "Stores advisor corrections as structured evaluation datasets to benchmark prompt and model updates." }
    ],
    edges: [
      [130, 44, 165, 44],
      [295, 44, 330, 44],
      [465, 44, 500, 44],
      [562, 68, 322, 104],
      [400, 128, 440, 128]
    ]
  },
  "soap-rest": {
    title: "Zero-Disruption SOAP-to-REST Migration (Goldman Sachs)",
    problem:
      "Legacy SOAP endpoints created tight coupling, inconsistent security controls, and scaling bottlenecks across downstream consumers.",
    tradeoffs:
      "Defined explicit API contracts, versioning, and backward-compatible rollout plans so consumers migrated incrementally without a risky big-bang cutover.",
    outcome:
      "Consolidated enterprise data access, standardized OAuth 2.0/OIDC security, and onboarded 1,000+ business users.",
    nodes: [
      { id: "s1", x: 10, y: 58, w: 130, h: 52, label: "Consumers", sub: "1,000+ users", why: "Enterprise apps & delegates calling consolidated data-access endpoints." },
      { id: "s2", x: 175, y: 58, w: 155, h: 52, label: "API Gateway", sub: "OAuth 2.0 / OIDC", why: "Centralizes auth, multi-stage request validation, and versioned routing (-17% gateway auth failures)." },
      { id: "s3", x: 375, y: 16, w: 185, h: 50, label: "REST Microservices", sub: "Java / Spring Boot", why: "Versioned REST services with clean OpenAPI contracts and incremental consumer adoption." },
      { id: "s4", x: 375, y: 100, w: 185, h: 50, label: "SOAP Adapter", sub: "Legacy Sunset", why: "Maintains backward compatibility during migration so zero consumers break." }
    ],
    edges: [
      [140, 84, 175, 84],
      [330, 74, 375, 41],
      [330, 94, 375, 125]
    ]
  },
  "earnings-intel": {
    title: "earnings-intel — Point-in-Time SEC Intelligence (Open Source)",
    problem:
      "LLMs frequently hallucinate financial figures or leak future restatements when querying SEC filings.",
    tradeoffs:
      "Separated deterministic XBRL math from LLM narrative synthesis; added a strict post-generation validator that flags any number not in the computed XBRL set.",
    outcome:
      "Point-in-time (filed_date <= as_of) correctness, null + reason_code on missing tags, and CI regression gates.",
    nodes: [
      { id: "e1", x: 10, y: 58, w: 115, h: 50, label: "SEC EDGAR", sub: "<=5 req/s cache", why: "Rate-limited fair-access adapter caching companyfacts JSON and filing HTML." },
      { id: "e2", x: 160, y: 14, w: 145, h: 48, label: "XBRL Engine", sub: "Deterministic", why: "Computes margins, TTM, and Q4 = FY - 9M YTD with filed_date <= as_of filtering." },
      { id: "e3", x: 160, y: 102, w: 145, h: 48, label: "Hybrid RAG", sub: "pgvector + FTS", why: "Fuses dense cosine and Postgres tsvector via RRF, reranked by bge-reranker-base." },
      { id: "e4", x: 345, y: 58, w: 115, h: 50, label: "LLM Client", sub: "Fake/Ollama/API", why: "Writes structured commentary strictly from supplied metrics and retrieved chunk IDs." },
      { id: "e5", x: 495, y: 58, w: 130, h: 50, label: "Validator", sub: "±0.5% + cites", why: "Flags any unverified number, invalid citation ID, or banned buy/sell/hold wording." }
    ],
    edges: [
      [125, 73, 160, 38],
      [125, 93, 160, 126],
      [305, 38, 345, 73],
      [305, 126, 345, 93],
      [460, 83, 495, 83]
    ]
  }
};

function buildArchSvg(study) {
  const svgNS = "http://www.w3.org/2000/svg";
  const wrap = document.createElement("div");
  wrap.className = "svg-wrap";

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 640 170");
  svg.setAttribute("class", "arch-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `${study.title} architecture diagram`);

  const defs = document.createElementNS(svgNS, "defs");
  const marker = document.createElementNS(svgNS, "marker");
  marker.setAttribute("id", "arrow-head");
  marker.setAttribute("markerWidth", "8");
  marker.setAttribute("markerHeight", "6");
  marker.setAttribute("refX", "7");
  marker.setAttribute("refY", "3");
  marker.setAttribute("orient", "auto");
  const poly = document.createElementNS(svgNS, "polygon");
  poly.setAttribute("points", "0 0, 8 3, 0 6");
  poly.setAttribute("fill", "currentColor");
  poly.setAttribute("opacity", "0.7");
  marker.appendChild(poly);
  defs.appendChild(marker);
  svg.appendChild(defs);

  for (const [x1, y1, x2, y2] of study.edges) {
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", String(x1));
    line.setAttribute("y1", String(y1));
    line.setAttribute("x2", String(x2));
    line.setAttribute("y2", String(y2));
    line.setAttribute("class", "arch-edge");
    line.setAttribute("marker-end", "url(#arrow-head)");
    svg.appendChild(line);
  }

  const detail = document.createElement("div");
  detail.className = "node-detail";

  function selectNode(node, groupEl) {
    svg.querySelectorAll(".arch-node").forEach((n) => n.classList.remove("selected"));
    groupEl.classList.add("selected");
    detail.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = `${node.label}: `;
    detail.appendChild(strong);
    detail.appendChild(document.createTextNode(node.why));
  }

  study.nodes.forEach((node, idx) => {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", "arch-node");
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", String(node.x));
    rect.setAttribute("y", String(node.y));
    rect.setAttribute("width", String(node.w));
    rect.setAttribute("height", String(node.h));
    rect.setAttribute("rx", "8");
    g.appendChild(rect);

    const t1 = document.createElementNS(svgNS, "text");
    t1.setAttribute("x", String(node.x + node.w / 2));
    t1.setAttribute("y", String(node.y + node.h / 2 - 2));
    t1.setAttribute("text-anchor", "middle");
    t1.textContent = node.label;
    g.appendChild(t1);

    const t2 = document.createElementNS(svgNS, "text");
    t2.setAttribute("x", String(node.x + node.w / 2));
    t2.setAttribute("y", String(node.y + node.h / 2 + 12));
    t2.setAttribute("text-anchor", "middle");
    t2.setAttribute("class", "sub");
    t2.textContent = node.sub;
    g.appendChild(t2);

    g.addEventListener("click", () => selectNode(node, g));
    g.addEventListener("mouseenter", () => selectNode(node, g));
    svg.appendChild(g);

    if (idx === 0) selectNode(node, g);
  });

  wrap.appendChild(svg);
  wrap.appendChild(detail);
  return wrap;
}

const caseBackdrop = document.getElementById("case-backdrop");
const caseTitle = document.getElementById("case-title");
const caseBody = document.getElementById("case-body");

function openCase(key) {
  const data = CASE_STUDIES[key];
  if (!data || !caseBackdrop || !caseTitle || !caseBody) return;
  caseTitle.textContent = data.title;
  caseBody.innerHTML = "";

  const addTextBlock = (heading, text) => {
    const div = document.createElement("div");
    div.className = "case-block";
    const h4 = document.createElement("h4");
    h4.textContent = heading;
    const p = document.createElement("p");
    p.textContent = text;
    div.appendChild(h4);
    div.appendChild(p);
    caseBody.appendChild(div);
  };

  addTextBlock("Problem", data.problem);

  const diagBlock = document.createElement("div");
  diagBlock.className = "case-block";
  const diagH4 = document.createElement("h4");
  diagH4.textContent = "Interactive Architecture (hover or click a node)";
  diagBlock.appendChild(diagH4);
  diagBlock.appendChild(buildArchSvg(data));
  caseBody.appendChild(diagBlock);

  addTextBlock("Key Trade-offs", data.tradeoffs);
  addTextBlock("Outcome", data.outcome);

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

// --- INTERACTIVE LAB 1: NUMERIC & CITATION VALIDATOR SANDBOX ---
// Synthetic fixture matching earnings-intel/src/earnings_intel/analysis/validator.py
const ALLOWED_SAMPLE = [120e9, 0.45, 0.125];
const EXPANDED_SAMPLE = ALLOWED_SAMPLE.flatMap((v) =>
  Math.abs(v) <= 10 ? [v, v * 100, v * 10000] : [v]
);
const VALID_CITATIONS = new Set(["chunk-mda-01"]);
const SCALE_FACTORS = { "": 1, "%": 1, bps: 1, k: 1e3, m: 1e6, b: 1e9, bn: 1e9, billion: 1e9, million: 1e6, thousand: 1e3 };
const NUM_REGEX = /(?<![A-Za-z0-9_])\$?(-?\d{1,3}(?:,\d{3})*(?:\.\d+)?|-?\d+(?:\.\d+)?)\s*(%|bps|billion|million|thousand|B|M|K|bn|mn)?(?![A-Za-z0-9_])/gi;
const ADVICE_REGEX = /\b(strong\s+buy|buy\s+rating|sell\s+rating|hold\s+rating|price\s+target|we\s+recommend\s+(?:buying|selling|holding))\b/i;

const VALIDATOR_PRESETS = {
  grounded: {
    text: "Quarterly revenue reached $120.0B with 45.0% gross margin, growing 12.5% YoY.",
    mda: true,
    fake: false
  },
  hallucinated: {
    text: "Quarterly revenue jumped to $148.5B with 51.2% gross margin.",
    mda: true,
    fake: true
  },
  advisory: {
    text: "Revenue was $120.0B; we assign a strong buy rating and $250 price target.",
    mda: false,
    fake: false
  }
};

function runValidator() {
  const inputEl = document.getElementById("val-input");
  const outEl = document.getElementById("val-output");
  const citeMda = document.getElementById("cite-mda");
  const citeFake = document.getElementById("cite-fake");
  if (!inputEl || !outEl) return;

  const text = inputEl.value || "";
  const cites = [];
  if (citeMda && citeMda.checked) cites.push("chunk-mda-01");
  if (citeFake && citeFake.checked) cites.push("chunk-fake-99");

  const findings = [];
  let checked = 0;
  let match;
  NUM_REGEX.lastIndex = 0;
  while ((match = NUM_REGEX.exec(text)) !== null) {
    const rawNum = match[1].replace(/,/g, "");
    const suffix = (match[2] || "").toLowerCase();
    const num = parseFloat(rawNum);
    if (Number.isNaN(num)) continue;
    if (suffix === "" && !rawNum.includes(".") && Number.isInteger(num) && num >= 1990 && num <= 2040) {
      continue;
    }
    const scaled = num * (SCALE_FACTORS[suffix] || 1);
    checked += 1;
    const ok = EXPANDED_SAMPLE.some((ref) => Math.abs(scaled - ref) <= Math.max(1e-6, Math.abs(ref) * 0.005));
    if (!ok) {
      findings.push(`UNVERIFIED_NUMBER: "${match[0].trim()}" is outside allowed XBRL fixture (±0.5%)`);
    }
  }

  if (ADVICE_REGEX.test(text)) {
    findings.push("ADVISORY_LANGUAGE: Prohibited buy/sell/hold or price-target wording detected");
  }
  if (!cites.length) {
    findings.push("MISSING_CITATION: Claim must cite at least one retrieved chunk_id");
  } else {
    const invalid = cites.filter((c) => !VALID_CITATIONS.has(c));
    if (invalid.length) {
      findings.push(`INVALID_CITATION: Unknown chunk_id(s): ${invalid.join(", ")}`);
    }
  }

  outEl.innerHTML = "";
  const badge = document.createElement("span");
  badge.className = `val-badge ${findings.length === 0 ? "ok" : "err"}`;
  badge.textContent =
    findings.length === 0
      ? `VERIFIED (${checked} numbers matched XBRL)`
      : `UNVERIFIED (${findings.length} finding${findings.length === 1 ? "" : "s"})`;
  outEl.appendChild(badge);

  if (findings.length > 0) {
    const ul = document.createElement("ul");
    ul.className = "val-list";
    for (const msg of findings) {
      const li = document.createElement("li");
      li.textContent = msg;
      ul.appendChild(li);
    }
    outEl.appendChild(ul);
  }
}

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = VALIDATOR_PRESETS[btn.getAttribute("data-preset") || ""];
    const inputEl = document.getElementById("val-input");
    const citeMda = document.getElementById("cite-mda");
    const citeFake = document.getElementById("cite-fake");
    if (!preset || !inputEl || !citeMda || !citeFake) return;
    inputEl.value = preset.text;
    citeMda.checked = preset.mda;
    citeFake.checked = preset.fake;
    runValidator();
  });
});
document.getElementById("val-run")?.addEventListener("click", runValidator);
runValidator();

// --- INTERACTIVE LAB 2: MINI KAFKA FAILOVER & LAG LAB ---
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
