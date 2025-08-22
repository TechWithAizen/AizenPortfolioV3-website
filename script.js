// ==============================
//         Typing Animation
// ==============================
const typingText = "Hello, I'm Steven your future developer";
let typingIndex = 0;
let typingTimer = null;

function typeTick() {
  const el = document.getElementById("typing-text");
  if (!el) return;

  if (typingIndex < typingText.length) {
    el.textContent += typingText.charAt(typingIndex++);
    typingTimer = setTimeout(typeTick, 100);
  }
}

function resetTyping() {
  clearTimeout(typingTimer);
  typingIndex = 0;

  const el = document.getElementById("typing-text");
  if (el) el.textContent = "";

  typeTick();
}

// ==============================
//          Progress Bars
// ==============================
function getBars() {
  return document.querySelectorAll(".progress-bar");
}

function resetBars() {
  const bars = getBars();

  bars.forEach(bar => {
    const target = bar.dataset.width || "0%";
    bar.dataset.target = target;

    //reset instantly
    bar.style.transition = "none";
    bar.style.width = "0%";

    //force reflow
    void bar.offsetWidth;
  });

  //animate to target
  requestAnimationFrame(() => {
    getBars().forEach(bar => {
      bar.style.transition = "width 2s ease";
      bar.style.width = bar.dataset.target;
    });
  });
}

function animateBarsOnce() {
  getBars().forEach(bar => {
    const target = bar.dataset.width || "0%";
    bar.style.width = target;
  });
}

// ==============================
//          Smooth Scroll
// ==============================
function smoothScroll(targetId) {
  const target = document.querySelector(targetId);
  if (!target) return;

  const startY = window.pageYOffset;
  const endY = target.getBoundingClientRect().top + window.pageYOffset;
  const distance = endY - startY;
  const duration = 800;
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    const t = Math.min(progress / duration, 1);

    //easeInOutCubic
    const ease = t < 0.5
      ? 4 * Math.pow(t, 3)
      : 1 - Math.pow(-2 * t + 2, 3) / 2;

    window.scrollTo(0, startY + distance * ease);

    if (progress < duration) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

// ==============================
//    Init for DOMContentLoaded
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  // Typing animation on load
  resetTyping();

  //Skills progress animation (on scroll into view)
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          resetBars();
        } else {
          getBars().forEach(bar => {
            bar.style.transition = "none";
            bar.style.width = "0%";
          });
        }
      });
    }, { threshold: 0.4 });

    io.observe(skillsSection);
  }

  //Nav links with smooth scroll + reset
  document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", e => {
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      e.preventDefault();
      smoothScroll(href);

      if (href === "#skills") {
        requestAnimationFrame(resetBars);
      } else if (href === "#home" || href === "#") {
        resetTyping();
      }
    });
  });

  //Direct load on #skills
  if (window.location.hash === "#skills") {
    requestAnimationFrame(animateBarsOnce);
  }

  //Mobile navigation toggle
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      mobileMenu.classList.toggle("open");
    });

    // Auto-close menu when a link is clicked
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("open");
      });
    });
  }
});