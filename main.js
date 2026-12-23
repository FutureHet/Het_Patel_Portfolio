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

// Active nav highlight on scroll
const sections = document.querySelectorAll("main .section");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => {
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    }
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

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
  { label: "Jump to Experience", action: () => (location.hash = "#experience") },
  { label: "Jump to Projects (earnings-intel, KafkaEngineSim)", action: () => (location.hash = "#projects") },
  { label: "Jump to Stack & Anthropic Certifications", action: () => (location.hash = "#skills") },
  { label: "Copy Email (hetpatel30401@gmail.com)", action: () => navigator.clipboard?.writeText("hetpatel30401@gmail.com") },
  { label: "Open GitHub (FutureHet)", action: () => window.open("https://github.com/FutureHet", "_blank") },
  { label: "Open LinkedIn", action: () => window.open("https://linkedin.com/in/het-patel-913877172", "_blank") }
];

const backdrop = document.getElementById("cmd-backdrop");
const input = document.getElementById("cmd-input");
const body = document.getElementById("cmd-body");

function openCmd() {
  if (!backdrop || !input) return;
  backdrop.hidden = false;
  input.value = "";
  renderCmd("");
  input.focus();
}

function closeCmd() {
  if (backdrop) backdrop.hidden = true;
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
  }
});
