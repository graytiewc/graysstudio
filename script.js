const serviceCards = document.querySelectorAll("[data-service-card]");
const servicesSection = document.querySelector(".services");
const serviceStrip = document.querySelector(".service-strip");
const serviceDesktopDetail = document.querySelector("[data-service-desktop-detail]");
const portfolioStrip = document.querySelector(".portfolio-strip");
const portfolioWorks = document.querySelectorAll(".portfolio-work");
const heroNav = document.querySelector(".hero-nav");
const heroNavToggle = document.querySelector(".hero-nav__toggle");
const heroNavLinks = document.querySelectorAll(".hero-nav__link");
const aboutSection = document.querySelector("[data-about-section]");

if (heroNav && heroNavToggle) {
  const setMenuOpen = (isOpen) => {
    heroNav.classList.toggle("is-open", isOpen);
    heroNavToggle.setAttribute("aria-expanded", String(isOpen));
    heroNavToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  heroNavToggle.addEventListener("click", (event) => {
    event.preventDefault();
    setMenuOpen(!heroNav.classList.contains("is-open"));
  });

  heroNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (!heroNav.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

serviceCards.forEach((card) => {
  const toggle = card.querySelector(".service-card__toggle");
  const content = card.querySelector(".service-card__content");
  const setExpanded = (isExpanded) => {
    toggle.setAttribute("aria-expanded", String(isExpanded));
  };

  toggle.addEventListener("click", () => {
    const willExpand = !card.classList.contains("is-expanded");

    serviceCards.forEach((otherCard) => {
      otherCard.classList.remove("is-expanded");
      const otherToggle = otherCard.querySelector(".service-card__toggle");
      otherToggle.setAttribute("aria-expanded", "false");
    });

    if (serviceDesktopDetail && window.matchMedia("(min-width: 901px)").matches) {
      if (willExpand) {
        const cardIndex = Array.from(serviceCards).indexOf(card);
        const anchorPosition = ((cardIndex + 0.5) / serviceCards.length) * 100;

        serviceDesktopDetail.innerHTML = content.innerHTML;
        serviceDesktopDetail.classList.toggle("has-image", Boolean(content.querySelector(".service-card__detail-image")));
        serviceDesktopDetail.style.setProperty("--bubble-anchor", `${anchorPosition}%`);
        serviceDesktopDetail.setAttribute("aria-label", `${toggle.getAttribute("aria-label")} details`);
        serviceDesktopDetail.hidden = false;
      } else {
        serviceDesktopDetail.hidden = true;
        serviceDesktopDetail.innerHTML = "";
        serviceDesktopDetail.classList.remove("has-image");
        serviceDesktopDetail.style.removeProperty("--bubble-anchor");
        serviceDesktopDetail.removeAttribute("aria-label");
      }
    }

    card.classList.toggle("is-expanded", willExpand);
    setExpanded(willExpand);
  });

});

if (servicesSection) {
  const revealServices = () => servicesSection.classList.add("is-visible");

  if ("IntersectionObserver" in window) {
    const serviceObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealServices();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22 }
    );

    serviceObserver.observe(servicesSection);
  } else {
    revealServices();
  }
}

if (aboutSection) {
  const setAboutVisible = (isVisible) => {
    aboutSection.classList.toggle("is-visible", isVisible);
  };

  if ("IntersectionObserver" in window) {
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setAboutVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.28 }
    );

    aboutObserver.observe(aboutSection);
  } else {
    setAboutVisible(true);
  }
}

if (serviceStrip && serviceCards.length) {
  let activeServiceIndex = 0;
  let startX = 0;
  let startY = 0;
  let didSwipe = false;

  const isMobileServices = () => window.matchMedia("(max-width: 900px)").matches;

  const showService = (index) => {
    serviceCards.forEach((card) => {
      card.classList.remove("is-expanded");
      card.querySelector(".service-card__toggle").setAttribute("aria-expanded", "false");
    });

    if (serviceDesktopDetail) {
      serviceDesktopDetail.hidden = true;
      serviceDesktopDetail.innerHTML = "";
      serviceDesktopDetail.classList.remove("has-image");
      serviceDesktopDetail.style.removeProperty("--bubble-anchor");
      serviceDesktopDetail.removeAttribute("aria-label");
    }

    activeServiceIndex = Math.max(0, Math.min(index, serviceCards.length - 1));
    const target = serviceCards[activeServiceIndex];
    serviceStrip.scrollTo({
      left: target.offsetLeft - serviceStrip.offsetLeft,
      behavior: "smooth"
    });
  };

  serviceStrip.addEventListener("pointerdown", (event) => {
    if (!isMobileServices()) {
      return;
    }

    didSwipe = false;
    startX = event.clientX;
    startY = event.clientY;
  });

  serviceStrip.addEventListener("pointerup", (event) => {
    if (!isMobileServices()) {
      return;
    }

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
      didSwipe = true;
      showService(activeServiceIndex + (deltaX < 0 ? 1 : -1));
    }
  });

  serviceStrip.addEventListener("click", (event) => {
    if (didSwipe) {
      event.preventDefault();
      event.stopPropagation();
      didSwipe = false;
    }
  }, true);

  window.addEventListener("resize", () => {
    if (isMobileServices()) {
      showService(activeServiceIndex);
    }
  });
}

if (portfolioStrip && portfolioWorks.length) {
  let activePortfolioIndex = 0;
  let startX = 0;
  let startY = 0;
  let didSwipe = false;

  const isMobilePortfolio = () => window.matchMedia("(max-width: 900px)").matches;

  const showPortfolio = (index) => {
    activePortfolioIndex = Math.max(0, Math.min(index, portfolioWorks.length - 1));
    const target = portfolioWorks[activePortfolioIndex];
    portfolioStrip.scrollTo({
      left: target.offsetLeft - portfolioStrip.offsetLeft,
      behavior: "smooth"
    });
  };

  portfolioStrip.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  portfolioStrip.addEventListener("pointerdown", (event) => {
    if (!isMobilePortfolio()) {
      return;
    }

    didSwipe = false;
    startX = event.clientX;
    startY = event.clientY;
  });

  portfolioStrip.addEventListener("pointerup", (event) => {
    if (!isMobilePortfolio()) {
      return;
    }

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
      didSwipe = true;
      showPortfolio(activePortfolioIndex + (deltaX < 0 ? 1 : -1));
    }
  });

  portfolioWorks.forEach((work) => {
    work.addEventListener("click", (event) => {
      if (didSwipe) {
        event.preventDefault();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (isMobilePortfolio()) {
      showPortfolio(activePortfolioIndex);
    }
  });
}
