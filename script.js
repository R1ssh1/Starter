// Main client logic
// Configuration is injected via config.js before this script loads.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CAFE_CONFIG === 'undefined') {
    console.error("CAFE_CONFIG is not defined. Ensure config.js is loaded.");
    return;
  }

  // 1. Apply design tokens
  if (CAFE_CONFIG.accentColor) {
    document.documentElement.style.setProperty('--color-accent', CAFE_CONFIG.accentColor);
  }

  // 2. Populate Header / Nav
  const brandNameEl = document.getElementById("nav-brand-name");
  if (brandNameEl) {
    brandNameEl.textContent = CAFE_CONFIG.name;
  }

  const whatsappLink = document.getElementById("nav-whatsapp-link");
  if (whatsappLink && CAFE_CONFIG.visit && CAFE_CONFIG.visit.whatsappNumber) {
    whatsappLink.href = `https://wa.me/${CAFE_CONFIG.visit.whatsappNumber}`;
  }

  // Mobile Nav Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const iconMenu = navToggle?.querySelector(".icon-menu");
  const iconClose = navToggle?.querySelector(".icon-close");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      navLinks.classList.toggle("is-open");
      
      if (iconMenu && iconClose) {
        iconMenu.style.display = isExpanded ? "block" : "none";
        iconClose.style.display = isExpanded ? "none" : "block";
      }
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
        if (iconMenu && iconClose) {
          iconMenu.style.display = "block";
          iconClose.style.display = "none";
        }
      });
    });
  }

  // 3. Populate Hero
  const heroHeading = document.getElementById("hero-heading");
  const heroSubheading = document.getElementById("hero-subheading");
  const heroImage = document.getElementById("hero-image");

  if (heroHeading && CAFE_CONFIG.hero) {
    heroHeading.textContent = CAFE_CONFIG.hero.heading;
  }
  if (heroSubheading && CAFE_CONFIG.hero) {
    heroSubheading.textContent = CAFE_CONFIG.hero.subheading;
  }
  if (heroImage && CAFE_CONFIG.hero) {
    heroImage.src = CAFE_CONFIG.hero.image;
    heroImage.alt = CAFE_CONFIG.hero.imageAlt || "Hero Image";
  }
  
  // 4. Populate About
  const aboutHeading = document.getElementById("about-heading");
  const aboutBody = document.getElementById("about-body");
  const aboutImage = document.getElementById("about-image");

  if (aboutHeading && CAFE_CONFIG.about) {
    aboutHeading.textContent = CAFE_CONFIG.about.heading;
  }
  if (aboutBody && CAFE_CONFIG.about) {
    aboutBody.textContent = CAFE_CONFIG.about.body;
  }
  if (aboutImage && CAFE_CONFIG.about) {
    aboutImage.src = CAFE_CONFIG.about.image;
    aboutImage.alt = CAFE_CONFIG.about.imageAlt || "About Image";
    aboutImage.loading = "lazy";
  }

  // 5. Populate Menu
  const menuContent = document.getElementById("menu-content");
  if (menuContent && CAFE_CONFIG.menu && CAFE_CONFIG.menu.categories) {
    CAFE_CONFIG.menu.categories.forEach((category, index) => {
      const categoryDiv = document.createElement("details");
      categoryDiv.className = "menu-category";
      if (index === 0) {
        categoryDiv.open = true;
      }

      const categoryTitle = document.createElement("summary");
      categoryTitle.className = "category-title";
      categoryTitle.textContent = category.name;
      categoryDiv.appendChild(categoryTitle);

      const gridDiv = document.createElement("div");
      gridDiv.className = "menu-grid";

      category.items.forEach(item => {
        const itemWrap = document.createElement("div");
        itemWrap.className = "ticket-item";

        const ticketCard = document.createElement("div");
        ticketCard.className = "ticket-card";
        ticketCard.setAttribute("tabindex", "0");
        ticketCard.setAttribute("role", "button");
        ticketCard.setAttribute("aria-expanded", "false");

        const nameEl = document.createElement("h4");
        nameEl.className = "ticket-name";
        nameEl.textContent = item.name;

        const priceEl = document.createElement("span");
        priceEl.className = "ticket-price";
        priceEl.textContent = item.price;

        ticketCard.appendChild(nameEl);
        ticketCard.appendChild(priceEl);

        const descPanel = document.createElement("div");
        descPanel.className = "ticket-desc";
        descPanel.textContent = item.description || "";

        ticketCard.addEventListener("click", (e) => {
          e.stopPropagation();
          itemWrap.classList.toggle("is-expanded");
          const expanded = itemWrap.classList.contains("is-expanded");
          ticketCard.setAttribute("aria-expanded", expanded);
        });

        ticketCard.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            itemWrap.classList.toggle("is-expanded");
            const expanded = itemWrap.classList.contains("is-expanded");
            ticketCard.setAttribute("aria-expanded", expanded);
          }
        });

        itemWrap.appendChild(ticketCard);
        itemWrap.appendChild(descPanel);
        gridDiv.appendChild(itemWrap);
      });

      categoryDiv.appendChild(gridDiv);
      menuContent.appendChild(categoryDiv);
    });
  }

  // 6. Populate Gallery
  const galleryContent = document.getElementById("gallery-content");
  const galleryModal = document.getElementById("gallery-modal");
  const modalImage = document.getElementById("modal-image");
  const modalClose = document.getElementById("modal-close");

  if (galleryContent && CAFE_CONFIG.gallery) {
    CAFE_CONFIG.gallery.forEach(item => {
      const button = document.createElement("button");
      button.className = "gallery-button";
      button.setAttribute("aria-label", `Enlarge image: ${item.alt}`);

      const img = document.createElement("img");
      img.className = "gallery-image";
      img.src = item.image;
      img.alt = item.alt;
      img.loading = "lazy";

      button.appendChild(img);
      galleryContent.appendChild(button);

      button.addEventListener("click", () => {
        if (galleryModal && modalImage) {
          modalImage.src = item.image;
          modalImage.alt = item.alt;
          galleryModal.showModal();
        }
      });
    });
  }

  if (galleryModal && modalClose) {
    modalClose.addEventListener("click", () => {
      galleryModal.close();
    });

    galleryModal.addEventListener("click", (e) => {
      if (e.target === galleryModal) {
        galleryModal.close();
      }
    });
  }

  // 7. Populate Visit & Footer
  const visitAddress = document.getElementById("visit-address");
  const visitHours = document.getElementById("visit-hours");
  const visitEmail = document.getElementById("visit-email");
  const visitMap = document.getElementById("visit-map");
  const visitWhatsapp = document.getElementById("visit-whatsapp-btn");

  if (CAFE_CONFIG.visit) {
    if (visitAddress) visitAddress.textContent = CAFE_CONFIG.visit.address;
    if (visitHours) visitHours.textContent = CAFE_CONFIG.visit.hours;
    if (visitEmail) {
      visitEmail.textContent = CAFE_CONFIG.visit.email;
      visitEmail.href = `mailto:${CAFE_CONFIG.visit.email}`;
    }
    if (visitMap) visitMap.src = CAFE_CONFIG.visit.mapEmbedSrc;
    if (visitWhatsapp) visitWhatsapp.href = `https://wa.me/${CAFE_CONFIG.visit.whatsappNumber}`;
  }

  const footerBrand = document.getElementById("footer-brand");
  const footerCreditLink = document.getElementById("footer-credit-link");

  if (footerBrand) footerBrand.textContent = CAFE_CONFIG.name;
  if (footerCreditLink && CAFE_CONFIG.footer) {
    footerCreditLink.textContent = CAFE_CONFIG.footer.builtByName;
    footerCreditLink.href = CAFE_CONFIG.footer.builtByUrl;
  }

  // Set document title
  document.title = CAFE_CONFIG.name;
  const pageTitle = document.getElementById("page-title");
  if (pageTitle) pageTitle.textContent = CAFE_CONFIG.name;

  // Populate meta tags for SEO
  const metaDesc = document.getElementById("meta-description");
  const ogTitle = document.getElementById("og-title");
  const ogDesc = document.getElementById("og-description");
  const ogImage = document.getElementById("og-image");
  const ogUrl = document.getElementById("og-url");

  const description = `${CAFE_CONFIG.hero.subheading} ${CAFE_CONFIG.about.body.substring(0, 120)}...`;
  const imageUrl = CAFE_CONFIG.hero.image;

  if (metaDesc) metaDesc.content = description;
  if (ogTitle) ogTitle.content = CAFE_CONFIG.name;
  if (ogDesc) ogDesc.content = description;
  if (ogImage) ogImage.content = imageUrl;
  if (ogUrl) ogUrl.content = window.location.href;

  // Add scroll-reveal class to content sections (hero is already visible)
  document.querySelectorAll("#about, #menu, #gallery, #visit").forEach((section, i) => {
    section.classList.add("section-reveal", i % 2 === 0 ? "section-reveal--left" : "section-reveal--right");
  });

  // 8. Scroll-reveal animation (respects prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSections = document.querySelectorAll(".section-reveal");

  if (!prefersReducedMotion && revealSections.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealSections.forEach(section => revealObserver.observe(section));
  } else {
    revealSections.forEach(section => section.classList.add("is-visible"));
  }

  // 9. Image fade-in on load
  document.querySelectorAll("img").forEach(img => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
      img.addEventListener("error", () => img.classList.add("loaded"));
    }
  });

  // 10. Scroll-triggered nav shadow
  const siteNav = document.querySelector(".site-nav");
  const onScroll = () => {
    siteNav?.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // 11. Active nav-link indicator
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sectionIds = ["home", "about", "menu", "gallery", "visit"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  if (!prefersReducedMotion) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => {
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" });

    sections.forEach(s => sectionObserver.observe(s));
  }

  // 12. (parallax removed by request)
});
