document.getElementById("hamburger").onclick = function () {
  document.querySelector(".nav-menu").classList.toggle("active");
};

// for testimonial slider
const slider = document.querySelector(".slider");
const prevBtn = document.querySelector(".controls button:first-child");
const nextBtn = document.querySelector(".controls button:last-child");

prevBtn.addEventListener("click", () => {
  slider.scrollBy({
    left: -340, // match .slide width
    behavior: "smooth",
  });
});

nextBtn.addEventListener("click", () => {
  slider.scrollBy({
    left: 340, // match .slide width
    behavior: "smooth",
  });
});

// for gallery
document.querySelectorAll(".gallery img").forEach((img) => {
  img.onclick = function () {
    document.getElementById("modal-img").src = this.src;
    document.getElementById("image-modal").classList.add("active");
  };
});

// Close when clicking the cross
document.addEventListener("DOMContentLoaded", function () {
  const closeBtn = document.querySelector(".close-modal");
  if (closeBtn) {
    closeBtn.onclick = function () {
      document.getElementById("image-modal").classList.remove("active");
    };
  }
});

// Close when clicking outside the image
// document.getElementById("image-modal").onclick = function (e) {
//   if (e.target === this) this.classList.remove("active");
// };

// for hamburger
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("close-menu");
const navMenu = document.querySelector(".nav-menu");

hamburger.onclick = function () {
  navMenu.classList.add("active");
  hamburger.style.display = "none";
  closeMenu.style.display = "flex";
};

closeMenu.onclick = function () {
  navMenu.classList.remove("active");
  hamburger.style.display = "flex";
  closeMenu.style.display = "none";
};

// for header links
// document.querySelectorAll(".nav-link").forEach((link) => {
//   link.addEventListener("click", function (e) {
//     const href = this.getAttribute("href");
//     // Map link text to section IDs
//     let sectionId = "";
//     if (href === "#" || href === "#home") sectionId = "home";
//     else if (href === "#about" || href.toLowerCase().includes("about"))
//       sectionId = "about-section";
//     else if (href === "#menu" || href.toLowerCase().includes("menu"))
//       sectionId = "menu-heading";
//     else if (href === "#gallery" || href.toLowerCase().includes("gallery"))
//       sectionId = "gallery-heading";
//     else if (
//       href === "#testimonials" ||
//       href.toLowerCase().includes("testimonial")
//     )
//       sectionId = "testimonials";
//     else if (href === "#contact" || href.toLowerCase().includes("contact"))
//       sectionId = "contact";
//     else sectionId = href.replace("#", "");

//     const target = document.getElementById(sectionId);
//     if (target) {
//       e.preventDefault();
//       target.scrollIntoView({ behavior: "smooth" });
//       // Close menu on mobile after click
//       const navMenu = document.querySelector(".nav-menu");
//       const hamburger = document.getElementById("hamburger");
//       const closeMenu = document.getElementById("close-menu");
//       if (navMenu.classList.contains("active")) {
//         navMenu.classList.remove("active");
//         hamburger.style.display = "flex";
//         closeMenu.style.display = "none";
//       }
//     }
//   });
// });
