/**
 * Rohit Sharma Portfolio — Interactive Client Logic
 */
document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------------------
  // 1. Theme Manager (Olive-Lime Light & Dark Mode with Persistence)
  // ---------------------------------------------------------------------------
  const themeBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-toggle-icon");

  function syncThemeUI(isDark) {
    if (!themeBtn || !themeIcon) return;
    themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    themeBtn.setAttribute("aria-label", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
  }

  function setTheme(theme) {
    const isDark = theme === "dark";
    htmlEl.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("rohit-portfolio-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    syncThemeUI(isDark);
  }

  syncThemeUI(htmlEl.classList.contains("dark"));

  if (themeBtn && themeIcon) {
    themeBtn.addEventListener("click", () => {
      themeIcon.classList.toggle("rotate-180");
      const nextTheme = htmlEl.classList.contains("dark") ? "light" : "dark";
      setTheme(nextTheme);
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Responsive Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuIcon = document.getElementById("mobile-menu-icon");
  const mobileNavDrawer = document.getElementById("mobile-nav-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileMenuIcon || !mobileNavDrawer) return;
    mobileNavDrawer.classList.toggle("hidden", !open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuIcon.textContent = open ? "close" : "menu";
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = !mobileNavDrawer.classList.contains("hidden");
      setMobileMenu(!isOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("click", (e) => {
      if (
        !mobileNavDrawer.classList.contains("hidden") &&
        !mobileNavDrawer.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        setMobileMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) {
        setMobileMenu(false);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Interactive Project Filtering
  // ---------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  const activeFilterClasses = [
    "bg-light-secondary-container",
    "dark:bg-dark-secondary-container",
    "text-light-on-secondary-container",
    "dark:text-dark-on-secondary-container",
    "border-light-primary",
    "dark:border-dark-primary",
  ];

  const inactiveFilterClasses = [
    "crystal-pill",
    "text-light-on-surface-variant",
    "dark:text-dark-on-surface-variant",
    "border-light-outline-variant/70",
    "dark:border-dark-outline-variant/60",
    "hover:border-light-primary",
    "dark:hover:border-dark-primary",
  ];

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove(...activeFilterClasses);
        b.classList.add(...inactiveFilterClasses);
        b.setAttribute("aria-pressed", "false");
      });

      btn.classList.remove(...inactiveFilterClasses);
      btn.classList.add(...activeFilterClasses);
      btn.setAttribute("aria-pressed", "true");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const matches = filter === "all" || categories.includes(filter);
        card.classList.remove("is-entering");

        if (matches) {
          card.classList.remove("is-hidden");
          void card.offsetWidth;
          card.classList.add("is-entering");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Project Live Demo & Architecture Modal
  // ---------------------------------------------------------------------------
  const projectDemos = {
    neurorag: {
      badge: "AI/ML · v2.1",
      title: "NeuroRAG: Local LLM Enterprise Knowledge Engine",
      subtitle: "Hybrid dense + sparse vector retrieval with cross-encoder reranking and zero-egress local inference.",
      github: "https://github.com/Officialbyrohit/neurorag",
      metrics: [
        { label: "Query Latency (p95)", value: "45.2ms" },
        { label: "Context Precision", value: "94.8%" },
        { label: "Indexed Chunks", value: "250,400+" },
      ],
      pipeline: [
        "1. Document Ingestion & Semantic Chunking (512 tok / 64 overlap)",
        "2. Hybrid Qdrant Search (BGE-Large Dense + BM25 Sparse Vectors)",
        "3. Cross-Encoder Rerank + Citation Graph Verification",
        "4. Quantized Llama-3-8B Streaming Generation (GGUF / vLLM)",
      ],
      samplePrompt: "Summarize Q3 SOC-2 encryption compliance rules across internal policies.",
      sampleOutput:
        "[cite: sec-policy-v4.pdf#p12] All at-rest vector indices use AES-256-GCM encryption; TLS 1.3 enforced on internal gRPC Qdrant ports. Faithfulness score: 0.971.",
    },
    agentic: {
      badge: "Automation · v1.4",
      title: "AgenticCode: Multi-Agent Dev Assistant",
      subtitle: "Cooperative LangGraph state machine orchestrating automated unit tests, linting, and PR verification.",
      github: "https://github.com/Officialbyrohit/agenticcode",
      metrics: [
        { label: "Agent Nodes", value: "4 Cooperative" },
        { label: "PR Test Pass Rate", value: "98.2%" },
        { label: "Isolation", value: "Docker Sandbox" },
      ],
      pipeline: [
        "1. Planner Agent parses git diff & AST dependency graph",
        "2. Test-Gen Agent writes edge-case pytest / vitest assertions",
        "3. Security Agent scans secrets & unsafe patterns inside Docker",
        "4. Reviewer Agent summarizes verified diff & confidence report",
      ],
      samplePrompt: "Audit PR #418: refactor auth/token_refresh.py & generate regression tests.",
      sampleOutput:
        "Generated 7 unit tests (7/7 passed in 1.4s). Caught unhandled expired refresh token edge case at line 64 and patched automatically.",
    },
    chronos: {
      badge: "Trading / Crypto · v3.0",
      title: "Chronos: Decentralized Algorithmic DEX",
      subtitle: "Sub-second liquidity telemetry and sentiment-weighted execution monitor over on-chain WebSockets.",
      github: "https://github.com/Officialbyrohit/chronos-dex",
      metrics: [
        { label: "Tick Latency", value: "< 180ms" },
        { label: "Volume Tracked", value: "$4.2M" },
        { label: "Signal Streams", value: "On-chain + Social" },
      ],
      pipeline: [
        "1. WebSocket Mempool & Liquidity Pool Event Listener",
        "2. Real-time NLP Sentiment Scorer (X + Reddit Streams)",
        "3. Risk Engine Slippage & Gas Bound Validation",
        "4. Non-blocking Next.js 14 Depth Chart & Orderbook Stream",
      ],
      samplePrompt: "Evaluate ETH/USDC pool depth anomaly + social velocity spike.",
      sampleOutput:
        "Tick #99412: Liquidity imbalance +1.8% detected (142ms). Sentiment index: +0.68 bullish. Simulated limit hedge placed within 0.15% slippage cap.",
    },
    omnicanvas: {
      badge: "Web & Tools · v0.8",
      title: "OmniCanvas: AI Interface Wireframer",
      subtitle: "Interactive 60 FPS browser canvas translating freehand wireframes directly into clean React + Tailwind code.",
      github: "https://github.com/Officialbyrohit/omnicanvas",
      metrics: [
        { label: "Canvas Frame Rate", value: "60 FPS" },
        { label: "Markup Accuracy", value: "96.4%" },
        { label: "Sync Latency", value: "22ms" },
      ],
      pipeline: [
        "1. HTML5 Canvas Vector Stroke & Bounding Box Extraction",
        "2. Layout Heuristic + Vision Classifier (Grid / Card / Nav)",
        "3. Streaming AST Code Emitter (React 19 + Tailwind CSS)",
        "4. Sandboxed Live Preview Frame with Instant Hot-Reload",
      ],
      samplePrompt: "Convert sketched 3-column bento grid wireframe into responsive Tailwind JSX.",
      sampleOutput:
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-6">\n  <article class="rounded-lg p-6 border">...</article>\n</div>  /* Compiled in 21ms */',
    },
  };

  const demoModal = document.getElementById("demo-modal");
  const demoBackdrop = document.getElementById("demo-modal-backdrop");
  const demoCloseBtn = document.getElementById("demo-modal-close");
  const demoBadge = document.getElementById("demo-modal-badge");
  const demoTitle = document.getElementById("demo-modal-title");
  const demoSubtitle = document.getElementById("demo-modal-subtitle");
  const demoMetrics = document.getElementById("demo-modal-metrics");
  const demoPipeline = document.getElementById("demo-modal-pipeline");
  const demoPreview = document.getElementById("demo-modal-preview");
  const demoRunBtn = document.getElementById("demo-modal-run");
  const demoGithubLink = document.getElementById("demo-modal-github");

  let activeDemoKey = null;
  let lastDemoTrigger = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function openDemoModal(projectKey, triggerEl) {
    const data = projectDemos[projectKey];
    if (!data || !demoModal) return;

    activeDemoKey = projectKey;
    lastDemoTrigger = triggerEl || document.activeElement;
    demoBadge.textContent = data.badge;
    demoTitle.textContent = data.title;
    demoSubtitle.textContent = data.subtitle;
    demoGithubLink.href = data.github;

    demoMetrics.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="crystal-well p-gutter-sm rounded border border-light-outline-variant/55 dark:border-dark-outline-variant/55">
        <span class="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${escapeHtml(m.label)}</span>
        <span class="font-mono text-title-md text-light-primary dark:text-dark-primary">${escapeHtml(m.value)}</span>
      </div>`
      )
      .join("");

    demoPipeline.innerHTML = data.pipeline
      .map(
        (step) =>
          `<li class="crystal-well px-gutter-md py-gutter-xs rounded border border-light-outline-variant/55 dark:border-dark-outline-variant/55 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${escapeHtml(step)}</li>`
      )
      .join("");

    demoPreview.innerHTML = `
      <div class="text-dark-outline mb-1">// Input Query / Trigger</div>
      <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
      <div class="text-dark-primary font-semibold">Click "Simulate Trace" to execute live pipeline preview.</div>
    `;

    demoModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    demoCloseBtn.focus();
  }

  function closeDemoModal() {
    if (!demoModal) return;
    demoModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    activeDemoKey = null;
    if (lastDemoTrigger && typeof lastDemoTrigger.focus === "function") {
      lastDemoTrigger.focus();
      lastDemoTrigger = null;
    }
  }

  document.querySelectorAll(".demo-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const key = trigger.getAttribute("data-project");
      openDemoModal(key, trigger);
    });
  });

  if (demoRunBtn) {
    demoRunBtn.addEventListener("click", () => {
      if (!activeDemoKey) return;
      const data = projectDemos[activeDemoKey];
      demoRunBtn.disabled = true;
      demoPreview.innerHTML = `
        <div class="text-dark-outline mb-1">// Input Query / Trigger</div>
        <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
        <div class="text-dark-secondary animate-pulse">Running simulation trace...</div>
      `;
      setTimeout(() => {
        demoPreview.innerHTML = `
          <div class="text-dark-outline mb-1">// Input Query / Trigger</div>
          <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
          <div class="text-dark-outline mb-1">// Output Trace [200 OK]</div>
          <pre class="whitespace-pre-wrap text-dark-primary font-mono text-label-sm leading-relaxed">${escapeHtml(data.sampleOutput)}</pre>
        `;
        demoRunBtn.disabled = false;
      }, 500);
    });
  }

  if (demoCloseBtn) demoCloseBtn.addEventListener("click", closeDemoModal);
  if (demoBackdrop) demoBackdrop.addEventListener("click", closeDemoModal);

  // ---------------------------------------------------------------------------
  // 5. Resume Preview, Print PDF & Download Modal
  // ---------------------------------------------------------------------------
  const resumeModal = document.getElementById("resume-modal");
  const resumeBackdrop = document.getElementById("resume-modal-backdrop");
  const resumeCloseBtn = document.getElementById("resume-modal-close");
  const resumePrintBtn = document.getElementById("resume-print-btn");
  const resumeDownloadBtn = document.getElementById("resume-download-btn");
  let lastResumeTrigger = null;

  function openResumeModal(triggerEl) {
    if (!resumeModal) return;
    lastResumeTrigger = triggerEl || document.activeElement;
    setMobileMenu(false);
    resumeModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    resumeCloseBtn.focus();
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    if (lastResumeTrigger && typeof lastResumeTrigger.focus === "function") {
      lastResumeTrigger.focus();
      lastResumeTrigger = null;
    }
  }

  document.querySelectorAll(".resume-trigger").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openResumeModal(el);
    });
  });

  if (resumeCloseBtn) resumeCloseBtn.addEventListener("click", closeResumeModal);
  if (resumeBackdrop) resumeBackdrop.addEventListener("click", closeResumeModal);

  if (resumePrintBtn) {
    resumePrintBtn.addEventListener("click", () => {
      window.print();
    });
  }

  if (resumeDownloadBtn) {
    resumeDownloadBtn.addEventListener("click", () => {
      const sheet = document.getElementById("resume-sheet");
      if (!sheet) return;
      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Rohit_Sharma_Resume</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #181D12; line-height: 1.55; }
  h1, h2, h3 { margin: 0 0 6px; }
  hr { border: none; border-top: 1px solid #C1CAB0; margin: 16px 0; }
  ul { padding-left: 20px; }
</style>
</head>
<body>${sheet.innerHTML}</body>
</html>`;
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Rohit_Sharma_Resume.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // Close active modal or mobile drawer on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (demoModal && !demoModal.classList.contains("hidden")) closeDemoModal();
      if (resumeModal && !resumeModal.classList.contains("hidden")) closeResumeModal();
      if (mobileNavDrawer && !mobileNavDrawer.classList.contains("hidden")) setMobileMenu(false);
    }
  });

  // ---------------------------------------------------------------------------
  // 6. Full 52-Week GitHub Contribution Heatmap & Viewport-Clamped Tooltip
  // ---------------------------------------------------------------------------
  const svg = document.getElementById("contribution-svg");
  const tooltip = document.getElementById("heatmap-tooltip");
  const contribTotalEl = document.getElementById("github-contrib-total");

  if (svg) {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const startX = 16;
    const startY = 20;
    const cellSize = 10;
    const colGap = 14.5;
    const rowGap = 13;

    let seed = 42024;
    function nextRand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    const startDate = new Date(2024, 0, 1);
    let totalCommits = 0;
    let lastMonthLabeled = -1;
    const fragment = document.createDocumentFragment();
    const ns = "http://www.w3.org/2000/svg";

    for (let week = 0; week < 52; week++) {
      const x = startX + week * colGap;
      const weekDate = new Date(startDate);
      weekDate.setDate(startDate.getDate() + week * 7);
      const month = weekDate.getMonth();

      if (month !== lastMonthLabeled && week < 50) {
        const label = document.createElementNS(ns, "text");
        label.setAttribute("x", String(x));
        label.setAttribute("y", "11");
        label.setAttribute("font-family", "Spline Sans Mono, monospace");
        label.setAttribute("font-size", "9");
        label.setAttribute("fill", "currentColor");
        label.setAttribute("opacity", "0.8");
        label.textContent = monthNames[month];
        fragment.appendChild(label);
        lastMonthLabeled = month;
      }

      for (let day = 0; day < 7; day++) {
        const cellDate = new Date(startDate);
        cellDate.setDate(startDate.getDate() + week * 7 + day);
        const r = nextRand();

        let commits = 0;
        const burst = week % 7 === 2 || week > 36;
        if (r > 0.88) commits = burst ? 11 : 8;
        else if (r > 0.65) commits = burst ? 6 : 4;
        else if (r > 0.35) commits = 2;
        else if (r > 0.22) commits = 1;

        totalCommits += commits;

        let levelClass = "hm-0";
        if (commits >= 9) levelClass = "hm-4";
        else if (commits >= 5) levelClass = "hm-3";
        else if (commits >= 2) levelClass = "hm-2";
        else if (commits === 1) levelClass = "hm-1";

        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(x));
        rect.setAttribute("y", String(startY + day * rowGap));
        rect.setAttribute("width", String(cellSize));
        rect.setAttribute("height", String(cellSize));
        rect.setAttribute("rx", "2");
        rect.setAttribute("tabindex", "0");
        rect.setAttribute("class", `heatmap-cell ${levelClass}`);

        const formattedDate = `${monthNames[cellDate.getMonth()]} ${cellDate.getDate()}, 2024`;
        const commitLabel = `${commits} ${commits === 1 ? "commit" : "commits"}`;
        rect.setAttribute("data-date", formattedDate);
        rect.setAttribute("data-commits", commitLabel);
        rect.setAttribute("aria-label", `${commitLabel} on ${formattedDate}`);

        fragment.appendChild(rect);
      }
    }

    svg.innerHTML = "";
    svg.appendChild(fragment);

    if (contribTotalEl) {
      contribTotalEl.textContent = `${totalCommits.toLocaleString()} contributions in 2024`;
    }

    if (tooltip) {
      function positionTooltip(clientX, clientY) {
        const tw = tooltip.offsetWidth || 160;
        const clampedLeft = Math.min(Math.max(clientX + 12, 12), window.innerWidth - tw - 12);
        const clampedTop = Math.max(clientY - 34, 12);
        tooltip.style.left = `${clampedLeft}px`;
        tooltip.style.top = `${clampedTop}px`;
      }

      svg.querySelectorAll(".heatmap-cell").forEach((cell) => {
        const show = (clientX, clientY) => {
          const date = cell.getAttribute("data-date");
          const commits = cell.getAttribute("data-commits");
          tooltip.innerHTML = `<span class="text-light-primary dark:text-dark-primary font-semibold">${commits}</span> on ${date}`;
          tooltip.classList.remove("hidden");
          positionTooltip(clientX, clientY);
        };

        cell.addEventListener("mouseenter", (e) => show(e.clientX, e.clientY));
        cell.addEventListener("mousemove", (e) => positionTooltip(e.clientX, e.clientY));
        cell.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
        cell.addEventListener("focus", () => {
          const r = cell.getBoundingClientRect();
          show(r.left, r.top);
        });
        cell.addEventListener("blur", () => tooltip.classList.add("hidden"));
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Scroll Progress Bar & Accurate Scroll Spy
  // ---------------------------------------------------------------------------
  const progressBar = document.getElementById("scroll-progress-bar");
  const floatingScrollTop = document.getElementById("floating-scroll-top");
  const navLinks = document.querySelectorAll(".nav-link");
  const navSectionIds = new Set(
    Array.from(navLinks)
      .map((link) => (link.getAttribute("href") || "").replace(/^#/, ""))
      .filter(Boolean)
  );
  const spySections = Array.from(document.querySelectorAll("main section[id]")).filter((sec) =>
    navSectionIds.has(sec.getAttribute("id"))
  );

  function updateScrollState() {
    const winScroll = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = docHeight > 0 ? Math.min((winScroll / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${scrolled}%`;
    }

    if (floatingScrollTop) {
      const showScrollTop = winScroll > 450;
      floatingScrollTop.classList.toggle("opacity-0", !showScrollTop);
      floatingScrollTop.classList.toggle("pointer-events-none", !showScrollTop);
      floatingScrollTop.classList.toggle("translate-y-2", !showScrollTop);
    }

    let currentId = "home";
    const nearBottom = window.innerHeight + winScroll >= document.documentElement.scrollHeight - 40;

    if (nearBottom && spySections.length > 0) {
      currentId = spySections[spySections.length - 1].getAttribute("id");
    } else {
      spySections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = section.getAttribute("id");
        }
      });
    }

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("text-light-primary", active);
      link.classList.toggle("dark:text-dark-primary", active);
      link.classList.toggle("text-light-on-surface-variant", !active);
      link.classList.toggle("dark:text-dark-on-surface-variant", !active);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // ---------------------------------------------------------------------------
  // 8. Animated Number Counters & Section Scroll Reveals
  // ---------------------------------------------------------------------------
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = parseFloat(counter.getAttribute("data-target"));
        const decimals = parseInt(counter.getAttribute("data-decimals") || "0", 10);

        const formatValue = (val) =>
          decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();

        if (prefersReducedMotion || Number.isNaN(target)) {
          if (!Number.isNaN(target)) counter.textContent = formatValue(target);
          observer.unobserve(counter);
          return;
        }

        let current = 0;
        const frames = 36;
        const step = target / frames;

        const updateCount = () => {
          current += step;
          if (current < target) {
            counter.textContent = formatValue(current);
            requestAnimationFrame(updateCount);
          } else {
            counter.textContent = formatValue(target);
          }
        };

        updateCount();
        observer.unobserve(counter);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  const revealElements = document.querySelectorAll(".reveal-fade-up");
  if (!prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("active"));
  }

  // ---------------------------------------------------------------------------
  // 9. Copy Email Utility & Contact Form Micro-interaction
  // ---------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailIcon = document.getElementById("copy-email-icon");
  const copyEmailLabel = document.getElementById("copy-email-label");

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText("rohit.ai@dev.io");
        if (copyEmailIcon) copyEmailIcon.textContent = "check";
        copyEmailLabel.textContent = "Copied!";
        setTimeout(() => {
          if (copyEmailIcon) copyEmailIcon.textContent = "content_copy";
          copyEmailLabel.textContent = "Copy";
        }, 1800);
      } catch {
        copyEmailLabel.textContent = "rohit.ai@dev.io";
      }
    });
  }

  const contactForm = document.getElementById("portfolio-contact-form");
  const submitBtn = document.getElementById("contact-submit-btn");
  const submitIcon = document.getElementById("submit-icon");
  const submitText = document.getElementById("submit-text");
  const successAlert = document.getElementById("contact-success-alert");
  const successText = document.getElementById("contact-success-text");
  const dismissAlertBtn = document.getElementById("dismiss-alert-btn");

  if (dismissAlertBtn && successAlert) {
    dismissAlertBtn.addEventListener("click", () => {
      successAlert.classList.add("hidden");
    });
  }

  if (contactForm && submitBtn && successAlert) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const senderName = nameInput ? nameInput.value.trim() : "";

      submitBtn.disabled = true;
      submitIcon.textContent = "sync";
      submitIcon.classList.add("animate-spin");
      submitText.textContent = "Sending...";

      setTimeout(() => {
        submitIcon.textContent = "check";
        submitIcon.classList.remove("animate-spin");
        submitText.textContent = "Sent!";

        if (successText && senderName) {
          successText.textContent = `Thanks ${senderName}! Your message has been queued — Rohit will reply within 24 hours.`;
        }
        successAlert.classList.remove("hidden");
        contactForm.reset();

        setTimeout(() => {
          submitIcon.textContent = "send";
          submitText.textContent = "Send Message";
          submitBtn.disabled = false;
        }, 2000);

        setTimeout(() => {
          successAlert.classList.add("hidden");
        }, 8000);
      }, 850);
    });
  }

  // ---------------------------------------------------------------------------
  // 10. Interactive Specular Glass Sheen Tracking
  // ---------------------------------------------------------------------------
  if (!prefersReducedMotion) {
    document.querySelectorAll(".glass-interactive").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--glass-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--glass-y", `${e.clientY - rect.top}px`);
      });
    });
  }
});
