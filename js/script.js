/**
 * RAGUL DRAVID S — Portfolio Interactions & Project Link Configuration
 * -------------------------------------------------------------------
 * To publish a real project link, paste its full external URL (YouTube,
 * Vimeo, Instagram, Google Drive, etc.) into PROJECT_LINKS below.
 * Empty strings ("") automatically keep the card in a clear "Coming Soon" state.
 */

(function () {
  "use strict";

  const PROJECT_LINKS = {
    "cinematic-01": "",
    "cinematic-02": "",
    "promo-01": "",
    "promo-02": "",
    "reels-01": "",
    "reels-02": ""
  };

  // Real LinkedIn profile URL
  const LINKEDIN_URL = "https://www.linkedin.com/in/ragul-dravid-s-0b67512b1";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const categoryGroups = document.querySelectorAll("[data-category-group]");
  const projectCards = document.querySelectorAll("[data-project-id]");
  const copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
  const linkedinLink = document.getElementById("linkedin-link");
  const toast = document.getElementById("status-toast");
  const toastMessage = document.getElementById("toast-message");
  const toastClose = document.getElementById("toast-close");
  const yearEl = document.getElementById("current-year");

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utilities: Status Toast
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 4200);
  }

  function hideToast() {
    if (!toast) return;
    toast.hidden = true;
  }

  if (toastClose) {
    toastClose.addEventListener("click", hideToast);
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Active Section Tracking
     ------------------------------------------------------------------------ */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Responsive Mobile Menu
     ------------------------------------------------------------------------ */
  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Category Filter Controls (All / A / B / C)
     ------------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      categoryGroups.forEach((group) => {
        const groupCategory = group.getAttribute("data-category-group");
        const shouldShow = selected === "all" || selected === groupCategory;
        group.hidden = !shouldShow;
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Cards: External Link Behavior vs. Coming Soon State
     ------------------------------------------------------------------------ */
  function isValidHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  projectCards.forEach((card) => {
    const projectId = card.getAttribute("data-project-id");
    const configuredUrl = PROJECT_LINKS[projectId] || "";
    const hasUrl = isValidHttpUrl(configuredUrl);
    const badge = card.querySelector("[data-status-badge]");
    const trigger = card.querySelector("[data-project-trigger]");
    const actionLabel = trigger ? trigger.querySelector(".action-label") : null;
    const actionIcon = trigger ? trigger.querySelector(".action-icon") : null;
    const titleEl = card.querySelector(".card-title");
    const titleText = titleEl ? titleEl.textContent.trim() : "Project";

    if (hasUrl) {
      card.classList.add("has-external-url");
      if (badge) badge.textContent = "External Link";
      if (actionLabel) actionLabel.textContent = "Watch Project";
      if (actionIcon) actionIcon.innerHTML = "&#8599;";
    }

    const openProject = () => {
      if (hasUrl) {
        window.open(configuredUrl.trim(), "_blank", "noopener,noreferrer");
      } else {
        showToast(`${titleText} — Coming Soon. External video link will be added once published.`);
      }
    };

    card.addEventListener("click", (event) => {
      if (trigger && event.target.closest("[data-project-trigger]")) return;
      openProject();
    });

    if (trigger) {
      trigger.addEventListener("click", openProject);
    }
  });

  /* ------------------------------------------------------------------------
     Contact Actions: Copy to Clipboard & LinkedIn Link
     ------------------------------------------------------------------------ */
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
        showToast(`Copied ${value} to clipboard.`);
        window.setTimeout(() => {
          btn.textContent = "Copy";
        }, 2000);
      } catch {
        showToast(value);
      }
    });
  });

  if (linkedinLink) {
    if (isValidHttpUrl(LINKEDIN_URL)) {
      linkedinLink.href = LINKEDIN_URL.trim();
      linkedinLink.target = "_blank";
      linkedinLink.rel = "noopener noreferrer";
      linkedinLink.classList.remove("channel-link--pending");
    } else {
      linkedinLink.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("LinkedIn profile link is coming soon.");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Scroll-Triggered Section Reveals
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
