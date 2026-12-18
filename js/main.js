/* Developer: Hunter Byerley
Project: BarberShop Website
Goal: To create a functioning website with interactive behaviors and dynamic abilities.
*/

// ----- DOM Elements -----
// Purpose: Find the HTML elements that JavaScript needs to update or control.
// Logic: getElementById returns the matching element, or null if it is not on the page.
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading");
const featureGrid = document.getElementById("featureGrid");

// ----- Services Array -----
const services = [
  {
    title: "Classic Haircut",
    text: "Timeless cuts with modern precision tailored to your style.",
    image: "assets/images/feature-1.jpg",
  },
  {
    title: "Beard Trim",
    text: "Shape and line-up your beard, for a clean, sharp finish.",
    image: "assets/images/feature-2.jpg",
  },
  {
    title: "Straight Razor Shave",
    text: "Hot towel treatment with a smooth traditional shave.",
    image: "assets/images/feature-3.jpg",
  },
];
// console.log(services[0].title); Verification test
// console.log(services[1].image); Verification test

// ----- Helpers / Functions -----
// Update footer year automatically
const setCurrentYear = () => {
  const now = new Date();
  if (yearEl) {
    yearEl.textContent = now.getFullYear();
  }
};
// Toggle mobile menu open/close
let isMenuOpen = false;
const toggleMobileMenu = () => {
  if (!mobileMenu) return;
  if (isMenuOpen === false) {
    mobileMenu.classList.add("is-open");
    isMenuOpen = true;
  } else {
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
  }
};
// Close mobile menu (used when a link is clicked)
const closeMobileMenu = () => {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("is-open");
  isMenuOpen = false;
};
// Reusable function with parameters (practice pattern)
const updateHeadingText = (newText) => {
  if (!heading) return;
  heading.textContent = newText;
};
// ----- Event Listeners -----
// 1) Set year on page load
setCurrentYear();
// 2) Hamburger menu toggle
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    toggleMobileMenu();
  });
}
// 3) Close mobile menu when a mobile link is clicked
if (mobileMenu) {
  mobileMenu.addEventListener("click", (event) => {
    // If they clicked on an <a> inside the menu, close it.
    if (event.target.tagName === "A") {
      closeMobileMenu();
    }
  });
}
// 4) CTA Button: "Book Now" (placeholder behavior)
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    updateHeadingText("Booking coming next - great choice!");
  });
}
// 5) Call Button: try to use the phone number in the footer
if (callBtn) {
  callBtn.addEventListener("click", () => {
    // If you later set phoneLink href to tel;, this will work perfectly.
    // For now, this is a beginner-friendly placeholder.
    if (phoneLink) {
      updateHeadingText("Call us at " + phoneLink.textContent);
    } else {
      updateHeadingText("Call feature coming next!");
    }
  });
}

// Rendering features using forEach.
// Add rendering features function
const renderFeatures = () => {
  if (!featureGrid) return; // Checks whether the target (featuredGrid) container is missing. If it is missing stop before trying to use the code.

  //Clear the container first so calling this function again will not duplicate cards.
  featureGrid.innerHTML = "";

  services.forEach((service) => {
    const card = document.createElement("article");
    card.classList.add("feature-card");
    card.innerHTML = ` 
    <img src="${service.image}" 
    alt="${service.title}" 
    class="feature-img" /> 
    <h3 class="feature-title">${service.title}</h3> 
    <p class="featured-text">${service.text}</p> `;
    featureGrid.appendChild(card);
  });
};

// Render features with map() (teaching)
const renderFeaturesMap = () => {
  const cardsHTML = services // connects line 105 to 117 then pulls from line 17-33
    .map((service) => {
      return `
    <article class="feature-card">
      <img src="${service.image}" alt="${service.title}" class="feature-img" />
      <h3 class="feature-title">${service.title}</h3>
      <p class="feature-text">${service.text}</p>
    </article>
    `;
    })
    .join(""); // Joins the array of strings into a single string
  featureGrid.innerHTML = cardsHTML;
};

renderFeatures(); // This calls features render.
