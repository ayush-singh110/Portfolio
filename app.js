import {
  CRAFT_NOTE,
  CREDENTIALS,
  DOMAINS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TELEMETRY_HIGHLIGHTS,
} from "./data.js";

let activeDomain = "all";

/* --------------------------------------------------------------------------
   Top-Layer Exit Detection & Fallback (per modern-web-guidance)
   -------------------------------------------------------------------------- */
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(dialogEl) {
  if (!dialogEl.open) return;
  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute("data-closing", "");
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
    }
    if (!dialogEl.hasAttribute("data-closing")) return;
    dialogEl.removeAttribute("data-closing");
  }
  dialogEl.close();
}

function wireDialog(dialogEl, closeButtons = []) {
  dialogEl.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dialogEl);
  });

  dialogEl.addEventListener("click", (event) => {
    if (event.target === dialogEl) {
      closeTopLayer(dialogEl);
    }
  });

  closeButtons.forEach((btn) => {
    btn?.addEventListener("click", () => closeTopLayer(dialogEl));
  });
}

/* --------------------------------------------------------------------------
   Safe DOM Helpers
   -------------------------------------------------------------------------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function copyText(text, feedbackEl, label) {
  try {
    await navigator.clipboard.writeText(text);
    if (feedbackEl) feedbackEl.textContent = `Copied ${label}: ${text}`;
  } catch {
    if (feedbackEl) feedbackEl.textContent = `${label}: ${text}`;
  }
}

/* --------------------------------------------------------------------------
   Render Static & Dynamic Sections
   -------------------------------------------------------------------------- */
function renderHeroAndTelemetry() {
  const availability = document.getElementById("hero-availability");
  const summary = document.getElementById("hero-summary");
  const ghLink = document.getElementById("hero-github-link");
  const liLink = document.getElementById("hero-linkedin-link");
  const telemetryStrip = document.getElementById("telemetry-strip");

  if (availability) availability.textContent = PROFILE.availability;
  if (summary) summary.textContent = PROFILE.summary;
  if (ghLink) ghLink.href = PROFILE.githubUrl;
  if (liLink && PROFILE.linkedinUrl) liLink.href = PROFILE.linkedinUrl;

  if (telemetryStrip) {
    telemetryStrip.replaceChildren(
      ...TELEMETRY_HIGHLIGHTS.map((item) => {
        const cell = el("div", "telemetry-cell");
        const valRow = el("div", "telemetry-value-row");
        valRow.append(
          el("span", "telemetry-value", item.value),
          el("span", "telemetry-suffix", item.suffix)
        );
        cell.append(
          valRow,
          el("div", "telemetry-label", item.label),
          el("div", "telemetry-detail", item.detail)
        );
        return cell;
      })
    );
  }
}

function renderDomainFilters() {
  const container = document.getElementById("domain-filters");
  if (!container) return;

  container.replaceChildren(
    ...DOMAINS.map((dom) => {
      const btn = el("button", `filter-pill${activeDomain === dom.id ? " is-active" : ""}`);
      btn.type = "button";
      btn.dataset.domain = dom.id;
      btn.setAttribute("aria-pressed", String(activeDomain === dom.id));
      btn.append(el("span", "", dom.label), el("span", "filter-count", String(dom.count)));
      btn.addEventListener("click", () => setDomainFilter(dom.id));
      return btn;
    })
  );
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered =
    activeDomain === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === activeDomain);

  grid.replaceChildren(
    ...filtered.map((project) => {
      const card = el(
        "article",
        `project-card${project.featured && activeDomain === "all" ? " is-featured" : ""}`
      );

      const top = el("div");
      const metaRow = el("div", "project-card-top");
      metaRow.append(
        el("span", "project-index", `${project.index} // ${project.year}`),
        el("span", "domain-badge", project.domainLabel)
      );

      const title = el("h3", "project-title", project.title);
      const subtitle = el("p", "project-subtitle", project.subtitle);
      const summary = el("p", "project-summary", project.summary);
      top.append(metaRow, title, subtitle, summary);

      const metrics = el("div", "card-metrics");
      project.metrics.forEach((m) => {
        const chip = el("div", "metric-chip");
        chip.append(
          el("span", "metric-chip-val", m.value),
          el("span", "metric-chip-lbl", m.label)
        );
        metrics.appendChild(chip);
      });

      const tags = el("div", "tag-cloud");
      project.stack.slice(0, 5).forEach((tech) => {
        tags.appendChild(el("span", "tech-tag", tech));
      });

      const actions = el("div", "project-actions");
      const inspectBtn = el("button", "inspect-btn", "Inspect Architecture →");
      inspectBtn.type = "button";
      inspectBtn.addEventListener("click", () => openProjectDialog(project));

      const repoLink = el("a", "repo-link", "GitHub Repo ↗");
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";

      actions.append(inspectBtn, repoLink);
      card.append(top, metrics, tags, actions);
      return card;
    })
  );
}

function renderCraftBanner() {
  const banner = document.getElementById("craft-banner");
  if (!banner) return;

  const text = el("p");
  const strong = el("strong", "", `Side Craft · ${CRAFT_NOTE.title}: `);
  text.append(strong, document.createTextNode(CRAFT_NOTE.description));

  const link = el("a", "btn btn-secondary", "View Playerr on GitHub ↗");
  link.href = CRAFT_NOTE.repoUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  banner.replaceChildren(text, link);
}

function renderStackMatrix() {
  const grid = document.getElementById("stack-grid");
  if (!grid) return;

  grid.replaceChildren(
    ...SKILL_GROUPS.map((group) => {
      const card = el("div", "stack-card");
      card.dataset.accent = group.accent;

      const title = el("h3", "stack-card-title", group.category);
      const list = el("div", "stack-pill-list");
      group.items.forEach((item) => {
        list.appendChild(el("span", "stack-pill", item));
      });

      card.append(title, list);
      return card;
    })
  );
}

function renderCredentials() {
  const credList = document.getElementById("credentials-list");

  if (credList) {
    credList.replaceChildren(
      ...CREDENTIALS.map((item) => {
        const card = el("article", "timeline-item");
        const meta = el("div", "timeline-meta");
        meta.append(
          el("span", "timeline-kind", item.kind),
          el("span", "timeline-period", item.period)
        );
        card.append(
          meta,
          el("h3", "", item.title),
          el("p", "timeline-org", item.org),
          el("p", "timeline-detail", item.detail)
        );
        return card;
      })
    );
  }
}

function renderContactLinks() {
  const container = document.getElementById("contact-links");
  if (!container) return;

  const entries = [
    {
      label: "Email",
      value: PROFILE.email,
      actionLabel: "Copy",
      onClick: (btn) => {
        copyText(PROFILE.email, null, "Email").then(() => {
          btn.textContent = "Copied";
          setTimeout(() => (btn.textContent = "Copy"), 1800);
        });
      },
    },
    {
      label: "GitHub",
      value: "github.com/ayush-singh110",
      href: PROFILE.githubUrl,
      actionLabel: "Open ↗",
    },
    {
      label: "Location",
      value: PROFILE.location,
      actionLabel: "IST",
    },
  ];

  if (PROFILE.linkedinUrl) {
    entries.splice(2, 0, {
      label: "LinkedIn",
      value: PROFILE.linkedinUrl.replace(/^https?:\/\//, ""),
      href: PROFILE.linkedinUrl,
      actionLabel: "Open ↗",
    });
  }

  container.replaceChildren(
    ...entries.map((entry) => {
      const row = el("div", "contact-row");
      const info = el("div");
      info.append(
        el("span", "contact-row-label", entry.label),
        el("span", "contact-row-val", entry.value)
      );

      if (entry.href) {
        const a = el("a", "contact-copy-btn", entry.actionLabel);
        a.href = entry.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        row.append(info, a);
      } else if (entry.onClick) {
        const btn = el("button", "contact-copy-btn", entry.actionLabel);
        btn.type = "button";
        btn.addEventListener("click", () => entry.onClick(btn));
        row.append(info, btn);
      } else {
        row.append(info, el("span", "mono-dim", entry.actionLabel));
      }
      return row;
    })
  );
}

/* --------------------------------------------------------------------------
   Domain Lens Switching (View Transition Progressive Enhancement)
   -------------------------------------------------------------------------- */
function updateReadout() {
  const readout = document.getElementById("latent-readout");
  const domainMeta = DOMAINS.find((d) => d.id === activeDomain) ?? DOMAINS[0];
  if (readout) {
    readout.textContent = `ACTIVE_LENS: ${domainMeta.label.toUpperCase()} · ${domainMeta.count} INDEXED`;
  }

  document.querySelectorAll("#latent-node-buttons .node-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.domain === activeDomain);
  });
}

function setDomainFilter(nextDomain) {
  const target = activeDomain === nextDomain && nextDomain !== "all" ? "all" : nextDomain;
  const apply = () => {
    activeDomain = target;
    renderDomainFilters();
    renderProjects();
    updateReadout();
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !prefersReduced) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

/* --------------------------------------------------------------------------
   Case Study <dialog> Inspector
   -------------------------------------------------------------------------- */
const projectDialog = document.getElementById("project-dialog");

function openProjectDialog(project) {
  if (!projectDialog) return;

  document.getElementById("dialog-kicker").textContent =
    `${project.index} // ${project.domainLabel.toUpperCase()}`;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-subtitle").textContent = project.subtitle;

  const metricsEl = document.getElementById("dialog-metrics");
  metricsEl.replaceChildren(
    ...project.metrics.map((m) => {
      const chip = el("div", "metric-chip");
      chip.append(
        el("span", "metric-chip-val", m.value),
        el("span", "metric-chip-lbl", m.label)
      );
      return chip;
    })
  );

  const pipelineNodesEl = document.getElementById("dialog-pipeline-nodes");
  const inspectorEl = document.getElementById("dialog-pipeline-inspector");

  function selectStage(idx) {
    const stage = project.pipeline[idx];
    pipelineNodesEl.querySelectorAll(".pipeline-node-btn").forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === idx));
    });
    inspectorEl.replaceChildren(
      el("strong", "", `${stage.stage} — ${stage.node}: `),
      document.createTextNode(stage.detail)
    );
  }

  pipelineNodesEl.replaceChildren(
    ...project.pipeline.map((step, idx) => {
      const btn = el("button", "pipeline-node-btn");
      btn.type = "button";
      btn.role = "tab";
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.append(
        el("span", "pipeline-node-stage", step.stage),
        el("span", "pipeline-node-name", step.node)
      );
      btn.addEventListener("click", () => selectStage(idx));
      return btn;
    })
  );
  selectStage(0);

  const highlightsEl = document.getElementById("dialog-highlights");
  highlightsEl.replaceChildren(
    ...project.highlights.map((text) => el("li", "", text))
  );

  const stackEl = document.getElementById("dialog-stack");
  stackEl.replaceChildren(
    ...project.stack.map((tech) => el("span", "tech-tag", tech))
  );

  const repoLink = document.getElementById("dialog-repo-link");
  repoLink.href = project.repoUrl;

  projectDialog.removeAttribute("data-closing");
  projectDialog.showModal();
}

/* --------------------------------------------------------------------------
   Command Palette <dialog> (Ctrl+K)
   -------------------------------------------------------------------------- */
const paletteDialog = document.getElementById("palette-dialog");
const paletteInput = document.getElementById("palette-input");
const paletteList = document.getElementById("palette-list");

function getPaletteEntries() {
  const projectItems = PROJECTS.map((p) => ({
    kind: "Case Study",
    label: `${p.title} — ${p.subtitle}`,
    keywords: `${p.title} ${p.domainLabel} ${p.stack.join(" ")}`.toLowerCase(),
    run: () => openProjectDialog(p),
  }));

  const navItems = [
    {
      kind: "Section",
      label: "Jump to Selected Systems",
      keywords: "projects systems portfolio",
      run: () => document.getElementById("systems")?.scrollIntoView(),
    },
    {
      kind: "Section",
      label: "Jump to Technical Capability Matrix",
      keywords: "skills stack python pytorch langchain",
      run: () => document.getElementById("stack")?.scrollIntoView(),
    },
    {
      kind: "Section",
      label: "Jump to Hackathons & Certifications",
      keywords: "achievements hackathons certifications flipkart shell zelestra oracle",
      run: () => document.getElementById("credentials")?.scrollIntoView(),
    },
    {
      kind: "Action",
      label: `Copy Email (${PROFILE.email})`,
      keywords: "email contact copy",
      run: () => copyText(PROFILE.email, document.getElementById("hero-copy-feedback"), "Email"),
    },
    {
      kind: "External",
      label: "Open GitHub Profile (@ayush-singh110)",
      keywords: "github profile code",
      run: () => window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer"),
    },
    ...(PROFILE.linkedinUrl
      ? [
          {
            kind: "External",
            label: "Open LinkedIn Profile",
            keywords: "linkedin network profile resume",
            run: () => window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer"),
          },
        ]
      : []),
  ];

  return [...projectItems, ...navItems];
}

function renderPalette(query = "") {
  if (!paletteList) return;
  const q = query.trim().toLowerCase();
  const matches = getPaletteEntries().filter(
    (item) => !q || item.label.toLowerCase().includes(q) || item.keywords.includes(q)
  );

  if (matches.length === 0) {
    paletteList.replaceChildren(el("div", "mono-dim", "No matching systems or commands."));
    return;
  }

  paletteList.replaceChildren(
    ...matches.map((item) => {
      const btn = el("button", "palette-item");
      btn.type = "button";
      btn.role = "option";
      btn.append(el("span", "", item.label), el("span", "palette-item-kind", item.kind));
      btn.addEventListener("click", async () => {
        await closeTopLayer(paletteDialog);
        item.run();
      });
      return btn;
    })
  );
}

function openPalette() {
  if (!paletteDialog) return;
  paletteDialog.removeAttribute("data-closing");
  paletteInput.value = "";
  renderPalette("");
  paletteDialog.showModal();
  paletteInput.focus();
}

/* --------------------------------------------------------------------------
   Interactive Latent-Space Neural Canvas (Accessible + Pause Control)
   -------------------------------------------------------------------------- */
function initLatentCanvas() {
  const canvas = document.getElementById("latent-canvas");
  const toggleBtn = document.getElementById("toggle-canvas-btn");
  if (!canvas || !toggleBtn) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isRunning = !reducedMotion;
  let rafId = null;
  let pointer = { x: -999, y: -999 };

  const clusters = [
    { domain: "genai", color: "#4fd1c5", cx: 0.28, cy: 0.36 },
    { domain: "ml-ds", color: "#e8a849", cx: 0.7, cy: 0.35 },
    { domain: "dl-nlp", color: "#f2efe9", cx: 0.5, cy: 0.68 },
  ];

  const nodes = Array.from({ length: 24 }, (_, idx) => {
    const cluster = clusters[idx % clusters.length];
    const angle = (idx / 24) * Math.PI * 2;
    return {
      domain: cluster.domain,
      color: cluster.color,
      baseX: cluster.cx + Math.cos(angle) * 0.14,
      baseY: cluster.cy + Math.sin(angle) * 0.14,
      x: 0,
      y: 0,
      phase: idx * 0.65,
      radius: idx % 3 === 0 ? 4.2 : 2.8,
    };
  });

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(timeMs) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const t = timeMs * 0.0011;
    nodes.forEach((n) => {
      const driftX = isRunning ? Math.sin(t + n.phase) * 10 : 0;
      const driftY = isRunning ? Math.cos(t * 0.85 + n.phase) * 8 : 0;
      let px = n.baseX * w + driftX;
      let py = n.baseY * h + driftY;

      const dx = px - pointer.x;
      const dy = py - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 90) {
        const push = (1 - dist / 90) * 14;
        px += (dx / dist) * push;
        py += (dy / dist) * push;
      }
      n.x = px;
      n.y = py;
    });

    // Draw edges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          const highlighted =
            activeDomain === "all" || a.domain === activeDomain || b.domain === activeDomain;
          ctx.strokeStyle = highlighted
            ? `rgba(242, 239, 233, ${(1 - d / 120) * 0.24})`
            : `rgba(242, 239, 233, ${(1 - d / 120) * 0.05})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach((n) => {
      const active = activeDomain === "all" || n.domain === activeDomain;
      ctx.globalAlpha = active ? 0.95 : 0.22;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(n.x, n.y, active ? n.radius : n.radius * 0.78, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (isRunning) {
      rafId = requestAnimationFrame(draw);
    }
  }

  function syncToggleLabel() {
    toggleBtn.textContent = isRunning ? "Pause" : "Play";
  }

  toggleBtn.addEventListener("click", () => {
    isRunning = !isRunning;
    syncToggleLabel();
    if (isRunning) {
      rafId = requestAnimationFrame(draw);
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
      draw(0);
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    if (!isRunning) draw(0);
  });

  canvas.addEventListener("pointerleave", () => {
    pointer.x = -999;
    pointer.y = -999;
    if (!isRunning) draw(0);
  });

  window.addEventListener("resize", () => {
    resize();
    if (!isRunning) draw(0);
  });

  resize();
  syncToggleLabel();
  if (isRunning) {
    rafId = requestAnimationFrame(draw);
  } else {
    draw(0);
  }
}

/* --------------------------------------------------------------------------
   Clock, Scroll Progress Fallback & Form Wiring
   -------------------------------------------------------------------------- */
function initScrollFallback() {
  if (CSS.supports("animation-timeline", "scroll()")) return;
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;

  const update = () => {
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `IST ${formatted}`;
    } catch {
      clockEl.textContent = "IST";
    }
  };
  update();
  setInterval(update, 30000);
}

function initInteractions() {
  // Hero Copy Email
  document.getElementById("copy-email-hero")?.addEventListener("click", () => {
    copyText(PROFILE.email, document.getElementById("hero-copy-feedback"), "Email");
  });

  // Hero latent node chips
  document.querySelectorAll("#latent-node-buttons .node-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      setDomainFilter(chip.dataset.domain);
      document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Dialog wiring
  wireDialog(projectDialog, [
    document.getElementById("dialog-close-btn"),
    document.getElementById("dialog-close-footer-btn"),
  ]);
  wireDialog(paletteDialog, [document.getElementById("palette-close-btn")]);

  // Command palette triggers
  document.getElementById("open-palette-btn")?.addEventListener("click", openPalette);
  paletteInput?.addEventListener("input", (e) => renderPalette(e.target.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteDialog?.open) {
        closeTopLayer(paletteDialog);
      } else {
        openPalette();
      }
    }
  });

  // Contact Mailto Composer
  const form = document.getElementById("contact-composer");
  const statusEl = document.getElementById("composer-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const sender = String(data.get("sender") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = `From: ${sender}\n\n${message}`;
    const mailto = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (statusEl) {
      statusEl.textContent = "Opening default mail client...";
    }
  });
}

function init() {
  renderHeroAndTelemetry();
  renderDomainFilters();
  renderProjects();
  renderCraftBanner();
  renderStackMatrix();
  renderCredentials();
  renderContactLinks();
  updateReadout();
  initLatentCanvas();
  initScrollFallback();
  initClock();
  initInteractions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
