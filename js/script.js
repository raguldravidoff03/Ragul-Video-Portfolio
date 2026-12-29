/**
 * RAGUL DRAVID S — Portfolio Interactions, Video Player Modal & Project Config
 * ---------------------------------------------------------------------------
 * Clips are loaded on demand inside the Cinema Player Modal when a card is
 * clicked so the page stays fast with zero autoplaying grid videos.
 */

(function () {
  "use strict";

  const PROJECT_MEDIA = {
    "cinema-01": {
      videoSrc: "footages/cinema/SaveInta.com_AQNmdHWCxiYaIY3R2EQmNzzqZeWP9OrHx9VFIPrdNmH6fjIo0Sg_Jc7BPEoBT6lTuf1R7uhJQQIcDudpRQUuq7LWlnQJ9ps4C_rktBw.mp4",
      posterSrc: "assets/thumbnails/clips/cinema-1.jpg",
      externalUrl: ""
    },
    "cinema-02": {
      videoSrc: "footages/cinema/SaveInta.com_AQOynNp8_JsUSMMU3PgEj8SsNo4JXSDgwUdLRs2mgohMfOr8lYD1PNcQDN5-cs0EJEqbJA67alkTnfYencxzGaoR7h4SJiAD7wti-Ic.mp4",
      posterSrc: "assets/thumbnails/clips/cinema-2.jpg",
      externalUrl: ""
    },
    "cinema-03": {
      videoSrc: "footages/cinema/SaveInta.com_AQP71RM4UVPuRz3aTnTDFHZJoFPyWz_VlteYVkGBXQUC5m4POqzvunaD0R_k23-nd-5M6jy3V_hmqyRGU_rXQhdsiNirJMin-u1wSd4.mp4",
      posterSrc: "assets/thumbnails/clips/cinema-3.jpg",
      externalUrl: ""
    },
    "cinema-04": {
      videoSrc: "footages/cinema/SaveInta.com_AQPIJOKNN5yaP7941N7oT6IdftJG82vxLZG0E_WU13iHy6ukvlu11O4Pl3w_wjpuAknG9YY0klH0Nd_uQNVLh7dnuOaXarCDHtVdXnQ.mp4",
      posterSrc: "assets/thumbnails/clips/cinema-4.jpg",
      externalUrl: ""
    },
    "promo-01": {
      videoSrc: "footages/promotional/lv_0_20260425092316.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-5.jpg",
      externalUrl: ""
    },
    "promo-02": {
      videoSrc: "footages/promotional/lv_0_20260425180622.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-6.jpg",
      externalUrl: ""
    },
    "promo-03": {
      videoSrc: "footages/promotional/lv_0_20260502070255.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-7.jpg",
      externalUrl: ""
    },
    "promo-04": {
      videoSrc: "footages/promotional/lv_0_20260504191101.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-8.jpg",
      externalUrl: ""
    },
    "promo-05": {
      videoSrc: "footages/promotional/lv_0_20260508164438.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-9.jpg",
      externalUrl: ""
    },
    "promo-06": {
      videoSrc: "footages/promotional/lv_0_20260509082201.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-10.jpg",
      externalUrl: ""
    },
    "promo-07": {
      videoSrc: "footages/promotional/lv_0_20260521164228.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-11.jpg",
      externalUrl: ""
    },
    "promo-08": {
      videoSrc: "footages/promotional/lv_0_20260521195553.mp4",
      posterSrc: "assets/thumbnails/clips/promotional-12.jpg",
      externalUrl: ""
    },
    "reels-01": {
      videoSrc: "footages/reels/lv_0_20251012194435.mp4",
      posterSrc: "assets/thumbnails/clips/reels-13.jpg",
      externalUrl: ""
    },
    "reels-02": {
      videoSrc: "footages/reels/lv_0_20251012195744 (1).mp4",
      posterSrc: "assets/thumbnails/clips/reels-14.jpg",
      externalUrl: ""
    }
  };

  const LINKEDIN_URL = "https://www.linkedin.com/in/ragul-dravid-s-0b67512b1";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const categoryGroups = document.querySelectorAll("[data-category-group]");
  const projectCards = Array.from(document.querySelectorAll("[data-project-id]"));
  const copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
  const linkedinLink = document.getElementById("linkedin-link");
  const toast = document.getElementById("status-toast");
  const toastMessage = document.getElementById("toast-message");
  const toastClose = document.getElementById("toast-close");
  const yearEl = document.getElementById("current-year");

  const videoModal = document.getElementById("video-modal");
  const modalPlayer = document.getElementById("modal-video-player");
  const modalTitle = document.getElementById("modal-video-title");
  const modalCategory = document.getElementById("modal-video-category");
  const modalDesc = document.getElementById("modal-video-desc");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalPrevBtn = document.getElementById("modal-prev-btn");
  const modalNextBtn = document.getElementById("modal-next-btn");

  let toastTimer = null;
  let activeProjectIndex = -1;

  /* ------------------------------------------------------------------------
     Utilities: Status Toast & URL Check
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

  function isValidHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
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
     Cinema Video Player Modal (Play Clips On Click)
     ------------------------------------------------------------------------ */
  function stopAndResetPlayer() {
    if (!modalPlayer) return;
    modalPlayer.pause();
    modalPlayer.removeAttribute("src");
    modalPlayer.removeAttribute("poster");
    modalPlayer.load();
  }

  function closeVideoModal() {
    stopAndResetPlayer();
    if (videoModal && videoModal.open) {
      videoModal.close();
    }
  }

  function openClipByIndex(index) {
    if (!projectCards.length || !videoModal || !modalPlayer) return;
    const normalized = (index + projectCards.length) % projectCards.length;
    const card = projectCards[normalized];
    const projectId = card.getAttribute("data-project-id");
    const media = PROJECT_MEDIA[projectId];

    if (!media || !media.videoSrc) return;

    activeProjectIndex = normalized;
    const titleEl = card.querySelector(".card-title");
    const catEl = card.querySelector(".card-category");
    const descEl = card.querySelector(".card-desc");

    if (modalTitle) modalTitle.textContent = titleEl ? titleEl.textContent.trim() : "Video Cut";
    if (modalCategory) modalCategory.textContent = catEl ? catEl.textContent.trim() : "";
    if (modalDesc) modalDesc.textContent = descEl ? descEl.textContent.trim() : "";

    modalPlayer.poster = encodeURI(media.posterSrc || "");
    modalPlayer.src = encodeURI(media.videoSrc);

    if (!videoModal.open) {
      videoModal.showModal();
    }

    const playPromise = modalPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // User can press play directly using native controls if browser blocks unmuted playback
      });
    }
  }

  if (videoModal) {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeVideoModal);
    }

    videoModal.addEventListener("close", stopAndResetPlayer);

    videoModal.addEventListener("click", (event) => {
      if (event.target === videoModal) {
        closeVideoModal();
      }
    });

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener("click", () => {
        if (activeProjectIndex >= 0) openClipByIndex(activeProjectIndex - 1);
      });
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener("click", () => {
        if (activeProjectIndex >= 0) openClipByIndex(activeProjectIndex + 1);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Project Cards: Play Local Clip / External Link / Coming Soon
     ------------------------------------------------------------------------ */
  projectCards.forEach((card, index) => {
    const projectId = card.getAttribute("data-project-id");
    const media = PROJECT_MEDIA[projectId] || {};
    const hasVideo = Boolean(media.videoSrc);
    const hasUrl = isValidHttpUrl(media.externalUrl);
    const trigger = card.querySelector("[data-project-trigger]");
    const titleEl = card.querySelector(".card-title");
    const titleText = titleEl ? titleEl.textContent.trim() : "Project";

    const activateCard = () => {
      if (hasVideo) {
        openClipByIndex(index);
      } else if (hasUrl) {
        window.open(media.externalUrl.trim(), "_blank", "noopener,noreferrer");
      } else {
        showToast(`${titleText} — Coming Soon.`);
      }
    };

    card.addEventListener("click", (event) => {
      if (trigger && event.target.closest("[data-project-trigger]")) return;
      activateCard();
    });

    if (trigger) {
      trigger.addEventListener("click", activateCard);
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
