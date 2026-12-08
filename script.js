// Structured data for modals & command palette
const PROJECTS = {
  pulse: {
    category: "Full-Stack · SaaS Telemetry",
    title: "Pulse Analytics Dashboard",
    summary:
      "A real-time observability and product analytics workspace built for high-growth SaaS teams to slice event streams with sub-second latency.",
    highlights: [
      "Designed a virtualized grid & drag-and-drop widget engine handling 50k+ live data points at 60fps.",
      "Optimized PostgreSQL materialized views and Redis query caching, cutting p95 query time by 42%.",
      "Built role-based access control, saved views, and real-time WebSocket anomaly alerts."
    ],
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Redis", "WebSockets"]
  },
  aura: {
    category: "Full-Stack · Headless Commerce",
    title: "Aura Commerce Platform",
    summary:
      "A modern headless storefront engineered for speed, instant faceted search, and frictionless multi-currency checkout.",
    highlights: [
      "Achieved 99 Lighthouse Performance score with edge-cached catalog pages and optimistic cart mutations.",
      "Integrated Stripe Payment Element with webhook-driven order fulfillment and inventory locking.",
      "Increased mobile checkout conversion by 24% through a streamlined single-page flow."
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "Redis", "PostgreSQL"]
  },
  kinetix: {
    category: "Open Source · Design System",
    title: "Kinetix UI Kit",
    summary:
      "A zero-dependency, accessible UI component library focused on keyboard ergonomics, CSS custom property theming, and tiny bundle footprint.",
    highlights: [
      "4.2kB gzipped core with full WAI-ARIA patterns for dialogs, comboboxes, tabs, and roving tabindex.",
      "Native CSS token architecture supporting instant dark/light and high-contrast themes.",
      "Adopted by 6,400+ developers on GitHub with automated Playwright accessibility tests."
    ],
    stack: ["TypeScript", "Modern CSS", "WAI-ARIA", "Playwright", "Vitest"]
  },
  synth: {
    category: "Frontend · Creative Tooling",
    title: "SynthFlow Studio",
    summary:
      "Browser-based collaborative audio and MIDI step sequencer powered by WebAudio API and offscreen Canvas rendering.",
    highlights: [
      "Engineered a sample-accurate lookahead scheduler maintaining <12ms audio latency.",
      "Rendered real-time multi-track waveforms at 60fps on Canvas with zoom and scrubbing.",
      "Enabled instant URL-encoded session sharing with zero backend storage required."
    ],
    stack: ["WebAudio API", "Canvas", "TypeScript", "Web Workers"]
  },
  trace: {
    category: "Open Source · Developer CLI",
    title: "TraceLens CLI",
    summary:
      "An interactive terminal tool for inspecting OpenTelemetry traces, spotting N+1 database queries, and gating latency regressions in CI.",
    highlights: [
      "Renders color-coded span waterfalls directly in the terminal from OTLP JSON or live endpoints.",
      "Detects duplicate SQL patterns automatically and outputs GitHub Actions annotations.",
      "Downloaded 180k+ times/month on npm."
    ],
    stack: ["Node.js", "TypeScript", "OpenTelemetry", "CLI"]
  },
  atlas: {
    category: "Frontend · Data Visualization",
    title: "Atlas Climate Explorer",
    summary:
      "Interactive geospatial dashboard visualizing 100k+ historical climate anomalies with synchronized accessible data tables.",
    highlights: [
      "Combined WebGL/Canvas scatter layers with D3 scales for smooth pan-and-zoom exploration.",
      "Built keyboard-navigable region summaries and screen-reader-friendly chart descriptions.",
      "Passed WCAG 2.2 AA+ contrast and keyboard operability audits."
    ],
    stack: ["React", "D3.js", "Canvas", "Tailwind CSS", "WCAG 2.2"]
  },
  intellidoc: {
    category: "AI / ML · NLP & Computer Vision",
    title: "IntelliDoc ML & RAG Assistant",
    summary:
      "An end-to-end machine learning and retrieval-augmented generation (RAG) workspace for classifying academic PDFs and answering grounded questions.",
    highlights: [
      "Trained and evaluated text classification models with Scikit-learn & PyTorch, achieving 94% F1 score.",
      "Built semantic chunking and vector similarity retrieval served over FastAPI with streaming responses.",
      "Designed a clean React interface displaying source citations and confidence scores."
    ],
    stack: ["Python", "PyTorch", "Scikit-learn", "FastAPI", "React", "Vector Search"]
  }
};

const ARTICLES = {
  cls: {
    tag: "Performance · 6 min read",
    title: "Eliminating Layout Shift in Real-Time Dashboards",
    paragraphs: [
      "Streaming telemetry and async widgets often cause jarring content jumps when cards resize as data arrives. The fix starts with reserving explicit geometry before hydration.",
      "Key takeaways: lock aspect ratios and min-heights on skeleton containers, apply `contain: layout style` to independent dashboard tiles, and animate updates using `transform` and `opacity` rather than layout-triggering properties.",
      "In production, these three rules dropped Cumulative Layout Shift (CLS) from 0.19 to 0.004 across 40+ dashboard views."
    ]
  },
  tokens: {
    tag: "Design Systems · 8 min read",
    title: "Zero-Runtime Theme Tokens with Modern CSS",
    paragraphs: [
      "JavaScript theme providers often introduce bundle overhead and flash-of-unstyled-content on initial load. Native CSS custom properties solve both cleanly.",
      "By separating primitive palette tokens from semantic surface/text/border tokens, switching themes becomes a single class or `data-theme` attribute toggle—with zero React re-renders.",
      "Pair this with `prefers-color-scheme` and `localStorage` persistence in a tiny inline or deferred script for instant, flicker-free rendering."
    ]
  },
  a11y: {
    tag: "Accessibility · 5 min read",
    title: "Building Keyboard-First Modals & Command Palettes",
    paragraphs: [
      "The native HTML `<dialog>` element gives us top-layer stacking, Escape-to-close, and backdrop styling out of the box—eliminating hundreds of lines of brittle portal code.",
      "For command palettes, combine `<dialog>` with `aria-activedescendant` or roving selection, arrow-key navigation, and automatic focus restoration when the dialog closes."
    ]
  }
};

const EMAIL_ADDRESS = "eshetuhenok@portifolio.dev";

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

// Theme persistence
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portifolio-theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

function applyTheme(isLight) {
  document.body.classList.toggle("light", isLight);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }
}

applyTheme(savedTheme ? savedTheme === "light" : prefersLight);

themeToggle?.addEventListener("click", () => {
  const isLight = !document.body.classList.contains("light");
  applyTheme(isLight);
  localStorage.setItem("portifolio-theme", isLight ? "light" : "dark");
  showToast(isLight ? "Light theme enabled" : "Dark theme enabled");
});

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Custom cursor & magnetic buttons (desktop fine pointers only)
const cursor = document.querySelector(".cursor");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

if (cursor && !coarsePointer && !reducedMotion) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("active"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
  });

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });

  document.querySelectorAll(".project").forEach((project) => {
    project.addEventListener("pointermove", (event) => {
      const rect = project.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      project.style.setProperty("--tilt-x", `${y * -4.5}deg`);
      project.style.setProperty("--tilt-y", `${x * 4.5}deg`);
    });
    project.addEventListener("pointerleave", () => {
      project.style.setProperty("--tilt-x", "0deg");
      project.style.setProperty("--tilt-y", "0deg");
    });
  });
}

// Scroll progress bar
const progressBar = document.querySelector(".page-progress");
window.addEventListener(
  "scroll",
  () => {
    if (!progressBar) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
  },
  { passive: true }
);

// Scroll reveal + stat counter animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("hero-stats")) {
          animateStats(entry.target);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
  revealObserver.observe(el);
});

function animateStats(container) {
  if (reducedMotion) return;
  container.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// Active nav link on scroll
const navLinks = document.querySelectorAll("[data-nav-link]");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === id);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// Rotating hero role tagline
const roles = [
  "AI & machine learning systems",
  "scalable design systems",
  "high-throughput APIs",
  "accessible web apps"
];
const typedRoleEl = document.querySelector(".typed-role");
if (typedRoleEl && !reducedMotion) {
  let roleIndex = 0;
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    typedRoleEl.textContent = roles[roleIndex];
  }, 3200);
}

// Interactive Hero Code Tabs
const codeTabs = document.querySelectorAll(".code-tab");
const codePanels = document.querySelectorAll(".code-panel");

codeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    codeTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    codePanels.forEach((panel) => {
      const match = panel.dataset.panel === target;
      panel.hidden = !match;
      panel.classList.toggle("active", match);
    });
  });
});

// Project Category Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project[data-category]");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) card.classList.add("visible");
    });
  });
});

// Mobile Drawer
const mobileDrawer = document.getElementById("mobile-drawer");
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");

function setDrawer(open) {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.hidden = !open;
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
}

mobileMenuBtn?.addEventListener("click", () => {
  setDrawer(mobileDrawer.hidden);
});

document.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", () => setDrawer(false));
});

// Copy Email Buttons
document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast(`Copied ${EMAIL_ADDRESS} to clipboard`);
    } catch {
      showToast(`Email: ${EMAIL_ADDRESS}`);
    }
  });
});

// Modals (<dialog>)
const projectModal = document.getElementById("project-modal");
const articleModal = document.getElementById("article-modal");
const resumeModal = document.getElementById("resume-modal");
const cmdModal = document.getElementById("cmd-modal");

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest("dialog")?.close());
});

document.querySelectorAll("dialog.modal").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// Open Project Case Study
document.querySelectorAll("[data-open-project]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = PROJECTS[btn.dataset.openProject];
    if (!data || !projectModal) return;

    document.getElementById("project-modal-category").textContent = data.category;
    document.getElementById("project-modal-title").textContent = data.title;

    const body = document.getElementById("project-modal-body");
    body.innerHTML = `
      <p>${data.summary}</p>
      <h4>Key Engineering Highlights</h4>
      <ul>${data.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h4>Technology Stack</h4>
      <div class="project-tags">${data.stack.map((tech) => `<span>${tech}</span>`).join("")}</div>
    `;
    projectModal.showModal();
  });
});

// Open Article Summary
document.querySelectorAll("[data-open-article]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = ARTICLES[btn.dataset.openArticle];
    if (!data || !articleModal) return;

    document.getElementById("article-modal-tag").textContent = data.tag;
    document.getElementById("article-modal-title").textContent = data.title;
    document.getElementById("article-modal-body").innerHTML = data.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    articleModal.showModal();
  });
});

// Open Resume Modal & Print
document.querySelectorAll("[data-open-resume]").forEach((btn) => {
  btn.addEventListener("click", () => resumeModal?.showModal());
});

document.getElementById("print-resume-btn")?.addEventListener("click", () => {
  window.print();
});

// Command Palette
const cmdInput = document.getElementById("cmd-input");
const cmdList = document.getElementById("cmd-list");
let selectedCmdIndex = 0;

const COMMANDS = [
  { label: "Jump to About & Services", hint: "Section", action: () => scrollToSection("#about") },
  { label: "Jump to Skills & Stack", hint: "Section", action: () => scrollToSection("#skills") },
  { label: "Jump to Experience", hint: "Section", action: () => scrollToSection("#experience") },
  { label: "Jump to Featured Projects", hint: "Section", action: () => scrollToSection("#projects") },
  { label: "Jump to Testimonials", hint: "Section", action: () => scrollToSection("#testimonials") },
  { label: "Jump to Engineering Articles", hint: "Section", action: () => scrollToSection("#writing") },
  { label: "Jump to Contact", hint: "Section", action: () => scrollToSection("#contact") },
  { label: "Open Resume / CV", hint: "Modal", action: () => resumeModal?.showModal() },
  { label: "Toggle Dark / Light Theme", hint: "Action", action: () => themeToggle?.click() },
  { label: "Copy Email Address", hint: EMAIL_ADDRESS, action: () => document.querySelector("[data-copy-email]")?.click() }
];

function scrollToSection(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
}

function renderCommands(query = "") {
  if (!cmdList) return;
  const q = query.trim().toLowerCase();
  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q));
  selectedCmdIndex = 0;

  if (!filtered.length) {
    cmdList.innerHTML = `<li class="cmd-item"><span>No matching commands</span><span></span></li>`;
    return;
  }

  cmdList.innerHTML = filtered
    .map(
      (cmd, idx) => `
      <li>
        <button type="button" class="cmd-item ${idx === 0 ? "selected" : ""}" data-cmd-idx="${idx}">
          <span>${cmd.label}</span>
          <span>${cmd.hint}</span>
        </button>
      </li>`
    )
    .join("");

  cmdList.querySelectorAll("[data-cmd-idx]").forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      cmdModal?.close();
      filtered[idx].action();
    });
  });
}

function openCmdPalette() {
  if (!cmdModal || !cmdInput) return;
  cmdInput.value = "";
  renderCommands();
  cmdModal.showModal();
  cmdInput.focus();
}

document.querySelector(".cmd-trigger")?.addEventListener("click", openCmdPalette);
document.getElementById("footer-cmd-btn")?.addEventListener("click", openCmdPalette);

cmdInput?.addEventListener("input", () => renderCommands(cmdInput.value));

cmdInput?.addEventListener("keydown", (event) => {
  const items = cmdList?.querySelectorAll("[data-cmd-idx]") || [];
  if (!items.length) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
  } else if (event.key === "Enter") {
    event.preventDefault();
    items[selectedCmdIndex]?.click();
    return;
  } else {
    return;
  }

  items.forEach((item, idx) => item.classList.toggle("selected", idx === selectedCmdIndex));
  items[selectedCmdIndex]?.scrollIntoView({ block: "nearest" });
});

window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (cmdModal?.open) {
      cmdModal.close();
    } else {
      openCmdPalette();
    }
  } else if (event.key === "Escape" && mobileDrawer && !mobileDrawer.hidden) {
    setDrawer(false);
  }
});

// Contact Form Validation & Feedback
const contactForm = document.getElementById("contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();

  if (!name || !email || !email.includes("@") || message.length < 10) {
    status.textContent = "Please provide your name, a valid email, and a short message (10+ chars).";
    return;
  }

  status.textContent = `Thanks, ${name}! Your inquiry is ready—I'll reply to ${email} within 24 hours.`;
  showToast("Message prepared successfully");
  contactForm.reset();
});


// Profile Photo & Certifications Gallery (persisted on PC in uploads/, read-only gallery on other devices)
const profilePhoto = document.getElementById("profile-photo");
const profileMonogram = document.getElementById("profile-monogram");
const profilePhotoInput = document.getElementById("profile-photo-input");
const uploadPhotoBtn = document.getElementById("upload-photo-btn");

const certListEl = document.getElementById("credential-list");
const certFormEl = document.getElementById("cert-upload-form");
const toggleCertFormBtn = document.getElementById("toggle-cert-form-btn");
const cancelCertBtn = document.getElementById("cancel-cert-btn");

let canEditOnPc = false;
let galleryState = { profilePhoto: "", certifications: [] };

function showProfileImage(src) {
  if (!profilePhoto || !profileMonogram || !src) return;
  profilePhoto.src = src;
  profilePhoto.hidden = false;
  profileMonogram.hidden = true;
}

function showProfileMonogram() {
  if (!profilePhoto || !profileMonogram) return;
  profilePhoto.hidden = true;
  profileMonogram.hidden = false;
}

function escapeHtml(str = "") {
  return str.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function renderGallery() {
  if (galleryState.profilePhoto) {
    showProfileImage(galleryState.profilePhoto);
  } else {
    showProfileMonogram();
  }

  if (!certListEl) return;
  const items = galleryState.certifications || [];

  if (!items.length) {
    certListEl.innerHTML = canEditOnPc
      ? `<p class="credential-empty">No certifications uploaded yet. Click <strong>+ Upload</strong> to save certificates to your PC.</p>`
      : `<p class="credential-empty">No certifications uploaded yet.</p>`;
    return;
  }

  certListEl.innerHTML = items
    .map((item) => {
      const hasFile = Boolean(item.filePath);
      const isPdf = item.fileType?.includes("pdf") || item.filePath?.toLowerCase().endsWith(".pdf");
      const thumbHtml = hasFile
        ? isPdf
          ? `<span class="cert-pdf-badge">PDF</span>`
          : `<img src="${escapeHtml(item.filePath)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
        : `<span class="cert-pdf-badge">AWARD</span>`;

      return `
        <article class="cert-gallery-card">
          ${canEditOnPc ? `<button type="button" class="cert-gallery-delete" data-delete-cert="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.title)}">✕</button>` : ""}
          <button type="button" class="cert-gallery-thumb" data-view-cert="${escapeHtml(item.id)}" ${hasFile ? "" : "disabled"}>
            ${thumbHtml}
          </button>
          <div class="cert-gallery-info">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.issuer)}</span>
          </div>
        </article>`;
    })
    .join("");

  certListEl.querySelectorAll("[data-view-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cert = items.find((c) => c.id === btn.dataset.viewCert);
      if (!cert?.filePath || !projectModal) return;
      document.getElementById("project-modal-category").textContent = "Certification / Award";
      document.getElementById("project-modal-title").textContent = cert.title;
      const body = document.getElementById("project-modal-body");
      const isPdf = cert.fileType?.includes("pdf") || cert.filePath.toLowerCase().endsWith(".pdf");
      body.innerHTML = isPdf
        ? `<p>${escapeHtml(cert.issuer)}</p><iframe class="cert-preview-frame" src="${escapeHtml(cert.filePath)}" title="${escapeHtml(cert.title)}"></iframe>`
        : `<p>${escapeHtml(cert.issuer)}</p><img class="cert-preview-img" src="${escapeHtml(cert.filePath)}" alt="${escapeHtml(cert.title)}" />`;
      projectModal.showModal();
    });
  });

  if (canEditOnPc) {
    certListEl.querySelectorAll("[data-delete-cert]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.deleteCert;
        const res = await fetch(`/api/certifications/${encodeURIComponent(id)}`, { method: "DELETE" });
        if (res.ok) {
          galleryState.certifications = galleryState.certifications.filter((c) => c.id !== id);
          renderGallery();
          showToast("Certification removed");
        }
      });
    });
  }
}

async function initGallery() {
  try {
    const capRes = await fetch("/api/capabilities", { cache: "no-store" });
    if (capRes.ok) {
      const cap = await capRes.json();
      canEditOnPc = Boolean(cap.canEdit);
    }
  } catch {
    canEditOnPc = false;
  }

  if (canEditOnPc) {
    if (uploadPhotoBtn) uploadPhotoBtn.hidden = false;
    if (toggleCertFormBtn) toggleCertFormBtn.hidden = false;
  }

  try {
    const res = await fetch("uploads/gallery.json", { cache: "no-store" });
    if (res.ok) {
      galleryState = await res.json();
    }
  } catch {
    // Keep empty state if gallery.json is missing
  }

  renderGallery();
}

uploadPhotoBtn?.addEventListener("click", () => profilePhotoInput?.click());

profilePhotoInput?.addEventListener("change", () => {
  const file = profilePhotoInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    if (typeof reader.result !== "string") return;
    try {
      const res = await fetch("/api/profile-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl: reader.result })
      });
      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      galleryState.profilePhoto = data.profilePhoto;
      renderGallery();
      showToast("Profile photo saved to PC");
    } catch {
      showToast("Could not save photo — make sure server.js is running on your PC");
    }
  };
  reader.readAsDataURL(file);
});

toggleCertFormBtn?.addEventListener("click", () => {
  if (!certFormEl) return;
  certFormEl.hidden = !certFormEl.hidden;
});

cancelCertBtn?.addEventListener("click", () => {
  if (!certFormEl) return;
  certFormEl.reset();
  certFormEl.hidden = true;
});

certFormEl?.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("cert-title")?.value.trim();
  const issuer = document.getElementById("cert-issuer")?.value.trim();
  const file = document.getElementById("cert-file")?.files?.[0];
  if (!title || !issuer) return;

  const submitEntry = async (dataUrl = "", fileType = "") => {
    try {
      const res = await fetch("/api/certifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, issuer, dataUrl, fileType })
      });
      if (!res.ok) throw new Error("Save failed");
      const entry = await res.json();
      galleryState.certifications.unshift(entry);
      renderGallery();
      certFormEl.reset();
      certFormEl.hidden = true;
      showToast("Certification saved to PC gallery");
    } catch {
      showToast("Could not save — make sure server.js is running on your PC");
    }
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => submitEntry(typeof reader.result === "string" ? reader.result : "", file.type);
    reader.readAsDataURL(file);
  } else {
    submitEntry();
  }
});

initGallery();
