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
  
  // Set document title
  document.title = CAFE_CONFIG.name;
});
