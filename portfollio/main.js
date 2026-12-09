/**
 * Rohit Kumar Portfolio — Interactive Client Logic
 */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------------------
  // 1. Responsive Mobile Navigation Drawer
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
  // 2. Resume Preview, Print PDF & Download Modal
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
    const sheet = document.getElementById("resume-sheet");
    if (sheet) sheet.scrollTop = 0;
    resumeModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    if (resumeCloseBtn) resumeCloseBtn.focus();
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
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Rohit_Kumar_Resume</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; max-width: 820px; margin: 36px auto; padding: 0 24px; color: #161914; background: #ffffff; line-height: 1.55; }
  h1 { font-size: 24px; font-weight: 700; margin: 0 0 4px; color: #161914; }
  h2 { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #416900; margin: 0 0 6px; }
  p { margin: 0; }
  ul { margin: 6px 0 0; padding-left: 20px; }
  li { margin-bottom: 4px; }
  strong { font-weight: 600; color: #161914; }
  .space-y-gutter-lg > section + section { margin-top: 20px; }
  .space-y-gutter-xs > div + div { margin-top: 6px; }
  .space-y-0\\.5 > div + div { margin-top: 2px; }
  .flex { display: flex; gap: 8px; }
  .flex-col { flex-direction: column; }
  .flex-wrap { flex-wrap: wrap; }
  .justify-between { justify-content: space-between; }
  .border-b { border-bottom: 1px solid #c5cbbf; }
  .pb-gutter-md { padding-bottom: 14px; }
  .mt-1 { margin-top: 4px; }
  .mb-gutter-xs { margin-bottom: 6px; }
  .font-semibold { font-weight: 600; }
  .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; }
  .text-light-on-surface-variant { color: #42463e; }
  @media (min-width: 640px) {
    .sm\\:flex-row { flex-direction: row; }
    .sm\\:items-end { align-items: flex-end; }
    .sm\\:text-right { text-align: right; }
  }
  @media print { body { margin: 0; padding: 12px; } }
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

  // Keyboard navigation: Escape dismissal and Tab focus trap for Resume modal
  document.addEventListener("keydown", (e) => {
    const resumeOpen = resumeModal && !resumeModal.classList.contains("hidden");
    if (e.key === "Escape") {
      if (resumeOpen) closeResumeModal();
      if (mobileNavDrawer && !mobileNavDrawer.classList.contains("hidden")) setMobileMenu(false);
      return;
    }

    if (e.key === "Tab" && resumeOpen) {
      const focusable = Array.from(
        resumeModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !resumeModal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !resumeModal.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ---------------------------------------------------------------------------
  // 6. Scroll Progress Bar & Accurate Scroll Spy
  // ---------------------------------------------------------------------------
  const progressBar = document.getElementById("scroll-progress-bar");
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
  const gmailComposeLink = document.getElementById("gmail-compose-link");
  const dismissAlertBtn = document.getElementById("dismiss-alert-btn");
  let alertTimer = null;

  if (dismissAlertBtn && successAlert) {
    dismissAlertBtn.addEventListener("click", () => {
      if (alertTimer) clearTimeout(alertTimer);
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

      const encodedSubject = encodeURIComponent(subject);
      const encodedBody = encodeURIComponent(body);
      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
      if (gmailComposeLink) {
        gmailComposeLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TARGET_EMAIL)}&su=${encodedSubject}&body=${encodedBody}`;
      }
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
        contactForm.reset();

        setTimeout(() => {
          submitIcon.textContent = "send";
          submitText.textContent = "Send Message";
          submitBtn.disabled = false;
        }, 1600);

        if (alertTimer) clearTimeout(alertTimer);
        alertTimer = setTimeout(() => {
          successAlert.classList.add("hidden");
        }, 12000);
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
