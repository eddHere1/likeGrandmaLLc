const menuContainer = document.getElementById("menu-content");
const testimonialContainer = document.getElementById("testimonial-list");
const yearNode = document.getElementById("year");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");

function renderMenu(menuCategories) {
  if (!menuContainer) return;

  menuContainer.innerHTML = menuCategories
    .map((category) => {
      const itemsHtml = category.items
        .map(
          (item) => `
            <li>
              <div class="item-head">
                <strong>${item.name}</strong>
                <span class="price">${item.price}</span>
              </div>
              <p class="item-desc">${item.description}</p>
            </li>
          `
        )
        .join("");

      return `
        <article class="menu-category reveal">
          <h3>${category.category}</h3>
          <ul class="menu-items">${itemsHtml}</ul>
        </article>
      `;
    })
    .join("");
}

function renderTestimonials(testimonials) {
  if (!testimonialContainer) return;

  testimonialContainer.innerHTML = testimonials
    .map(
      (item) => `
        <article class="testimonial-card reveal">
          <p>"${item.review}"</p>
          <span class="name">- ${item.name}</span>
        </article>
      `
    )
    .join("");
}

async function hydrateContent() {
  try {
    const response = await fetch("menu.json");
    if (!response.ok) throw new Error("Could not load menu data.");

    const data = await response.json();
    renderMenu(data.menu || []);
    renderTestimonials(data.testimonials || []);
    startRevealAnimation();
  } catch (error) {
    if (menuContainer) {
      menuContainer.innerHTML = "<p>Menu is temporarily unavailable. Please call us for current specials.</p>";
    }
  }
}

function initMobileMenu() {
  if (!menuToggle || !nav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function startRevealAnimation() {
  const revealNodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || revealNodes.length === 0) {
    revealNodes.forEach((node) => node.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

initMobileMenu();
hydrateContent();
