const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const heroSlides = [...document.querySelectorAll(".hero-slides img")];
const packageButtons = [...document.querySelectorAll("[data-package]")];
const quoteForm = document.querySelector("[data-quote-form]");
const successMessage = document.querySelector("[data-form-success]");
const revealItems = [...document.querySelectorAll("[data-reveal]")];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const packageSummaries = {
  wedding: {
    title: "Wedding Weekend",
    copy:
      "Build a transportation timeline around hotel blocks, venue arrivals, ceremony windows, photo moves, reception returns, and a private getaway ride.",
    items: ["Guest shuttle loops", "Wedding party movement", "Late-night return schedule"],
  },
  airport: {
    title: "Airport Transfer",
    copy:
      "Coordinate one-way or round-trip airport service for IAH and Hobby with pickup windows that align with wedding-weekend or group travel plans.",
    items: ["IAH and Hobby routes", "Round-trip planning", "Luggage-aware vehicle matching"],
  },
  events: {
    title: "Night Out",
    copy:
      "Create a safe, organized ride plan for concerts, games, birthdays, rodeo nights, and private celebrations with multiple stops.",
    items: ["Point-to-point rides", "Multi-stop expeditions", "Group safety planning"],
  },
};

function syncHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

if (!reduceMotion && heroSlides.length > 1) {
  let activeSlide = 0;
  window.setInterval(() => {
    heroSlides[activeSlide].classList.remove("is-active");
    activeSlide = (activeSlide + 1) % heroSlides.length;
    heroSlides[activeSlide].classList.add("is-active");
  }, 5200);
}

function updatePackageSummary(packageKey) {
  const summary = packageSummaries[packageKey];
  const title = document.querySelector("[data-summary-title]");
  const copy = document.querySelector("[data-summary-copy]");
  const list = document.querySelector("[data-summary-list]");

  if (!summary || !title || !copy || !list) return;

  title.textContent = summary.title;
  copy.textContent = summary.copy;
  list.replaceChildren(
    ...summary.items.map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    }),
  );
}

packageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    packageButtons.forEach((currentButton) => currentButton.classList.remove("is-selected"));
    button.classList.add("is-selected");
    updatePackageSummary(button.dataset.package);
  });
});

if (revealItems.length) {
  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    revealItems.forEach((item) => observer.observe(item));
  }
}

if (quoteForm && successMessage) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.hidden = false;
    successMessage.focus?.();
  });
}

// --- CUSTOM CMS INTEGRATION (PORT 4001) ---
async function applyCMSContent() {
  try {
    const res = await fetch('/api/content');
    if (!res.ok) return;
    const content = await res.json();
    
    // 1. Theme Colors
    if (content['accent-1-color']) document.documentElement.style.setProperty('--champagne', content['accent-1-color']);
    if (content['accent-2-color']) document.documentElement.style.setProperty('--sage', content['accent-2-color']);
    if (content['dark-color']) document.documentElement.style.setProperty('--ink', content['dark-color']);
    if (content['light-color']) document.documentElement.style.setProperty('--ivory', content['light-color']);
    if (content['white-color']) document.documentElement.style.setProperty('--white', content['white-color']);
    
    // 2. Text Content
    const mappings = [
        // Hero
        { key: 'hero-eyebrow', selector: '.hero-copy .eyebrow' },
        { key: 'hero-headline', selector: '#hero-title' },
        { key: 'hero-subtext', selector: '.hero-copy p:not(.eyebrow)' },
        { key: 'hero-btn-primary', selector: '.hero-actions .button-primary' },
        { key: 'hero-btn-ghost', selector: '.hero-actions .button-ghost' },
        { key: 'years-in-business', selector: '.card-number' },
        { key: 'director-card-sub', selector: '.director-card p' },
        { key: 'director-card-strong', selector: '.director-card strong' },
        { key: 'arrival-ribbon-1', selector: '.arrival-ribbon span:nth-child(1)' },
        { key: 'arrival-ribbon-2', selector: '.arrival-ribbon span:nth-child(2)' },
        { key: 'arrival-ribbon-3', selector: '.arrival-ribbon span:nth-child(3)' },
        { key: 'arrival-ribbon-4', selector: '.arrival-ribbon span:nth-child(4)' },
        { key: 'arrival-ribbon-5', selector: '.arrival-ribbon span:nth-child(5)' },
        
        // Experience
        { key: 'experience-eyebrow', selector: '.experience-copy .eyebrow' },
        { key: 'experience-headline', selector: '#experience-title' },
        { key: 'experience-subtext', selector: '.experience-copy p:not(.eyebrow)' },
        { key: 'experience-card-1-title', selector: '.experience-stack article:nth-child(1) h3' },
        { key: 'experience-card-1-sub', selector: '.experience-stack article:nth-child(1) p' },
        { key: 'experience-card-2-title', selector: '.experience-stack article:nth-child(2) h3' },
        { key: 'experience-card-2-sub', selector: '.experience-stack article:nth-child(2) p' },
        { key: 'experience-card-3-title', selector: '.experience-stack article:nth-child(3) h3' },
        { key: 'experience-card-3-sub', selector: '.experience-stack article:nth-child(3) p' },
        
        // Packages
        { key: 'packages-eyebrow', selector: '.packages .eyebrow' },
        { key: 'packages-title', selector: '#packages-title' },
        { key: 'package-btn-1-title', selector: '.package-stage button:nth-child(1) strong' },
        { key: 'package-btn-1-sub', selector: '.package-stage button:nth-child(1) small' },
        { key: 'package-btn-2-title', selector: '.package-stage button:nth-child(2) strong' },
        { key: 'package-btn-2-sub', selector: '.package-stage button:nth-child(2) small' },
        { key: 'package-btn-3-title', selector: '.package-stage button:nth-child(3) strong' },
        { key: 'package-btn-3-sub', selector: '.package-stage button:nth-child(3) small' },
        
        // Fleet
        { key: 'fleet-eyebrow', selector: '.fleet-copy .eyebrow' },
        { key: 'fleet-headline', selector: '#fleet-title' },
        { key: 'fleet-subtext', selector: '.fleet-copy p:not(.eyebrow)' },
        { key: 'fleet-caption-1-sub', selector: '.fleet-frame:nth-child(1) span' },
        { key: 'fleet-caption-1-strong', selector: '.fleet-frame:nth-child(1) strong' },
        { key: 'fleet-caption-2', selector: '.fleet-frame:nth-child(2) figcaption' },
        { key: 'fleet-caption-3', selector: '.fleet-frame:nth-child(3) figcaption' },
        { key: 'fleet-caption-4', selector: '.fleet-frame:nth-child(4) figcaption' },
        
        // Venue
        { key: 'venue-eyebrow', selector: '.venue-scene .eyebrow' },
        { key: 'venue-headline', selector: '#venues-title' },
        { key: 'venue-subtext', selector: '.venue-scene-content p:not(.eyebrow)' },
        
        // Quote
        { key: 'quote-eyebrow', selector: '.quote-copy .eyebrow' },
        { key: 'quote-headline', selector: '#reserve-title' },
        { key: 'quote-subtext', selector: '.quote-copy p:not(.eyebrow)' },
        { key: 'contact-phone', selector: '.contact-line a[href^="tel"]' },
        { key: 'contact-email', selector: '.contact-line a[href^="mailto"]' }
,
        // --- MASS EXHAUSTIVE MAPPING ---
        // Header
        { key: 'header-mark-main', selector: '.site-header .wordmark span'},
        { key: 'header-mark-sub', selector: '.site-header .wordmark small'},
        { key: 'nav-link-1', selector: '.site-nav a:nth-child(1)'},
        { key: 'nav-link-2', selector: '.site-nav a:nth-child(2)'},
        { key: 'nav-link-3', selector: '.site-nav a:nth-child(3)'},
        { key: 'nav-link-4', selector: '.site-nav a:nth-child(4)'},
        { key: 'nav-cta', selector: '.site-nav .nav-cta'},

        // Hero Additional
        { key: 'hero-scene-label', selector: '.scene-label'},
        { key: 'arrival-ribbon-4', selector: '.arrival-ribbon span:nth-child(4)'},
        { key: 'arrival-ribbon-5', selector: '.arrival-ribbon span:nth-child(5)'},

        // Cinema Strip (first 9)
        { key: 'cinema-strip-1', selector: '.strip-track span:nth-child(1)'},
        { key: 'cinema-strip-2', selector: '.strip-track span:nth-child(2)'},
        { key: 'cinema-strip-3', selector: '.strip-track span:nth-child(3)'},
        { key: 'cinema-strip-4', selector: '.strip-track span:nth-child(4)'},
        { key: 'cinema-strip-5', selector: '.strip-track span:nth-child(5)'},
        { key: 'cinema-strip-6', selector: '.strip-track span:nth-child(6)'},
        { key: 'cinema-strip-7', selector: '.strip-track span:nth-child(7)'},
        { key: 'cinema-strip-8', selector: '.strip-track span:nth-child(8)'},
        { key: 'cinema-strip-9', selector: '.strip-track span:nth-child(9)'},

        // Experience Numbers
        { key: 'experience-num-1', selector: '.experience-stack article:nth-child(1) span'},
        { key: 'experience-num-2', selector: '.experience-stack article:nth-child(2) span'},
        { key: 'experience-num-3', selector: '.experience-stack article:nth-child(3) span'},

        // Package Additions
        { key: 'package-num-1', selector: '.package-stage button:nth-child(1) .package-index'},
        { key: 'package-num-2', selector: '.package-stage button:nth-child(2) .package-index'},
        { key: 'package-num-3', selector: '.package-stage button:nth-child(3) .package-index'},
        { key: 'planner-kicker', selector: '.planner-board .panel-kicker'},
        { key: 'planner-title', selector: '.planner-board [data-summary-title]'},
        { key: 'planner-copy', selector: '.planner-board [data-summary-copy]'},
        { key: 'planner-list-1', selector: '.planner-board ol li:nth-child(1)'},
        { key: 'planner-list-2', selector: '.planner-board ol li:nth-child(2)'},
        { key: 'planner-list-3', selector: '.planner-board ol li:nth-child(3)'},

        // Venue Additions
        { key: 'venue-image', selector: '.venue-scene-image',},
        { key: 'venue-cloud-1', selector: '.venue-cloud span:nth-child(1)'},
        { key: 'venue-cloud-2', selector: '.venue-cloud span:nth-child(2)'},
        { key: 'venue-cloud-3', selector: '.venue-cloud span:nth-child(3)'},
        { key: 'venue-cloud-4', selector: '.venue-cloud span:nth-child(4)'},
        { key: 'venue-cloud-5', selector: '.venue-cloud span:nth-child(5)'},
        { key: 'venue-cloud-6', selector: '.venue-cloud span:nth-child(6)'},
        { key: 'venue-cloud-7', selector: '.venue-cloud span:nth-child(7)'},
        { key: 'venue-cloud-8', selector: '.venue-cloud span:nth-child(8)'},
        { key: 'venue-cloud-9', selector: '.venue-cloud span:nth-child(9)'},
        { key: 'venue-cloud-10', selector: '.venue-cloud span:nth-child(10)'},
        { key: 'venue-cloud-11', selector: '.venue-cloud span:nth-child(11)'},
        { key: 'venue-cloud-12', selector: '.venue-cloud span:nth-child(12)'},
        { key: 'venue-cloud-13', selector: '.venue-cloud span:nth-child(13)'},
        { key: 'venue-cloud-14', selector: '.venue-cloud span:nth-child(14)'},
        { key: 'venue-cloud-15', selector: '.venue-cloud span:nth-child(15)'},

        // Timeline
        { key: 'timeline-eyebrow', selector: '.timeline .eyebrow'},
        { key: 'timeline-title', selector: '#timeline-title'},
        { key: 'timeline-num-1', selector: '.timeline-grid article:nth-child(1) span'},
        { key: 'timeline-title-1', selector: '.timeline-grid article:nth-child(1) h3'},
        { key: 'timeline-copy-1', selector: '.timeline-grid article:nth-child(1) p'},
        { key: 'timeline-num-2', selector: '.timeline-grid article:nth-child(2) span'},
        { key: 'timeline-title-2', selector: '.timeline-grid article:nth-child(2) h3'},
        { key: 'timeline-copy-2', selector: '.timeline-grid article:nth-child(2) p'},
        { key: 'timeline-num-3', selector: '.timeline-grid article:nth-child(3) span'},
        { key: 'timeline-title-3', selector: '.timeline-grid article:nth-child(3) h3'},
        { key: 'timeline-copy-3', selector: '.timeline-grid article:nth-child(3) p'},

        // Quote & Footer
        { key: 'quote-phone', selector: '.contact-line a:nth-child(1)'},
        { key: 'quote-email', selector: '.contact-line a:nth-child(2)'},
        { key: 'quote-btn', selector: '.quote-form button[type="submit"]'},
        { key: 'footer-mark-main', selector: '.site-footer .wordmark span'},
        { key: 'footer-mark-sub', selector: '.site-footer .wordmark small'},
        { key: 'footer-copy', selector: '.site-footer p'},
        { key: 'footer-nav-1', selector: '.site-footer nav a:nth-child(1)'},
        { key: 'footer-nav-2', selector: '.site-footer nav a:nth-child(2)'},
        { key: 'footer-nav-3', selector: '.site-footer nav a:nth-child(3)'},
        { key: 'footer-nav-4', selector: '.site-footer nav a:nth-child(4)'}
    ];

    mappings.forEach(map => {
      if (content[map.key]) {
        const el = document.querySelector(map.selector);
        if (el) el.textContent = content[map.key];
      }
    });

    // 3. Hero Images
    const slides = document.querySelectorAll('.hero-slides img');
    if (slides.length >= 3) {
      if (content['hero-slide-1']) slides[0].src = content['hero-slide-1'];
      if (content['hero-slide-2']) slides[1].src = content['hero-slide-2'];
      if (content['hero-slide-3']) slides[2].src = content['hero-slide-3'];
    }

    // 4. Fleet Images
    const fleetFrames = document.querySelectorAll('.fleet-frame img');
    if (fleetFrames.length >= 4) {
      if (content['fleet-image-1']) fleetFrames[0].src = content['fleet-image-1'];
      if (content['fleet-image-2']) fleetFrames[1].src = content['fleet-image-2'];
      if (content['fleet-image-3']) fleetFrames[2].src = content['fleet-image-3'];
      if (content['fleet-image-4']) fleetFrames[3].src = content['fleet-image-4'];
    }

    // 5. Package Images
    const packageBtns = document.querySelectorAll('.package-stage button img');
    if (packageBtns.length >= 3) {
      if (content['package-img-1']) packageBtns[0].src = content['package-img-1'];
      if (content['package-img-2']) packageBtns[1].src = content['package-img-2'];
      if (content['package-img-3']) packageBtns[2].src = content['package-img-3'];
    }

    // 6. Venue Background Image
    const venueImg = document.querySelector('.venue-scene-image');
    if (venueImg && content['venue-image']) {
      venueImg.style.backgroundImage = `url(${content['venue-image']})`;
    }

  } catch (error) {
    console.warn("CMS Backend not detected. Running with static default content.", error);
  }
}

// Execute on load
applyCMSContent();
