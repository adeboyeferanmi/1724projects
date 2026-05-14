const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const videoLightbox = document.querySelector("[data-video-lightbox]");
const videoLightboxPlayer = document.querySelector("[data-video-lightbox-player]");
const videoLightboxClose = document.querySelector("[data-video-lightbox-close]");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const clickableImages = [
  ...document.querySelectorAll(".design-image img, .media-card img, .certificate-card img"),
];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const revealItems = [
  ...document.querySelectorAll(
    ".brand, .main-nav a, .hero-content, .hero-stats, .section-heading, .about-text p, .statement-panel article, .service-card, .design-copy, .design-image, .design-video, .design-board, .design-board div, .media-card, .video-card, .certificate-card, .contact-content, .contact-lines a, .contact-lines span, .contact-form label, .contact-form button"
  ),
];

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 20);
}

function closeNav() {
  nav.classList.remove("open");
  header.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  header.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => observer.observe(section));

revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.transitionDelay = `${Math.min(index % 6, 5) * 0.06}s`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.12,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

if (year) {
  year.textContent = new Date().getFullYear();
}

function openLightbox(image) {
  if (!lightbox || !lightboxImage) return;

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt || "Image preview";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;

  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = projectModal && !projectModal.hidden ? "hidden" : "";
}

function openVideoLightbox(video) {
  if (!videoLightbox || !videoLightboxPlayer) return;

  const source = video.querySelector("source");
  const previewSource = videoLightboxPlayer.querySelector("source");
  if (!source || !previewSource) return;

  pauseModalVideos();
  previewSource.src = source.src || source.getAttribute("src") || "";
  videoLightboxPlayer.load();
  videoLightbox.hidden = false;
  document.body.style.overflow = "hidden";
  videoLightboxPlayer.play().catch(() => {});
}

function closeVideoLightbox() {
  if (!videoLightbox || !videoLightboxPlayer) return;

  videoLightboxPlayer.pause();
  videoLightbox.hidden = true;
  const previewSource = videoLightboxPlayer.querySelector("source");
  if (previewSource) previewSource.src = "";
  videoLightboxPlayer.load();
  document.body.style.overflow = projectModal && !projectModal.hidden ? "hidden" : "";
}

clickableImages.forEach((image) => {
  image.addEventListener("click", () => openLightbox(image));
});

const projectDetails = {
  "bungalow-home-office": {
    images: [
      "images/WhatsApp Image 2026-05-08 at 7.59.47 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 8.38.45 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.54 AM (1).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.08 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.09 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.10 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.10 PM (1).jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.54 AM (2).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.30 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.30 PM (1).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.30 PM (2).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.31 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.31 PM (1).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.37.31 PM (3).jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.58 AM (1).jpeg",
    ],
    videos: [
      "videos/WhatsApp Video 2026-05-06 at 11.26.28 PM.mp4",
      "videos/WhatsApp Video 2026-05-06 at 11.23.32 PM (1).mp4",
      "videos/WhatsApp Video 2026-05-11 at 10.56.47 AM.mp4",
      "videos/WhatsApp Video 2026-05-08 at 4.37.09 PM.mp4",
      "videos/WhatsApp Video 2026-05-11 at 10.59.39 AM.mp4",
    ],
  },
  "modern-duplex-exterior": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.54 AM (1).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.25.28 PM (2).jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.25.28 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.25.58 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.27.22 PM.jpeg",
      "images/WhatsApp Image 2026-05-08 at 4.29.51 PM.jpeg",
      "images/project-1.jpeg",
    ],
    videos: ["WhatsApp Video 2026-05-06 at 11.02.12 PM.mp4"],
  },
  "contemporary-facade": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
      ],
    videos: ["WhatsApp Video 2026-05-07 at 3.23.34 PM.mp4"],
  },
  "luxury-duplex-design": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
    ],
    videos: ["WhatsApp Video 2026-05-08 at 4.37.09 PM.mp4"],
  },
  "residential-exterior": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
    ],
    videos: ["WhatsApp Video 2026-05-08 at 4.37.09 PM.mp4"],
  },
  "modern-residential-project": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
    ],
    videos: ["WhatsApp Video 2026-05-11 at 10.56.47 AM.mp4"],
  },
  "featured-residential-design": {
    images: [
      "images/WhatsApp Image 2026-05-11 at 11.02.13 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.01.28 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 8.24.41 PM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.53 AM.jpeg",
      "images/WhatsApp Image 2026-05-11 at 11.09.59 AM.jpeg",
    ],
    videos: [],
  },
};

// Project modal elements
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalDescription = document.getElementById("modalDescription");
const modalGallery = document.querySelector(".modal-gallery");
const modalVideoSection = document.querySelector(".modal-video-section");
const modalVideoGrid = document.getElementById("modalVideoGrid");

function pauseModalVideos() {
  document.querySelectorAll(".modal-video-container video").forEach((video) => {
    video.pause();
  });
}

// View Details Button Functionality - Opens Project Modal
const viewDetailsButtons = document.querySelectorAll(".view-details-btn");

viewDetailsButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation(); // Prevent event bubbling

    const parent = button.closest(".design-image, .design-video");
    if (!parent) return;

    // Get project info from the clicked item
    const titleEl = parent.querySelector("h3");
    const spanEl = parent.querySelector("span");

    if (projectModal) {
      // Set modal content
      if (titleEl) modalTitle.textContent = titleEl.textContent;
      if (spanEl) modalSubtitle.textContent = spanEl.textContent;

      const projectId = button.dataset.projectId;
      const cardImage = parent.querySelector("img");
      const selectedProject = projectDetails[projectId] || {};
      const cardImageSrc = cardImage?.getAttribute("src");
      const galleryImages = [...new Set([cardImageSrc, ...(selectedProject.images || [])].filter(Boolean))];
      const projectVideos = selectedProject.videos || [];

      // Build gallery HTML
      let galleryHTML = "";
      galleryImages.forEach((imgSrc, index) => {
        galleryHTML += `
          <div class="modal-gallery-item" data-index="${index}" style="animation-delay: ${index * 0.04}s">
            <img src="${imgSrc}" alt="Project image ${index + 1}">
            <div class="gallery-overlay">
              <span>View Image</span>
            </div>
          </div>
        `;
      });
      modalGallery.innerHTML = galleryHTML;

      if (modalVideoGrid) {
        modalVideoGrid.innerHTML = projectVideos
          .map(
            (videoSrc, index) => `
              <div class="modal-video-container" style="animation-delay: ${index * 0.06}s">
                <video controls preload="metadata" aria-label="Project video ${index + 1}">
                  <source src="${videoSrc}" type="video/mp4">
                  Your browser does not support the video tag.
                </video>
              </div>
            `
          )
          .join("");
      }

      if (modalVideoSection) {
        modalVideoSection.hidden = projectVideos.length === 0;
      }

      // Show modal
      projectModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  });
});

// Close modal functionality
if (modalClose) {
  modalClose.addEventListener("click", () => {
    projectModal.hidden = true;
    document.body.style.overflow = "";
    pauseModalVideos();
  });
}

// Close modal when clicking outside content
if (projectModal) {
  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      projectModal.hidden = true;
      document.body.style.overflow = "";
      pauseModalVideos();
    }
  });
}

// Close modal on Escape key
window.addEventListener("keydown", (event) => {
  const previewIsOpen =
    (lightbox && !lightbox.hidden) || (videoLightbox && !videoLightbox.hidden);

  if (event.key === "Escape" && projectModal && !projectModal.hidden && !previewIsOpen) {
    projectModal.hidden = true;
    document.body.style.overflow = "";
    pauseModalVideos();
  }
});

// Gallery item click - open in lightbox
document.addEventListener("click", (event) => {
  const galleryItem = event.target.closest(".modal-gallery-item");
  if (galleryItem) {
    const img = galleryItem.querySelector("img");
    if (img && lightbox && lightboxImage) {
      openLightbox(img);
    }
  }
});

document.addEventListener("click", (event) => {
  const videoContainer = event.target.closest(".modal-video-container");
  if (!videoContainer) return;

  const video = videoContainer.querySelector("video");
  if (video) {
    openVideoLightbox(video);
  }
});

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (videoLightbox) {
  videoLightbox.addEventListener("click", (event) => {
    if (event.target === videoLightbox) closeVideoLightbox();
  });
}

if (videoLightboxClose) {
  videoLightboxClose.addEventListener("click", closeVideoLightbox);
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }

  if (event.key === "Escape" && videoLightbox && !videoLightbox.hidden) {
    closeVideoLightbox();
  }
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = formData.get("name") || "Not provided";
  const contact = formData.get("contact") || "Not provided";
  const message = formData.get("message") || "Not provided";
  const whatsappMessage = [
    "Hello 1724 Project Limited, I would like to discuss a project.",
    "",
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Project Details: ${message}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/2349015952150?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappUrl, "_blank", "noopener");
});

// See More Button Functionality
const seeMoreButtons = document.querySelectorAll(".see-more-btn");

seeMoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetCategory = button.getAttribute("data-target");
    const moreItems = document.querySelectorAll(`.more-item[data-category="${targetCategory}"]`);
    const container = button.closest(".see-more-container");

    // Show all hidden items for this category
    moreItems.forEach((item, index) => {
      item.style.display = "";
      item.classList.add("reveal");
      // Add staggered animation delay
      item.style.animationDelay = `${index * 0.1}s`;
    });

    // Hide the "See More" button after clicking
    if (container) {
      container.style.display = "none";
    }

    // Re-observe the newly revealed items for scroll animations
    moreItems.forEach((item) => {
      revealObserver.observe(item);
    });
  });
});

