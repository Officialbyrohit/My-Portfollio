/**
 * Rohit Kumar Portfolio — Interactive Client Logic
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
  // 4. Credit Risk Interactive Sandbox & Architecture Demo Modal
  // ---------------------------------------------------------------------------
  const SANDBOX_DEFAULTS = {
    income: 80000,
    score: 760,
    dti: 20,
    loan: 20000,
  };

  const riskIncomeInput = document.getElementById("risk-income");
  const riskScoreInput = document.getElementById("risk-score");
  const riskDtiInput = document.getElementById("risk-dti");
  const riskLoanInput = document.getElementById("risk-loan");
  const sandboxResetBtn = document.getElementById("sandbox-reset-btn");

  const riskIncomeVal = document.getElementById("risk-income-val");
  const riskScoreVal = document.getElementById("risk-score-val");
  const riskDtiVal = document.getElementById("risk-dti-val");
  const riskLoanVal = document.getElementById("risk-loan-val");
  const riskClassLabel = document.getElementById("risk-class-label");
  const riskPercentVal = document.getElementById("risk-percent-val");
  const riskProgressFill = document.getElementById("risk-progress-fill");
  const riskAiInsight = document.getElementById("risk-ai-insight");

  function computeCreditHealth(income, score, dti, loan) {
    const scoreNorm = Math.max(0, Math.min(1, (score - 300) / 550));
    const dtiNorm = Math.max(0, Math.min(1, 1 - dti / 65));
    const ltiNorm = Math.max(0, Math.min(1, 1 - loan / Math.max(income, 1)));

    // Weighted model calibrated to sample defaults ($80k, 760 FICO, 20% DTI, $20k loan) -> 84% (LOW RISK – APPROVED)
    const rawScore = 28 + 37 * scoreNorm + 19 * dtiNorm + 16 * ltiNorm;
    const percent = Math.max(12, Math.min(98, Math.round(rawScore)));

    let tier = "MEDIUM RISK – REVIEW";
    let textClass = "text-amber-400";
    let barClass = "bg-amber-500";
    let insight = `Gemini AI Insight: Moderate credit profile (FICO ${score}, DTI ${dti}%). Recommend manual review for $${loan.toLocaleString()} loan request.`;

    if (percent >= 75) {
      tier = "LOW RISK – APPROVED";
      textClass = "text-dark-primary";
      barClass = "bg-dark-primary";
      insight = `Gemini AI Insight: Strong FICO profile (${score}) and low DTI ratio (${dti}%) support automated approval for $${loan.toLocaleString()} requested loan.`;
    } else if (percent < 55) {
      tier = "HIGH RISK – DECLINED";
      textClass = "text-rose-400";
      barClass = "bg-rose-500";
      insight = `Gemini AI Insight: Elevated credit exposure (DTI ${dti}%, FICO ${score}). Recommend debt reduction or lower requested loan below $${loan.toLocaleString()}.`;
    }

    return { income, score, dti, loan, percent, tier, textClass, barClass, insight };
  }

  let latestCreditState = computeCreditHealth(
    SANDBOX_DEFAULTS.income,
    SANDBOX_DEFAULTS.score,
    SANDBOX_DEFAULTS.dti,
    SANDBOX_DEFAULTS.loan
  );

  function renderCreditSandbox() {
    if (!riskIncomeInput || !riskScoreInput || !riskDtiInput || !riskLoanInput) return;

    const income = Number(riskIncomeInput.value) || SANDBOX_DEFAULTS.income;
    const score = Number(riskScoreInput.value) || SANDBOX_DEFAULTS.score;
    const dti = Number(riskDtiInput.value) || SANDBOX_DEFAULTS.dti;
    const loan = Number(riskLoanInput.value) || SANDBOX_DEFAULTS.loan;

    latestCreditState = computeCreditHealth(income, score, dti, loan);

    if (riskIncomeVal) riskIncomeVal.textContent = `$${income.toLocaleString()}`;
    if (riskScoreVal) riskScoreVal.textContent = String(score);
    if (riskDtiVal) riskDtiVal.textContent = `${dti}%`;
    if (riskLoanVal) riskLoanVal.textContent = `$${loan.toLocaleString()}`;

    if (riskPercentVal) riskPercentVal.textContent = `${latestCreditState.percent}%`;
    if (riskClassLabel) {
      riskClassLabel.textContent = latestCreditState.tier;
      riskClassLabel.className = `font-mono text-title-md font-semibold ${latestCreditState.textClass}`;
    }
    if (riskProgressFill) {
      riskProgressFill.style.width = `${latestCreditState.percent}%`;
      riskProgressFill.className = `h-full transition-all duration-150 ${latestCreditState.barClass}`;
    }
    if (riskAiInsight) {
      riskAiInsight.textContent = latestCreditState.insight;
    }
  }

  [riskIncomeInput, riskScoreInput, riskDtiInput, riskLoanInput].forEach((input) => {
    if (input) input.addEventListener("input", renderCreditSandbox);
  });

  if (sandboxResetBtn) {
    sandboxResetBtn.addEventListener("click", () => {
      if (riskIncomeInput) riskIncomeInput.value = String(SANDBOX_DEFAULTS.income);
      if (riskScoreInput) riskScoreInput.value = String(SANDBOX_DEFAULTS.score);
      if (riskDtiInput) riskDtiInput.value = String(SANDBOX_DEFAULTS.dti);
      if (riskLoanInput) riskLoanInput.value = String(SANDBOX_DEFAULTS.loan);
      renderCreditSandbox();
    });
  }

  renderCreditSandbox();

  function getCreditDemoData() {
    const s = latestCreditState;
    return {
      badge: "AI/ML · Apr 2026",
      title: "Explainable Credit Risk Modeling System",
      subtitle: "AI-powered credit risk analysis application using Gemini AI for explainable predictions and transparent decision breakdowns.",
      github: "https://github.com/Officialbyrohit",
      metrics: [
        { label: "Credit Score (FICO)", value: String(s.score) },
        { label: "Assessment Score", value: `${s.percent}%` },
        { label: "Risk Verdict", value: s.tier },
      ],
      pipeline: [
        "1. Applicant Parameter Intake (Income, Credit Score, DTI %, Loan Amount)",
        "2. Credit Health & Debt-to-Income Feature Evaluation",
        "3. Gemini AI Explainability Rationale Generation",
        "4. Interactive, User-Friendly Risk Verdict & Result Presentation",
      ],
      samplePrompt: `Analyze applicant: Income $${s.income.toLocaleString()} | Credit Score ${s.score} | DTI ${s.dti}% | Loan $${s.loan.toLocaleString()}`,
      sampleOutput: `VERDICT: ${s.tier} (${s.percent}%)\n${s.insight}`,
    };
  }

  const projectDemos = {
    creditrisk: getCreditDemoData,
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

  function resolveDemoData(key) {
    const entry = projectDemos[key];
    return typeof entry === "function" ? entry() : entry;
  }

  function openDemoModal(projectKey, triggerEl) {
    const data = resolveDemoData(projectKey);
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
      <div class="text-dark-outline mb-1">// Input Query / Parameters</div>
      <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
      <div class="text-dark-primary font-semibold">Click "Simulate Trace" to run Gemini AI prediction rationale.</div>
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
      renderCreditSandbox();
      const data = resolveDemoData(activeDemoKey);
      demoRunBtn.disabled = true;
      demoPreview.innerHTML = `
        <div class="text-dark-outline mb-1">// Input Query / Parameters</div>
        <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
        <div class="text-dark-secondary animate-pulse">Running Gemini AI explainability trace...</div>
      `;
      setTimeout(() => {
        demoPreview.innerHTML = `
          <div class="text-dark-outline mb-1">// Input Query / Parameters</div>
          <div class="text-dark-on-surface mb-3">&gt; ${escapeHtml(data.samplePrompt)}</div>
          <div class="text-dark-outline mb-1">// Output Trace [200 OK]</div>
          <pre class="whitespace-pre-wrap text-dark-primary font-mono text-label-sm leading-relaxed">${escapeHtml(data.sampleOutput)}</pre>
        `;
        demoRunBtn.disabled = false;
      }, 350);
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
<title>Rohit_Kumar_Resume</title>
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
      a.download = "Rohit_Kumar_Resume.html";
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
  // 6. Decorative Activity Cadence Matrix (Visual Tile Grid — Non-Numerical)
  // ---------------------------------------------------------------------------
  const svg = document.getElementById("contribution-svg");
  const tooltip = document.getElementById("heatmap-tooltip");

  if (svg) {
    const startX = 16;
    const startY = 20;
    const cellSize = 10;
    const colGap = 14.5;
    const rowGap = 13;

    let seed = 42026;
    function nextRand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    const fragment = document.createDocumentFragment();
    const ns = "http://www.w3.org/2000/svg";

    for (let week = 0; week < 52; week++) {
      const x = startX + week * colGap;
      for (let day = 0; day < 7; day++) {
        const r = nextRand();
        let levelClass = "hm-0";
        if (r > 0.88) levelClass = "hm-4";
        else if (r > 0.65) levelClass = "hm-3";
        else if (r > 0.38) levelClass = "hm-2";
        else if (r > 0.22) levelClass = "hm-1";

        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(x));
        rect.setAttribute("y", String(startY + day * rowGap));
        rect.setAttribute("width", String(cellSize));
        rect.setAttribute("height", String(cellSize));
        rect.setAttribute("rx", "2");
        rect.setAttribute("class", `heatmap-cell ${levelClass}`);
        fragment.appendChild(rect);
      }
    }

    svg.innerHTML = "";
    svg.appendChild(fragment);
    if (tooltip) {
      tooltip.classList.add("hidden");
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
    const revealInViewport = () => {
      const viewBottom = window.innerHeight + 140;
      revealElements.forEach((el) => {
        if (!el.classList.contains("active") && el.getBoundingClientRect().top <= viewBottom) {
          el.classList.add("active");
        }
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 140px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
    window.addEventListener("scroll", revealInViewport, { passive: true });
    window.addEventListener("hashchange", revealInViewport);
    revealInViewport();
  } else {
    revealElements.forEach((el) => el.classList.add("active"));
  }

  // ---------------------------------------------------------------------------
  // 9. Copy Email Utility & Contact Form Micro-interaction
  // ---------------------------------------------------------------------------
  const TARGET_EMAIL = "officialbyrohitkumar@gmail.com";
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailIcon = document.getElementById("copy-email-icon");
  const copyEmailLabel = document.getElementById("copy-email-label");

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(TARGET_EMAIL);
        if (copyEmailIcon) copyEmailIcon.textContent = "check";
        copyEmailLabel.textContent = "Copied!";
        setTimeout(() => {
          if (copyEmailIcon) copyEmailIcon.textContent = "content_copy";
          copyEmailLabel.textContent = "Copy";
        }, 1800);
      } catch {
        copyEmailLabel.textContent = TARGET_EMAIL;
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
      const emailInput = document.getElementById("contact-email");
      const scopeInput = document.getElementById("contact-scope");
      const messageInput = document.getElementById("contact-message");

      const senderName = nameInput ? nameInput.value.trim() : "";
      const senderEmail = emailInput ? emailInput.value.trim() : "";
      const scope = scopeInput ? scopeInput.value.trim() : "Portfolio Inquiry";
      const messageBody = messageInput ? messageInput.value.trim() : "";

      submitBtn.disabled = true;
      submitIcon.textContent = "sync";
      submitIcon.classList.add("animate-spin");
      submitText.textContent = "Opening Draft...";

      const subject = `${scope}${senderName ? ` — from ${senderName}` : ""}`;
      const body = [
        senderName ? `Name: ${senderName}` : "",
        senderEmail ? `Reply-To: ${senderEmail}` : "",
        "",
        messageBody,
      ]
        .filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""))
        .join("\n");

      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoHref;

      setTimeout(() => {
        submitIcon.textContent = "check";
        submitIcon.classList.remove("animate-spin");
        submitText.textContent = "Draft Ready!";

        if (successText) {
          successText.textContent = senderName
            ? `Thanks ${senderName}! Email draft prepared for ${TARGET_EMAIL}.`
            : `Email draft prepared for ${TARGET_EMAIL}.`;
        }
        successAlert.classList.remove("hidden");

        setTimeout(() => {
          submitIcon.textContent = "send";
          submitText.textContent = "Send Message";
          submitBtn.disabled = false;
        }, 1600);

        setTimeout(() => {
          successAlert.classList.add("hidden");
        }, 8000);
      }, 350);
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
