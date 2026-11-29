/**
 * ==========================================================================
 * JAY SINGH - PERSONAL PORTFOLIO JAVASCRIPT
 * Modern, clean, and beginner-friendly JavaScript
 * ==========================================================================
 */

// Wait for the DOM to be fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProjects();
  initNavbar();
  initContactForm();
  initUtilities();
});

/* ==========================================================================
   1. PROJECTS DATA & DYNAMIC RENDERING
   ==========================================================================
   VERY IMPORTANT:
   To add or update projects in the future, simply add or modify objects in the
   `projects` array below. The webpage will automatically render them!
   ========================================================================== */
const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A clean, modern, and fully responsive personal portfolio website built with HTML5, CSS3, JavaScript, and Bootstrap 5 to showcase skills, background, and academic projects.",
    // An elegant SVG visual representation of the project interface
    imageSvg: `
      <svg class="project-thumbnail-svg" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#0f172a"/>
        <rect x="25" y="25" width="350" height="170" rx="8" fill="#1e293b" stroke="#334155" stroke-width="2"/>
        <rect x="25" y="25" width="350" height="30" fill="#141d2e"/>
        <circle cx="45" cy="40" r="4" fill="#ef4444"/>
        <circle cx="60" cy="40" r="4" fill="#f59e0b"/>
        <circle cx="75" cy="40" r="4" fill="#10b981"/>
        <rect x="100" y="34" width="120" height="12" rx="4" fill="#334155"/>
        <rect x="50" y="80" width="130" height="18" rx="4" fill="#38bdf8"/>
        <rect x="50" y="110" width="200" height="8" rx="4" fill="#94a3b8"/>
        <rect x="50" y="125" width="170" height="8" rx="4" fill="#64748b"/>
        <rect x="50" y="150" width="80" height="24" rx="4" fill="#0284c7"/>
        <circle cx="310" cy="115" r="35" fill="#334155" stroke="#38bdf8" stroke-width="2"/>
        <path d="M295 115 L325 115 M310 100 L310 130" stroke="#38bdf8" stroke-width="2"/>
      </svg>
    `,
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
    // Placeholder links: Replace "#" with your actual hosted project and GitHub repository URLs
    liveLink: "#",
    githubLink: "#"
  },
  {
    title: "Calculator Application",
    description: "An interactive, responsive arithmetic calculator with keyboard support, clear display logic, history of basic calculations, and modern button animations.",
    imageSvg: `
      <svg class="project-thumbnail-svg" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#0f172a"/>
        <!-- Calculator Body -->
        <rect x="125" y="20" width="150" height="180" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
        <!-- Screen -->
        <rect x="140" y="35" width="120" height="35" rx="6" fill="#0b1120" stroke="#475569" stroke-width="1"/>
        <text x="250" y="60" fill="#38bdf8" font-family="monospace" font-size="16" font-weight="bold" text-anchor="end">42,500</text>
        <!-- Buttons grid -->
        <rect x="140" y="85" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="172" y="85" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="204" y="85" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="235" y="85" width="25" height="18" rx="4" fill="#f59e0b"/>

        <rect x="140" y="110" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="172" y="110" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="204" y="110" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="235" y="110" width="25" height="18" rx="4" fill="#0284c7"/>

        <rect x="140" y="135" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="172" y="135" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="204" y="135" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="235" y="135" width="25" height="18" rx="4" fill="#0284c7"/>

        <rect x="140" y="160" width="57" height="18" rx="4" fill="#334155"/>
        <rect x="204" y="160" width="25" height="18" rx="4" fill="#334155"/>
        <rect x="235" y="160" width="25" height="18" rx="4" fill="#10b981"/>
      </svg>
    `,
    technologies: ["JavaScript", "HTML5", "CSS3"],
    liveLink: "#",
    githubLink: "#"
  },
  {
    title: "To-Do List Application",
    description: "A task manager application featuring task creation, status toggle (pending/completed), item deletion, filter options, and state persistence with browser localStorage.",
    imageSvg: `
      <svg class="project-thumbnail-svg" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#0f172a"/>
        <rect x="60" y="25" width="280" height="170" rx="10" fill="#1e293b" stroke="#334155" stroke-width="2"/>
        <rect x="80" y="45" width="160" height="16" rx="4" fill="#38bdf8"/>
        <rect x="250" y="45" width="70" height="16" rx="8" fill="#10b981" opacity="0.2"/>
        
        <!-- Task Item 1 -->
        <rect x="80" y="80" width="240" height="28" rx="6" fill="#0f172a" stroke="#334155"/>
        <rect x="90" y="88" width="12" height="12" rx="3" fill="#10b981"/>
        <rect x="112" y="91" width="120" height="6" rx="3" fill="#94a3b8"/>
        
        <!-- Task Item 2 -->
        <rect x="80" y="116" width="240" height="28" rx="6" fill="#0f172a" stroke="#334155"/>
        <rect x="90" y="124" width="12" height="12" rx="3" fill="#10b981"/>
        <rect x="112" y="127" width="90" height="6" rx="3" fill="#94a3b8"/>

        <!-- Task Item 3 -->
        <rect x="80" y="152" width="240" height="28" rx="6" fill="#0f172a" stroke="#334155"/>
        <rect x="90" y="160" width="12" height="12" rx="3" fill="#1e293b" stroke="#64748b"/>
        <rect x="112" y="163" width="140" height="6" rx="3" fill="#cbd5e1"/>
      </svg>
    `,
    technologies: ["JavaScript", "HTML5", "CSS3", "localStorage"],
    liveLink: "#",
    githubLink: "#"
  }
];

/**
 * Dynamically renders project cards into #projectsContainer
 */
function renderProjects() {
  const container = document.getElementById("projectsContainer");
  if (!container) return;

  // Clear any existing content
  container.innerHTML = "";

  projects.forEach((project, index) => {
    // Generate coordinated accent class
    const accents = ["blue", "amber", "teal", "purple", "cyan"];
    const accent = project.accent || accents[index % accents.length];

    // Generate badges for technologies used
    const techBadgesHtml = project.technologies
      .map(tech => `<span class="tech-badge tech-badge-${accent}">${escapeHtml(tech)}</span>`)
      .join(" ");

    // Create column wrapper
    const col = document.createElement("div");
    col.className = "col-lg-4 col-md-6";

    // Build project card markup
    col.innerHTML = `
      <article class="project-card project-card-${accent} h-100">
        <!-- Thumbnail / Visual -->
        <div class="project-img-wrapper">
          ${project.imageSvg}
        </div>

        <!-- Project Details -->
        <div class="project-content p-4">
          <div class="d-flex flex-wrap gap-1 mb-3">
            ${techBadgesHtml}
          </div>
          <h3 class="project-title mb-2">${escapeHtml(project.title)}</h3>
          <p class="project-desc mb-4">${escapeHtml(project.description)}</p>

          <!-- Action Buttons -->
          <div class="project-actions mt-auto pt-2">
            <a href="${escapeHtml(project.liveLink)}" 
               class="btn btn-primary project-action-btn" 
               data-project="${escapeHtml(project.title)}" 
               data-type="demo">
              <i class="bi bi-box-arrow-up-right me-1"></i> Live Demo
            </a>
            <a href="${escapeHtml(project.githubLink)}" 
               class="btn btn-outline-custom project-action-btn" 
               data-project="${escapeHtml(project.title)}" 
               data-type="github">
              <i class="bi bi-github me-1"></i> GitHub Code
            </a>
          </div>
        </div>
      </article>
    `;

    container.appendChild(col);
  });

  // Attach click handler for placeholder actions
  attachProjectButtonListeners();
}

/**
 * Handles clicks on project buttons (demo & github links)
 * Shows a helpful message if the link is a placeholder '#'
 */
function attachProjectButtonListeners() {
  const buttons = document.querySelectorAll(".project-action-btn");
  buttons.forEach(button => {
    button.addEventListener("click", (e) => {
      const href = button.getAttribute("href");
      if (href === "#" || !href) {
        e.preventDefault();
        const projectTitle = button.getAttribute("data-project");
        const type = button.getAttribute("data-type");
        const message = type === "demo"
          ? `Placeholder Demo: Set the 'liveLink' in the projects array in script.js for "${projectTitle}".`
          : `Placeholder Code: Set the 'githubLink' in the projects array in script.js for "${projectTitle}".`;
        showToast(message);
      }
    });
  });
}

/* ==========================================================================
   2. DARK & LIGHT THEME TOGGLE (WITH LOCALSTORAGE)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const darkIcon = themeToggle?.querySelector(".theme-icon-dark");
  const lightIcon = themeToggle?.querySelector(".theme-icon-light");

  // Determine current theme: saved preference -> system preference -> default 'dark'
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "dark"); // Default dark mode per spec

  // Apply theme to document
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      localStorage.setItem("theme", newTheme);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      darkIcon?.classList.remove("d-none");
      lightIcon?.classList.add("d-none");
      themeToggle?.setAttribute("aria-label", "Switch to light theme");
    } else {
      darkIcon?.classList.add("d-none");
      lightIcon?.classList.remove("d-none");
      themeToggle?.setAttribute("aria-label", "Switch to dark theme");
    }
  }
}

/* ==========================================================================
   3. NAVBAR & SMOOTH SCROLLING
   ========================================================================== */
function initNavbar() {
  const navbarCollapse = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Auto-close mobile navbar when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        // Bootstrap Collapse instance
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Active navigation link highlighting on scroll
  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    const scrollPosition = window.scrollY + 120; // Offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        }
      });
    }
  }, { passive: true });
}

/* ==========================================================================
   4. CONTACT FORM VALIDATION & HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");
  const submitBtn = document.getElementById("submitBtn");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");

    // Clear previous alert
    formAlert.classList.add("d-none");
    formAlert.className = "alert d-none";

    // Validate inputs
    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      nameInput.classList.add("is-invalid");
      isValid = false;
    } else {
      nameInput.classList.remove("is-invalid");
      nameInput.classList.add("is-valid");
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailInput.classList.add("is-invalid");
      isValid = false;
    } else {
      emailInput.classList.remove("is-invalid");
      emailInput.classList.add("is-valid");
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      messageInput.classList.add("is-invalid");
      isValid = false;
    } else {
      messageInput.classList.remove("is-invalid");
      messageInput.classList.add("is-valid");
    }

    if (!isValid) {
      return;
    }

    // Simulation of form processing (since no backend is attached)
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      Sending...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      // Display friendly success notice
      formAlert.className = "alert alert-success d-block";
      formAlert.innerHTML = `
        <strong><i class="bi bi-check-circle-fill me-2"></i>Thank you, ${escapeHtml(nameInput.value.trim())}!</strong>
        <p class="small mb-0 mt-1">Your message has been validated successfully. Note: As this is a client-side portfolio template, connect your email service (such as EmailJS or Formspree) to receive inbox transmissions.</p>
      `;

      // Reset form fields
      form.reset();
      nameInput.classList.remove("is-valid");
      emailInput.classList.remove("is-valid");
      messageInput.classList.remove("is-valid");
    }, 700);
  });

  // Real-time cleanup of error states when user types
  ["contactName", "contactEmail", "contactMessage"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", () => {
        el.classList.remove("is-invalid");
      });
    }
  });
}

/* ==========================================================================
   5. UTILITIES (YEAR, BACK TO TOP, TOASTS)
   ========================================================================== */
function initUtilities() {
  // Set current year in footer dynamically
  const currentYearSpan = document.getElementById("currentYear");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // Back to top button
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
}

/**
 * Helper to display a lightweight toast notification
 * @param {string} message
 */
function showToast(message) {
  const toastEl = document.getElementById("actionToast");
  const toastMsg = document.getElementById("toastMessage");
  if (toastEl && toastMsg) {
    toastMsg.textContent = message;
    const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4500 });
    bsToast.show();
  } else {
    alert(message);
  }
}

/**
 * Escapes HTML characters to prevent XSS
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
