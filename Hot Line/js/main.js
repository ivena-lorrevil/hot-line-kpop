document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Home Hero Issue Cycler
  const cycleHeroBtn = document.getElementById("cycleHeroBtn");
  const heroImg = document.getElementById("heroFeatureImg");
  const heroLabel = document.getElementById("heroFeatureLabel");
  if (cycleHeroBtn && heroImg && heroLabel && typeof HOTLINE_ITEMS !== "undefined") {
    let currentIdx = 0;
    cycleHeroBtn.addEventListener("click", () => {
      currentIdx = (currentIdx + 1) % HOTLINE_ITEMS.length;
      const item = HOTLINE_ITEMS[currentIdx];
      heroImg.src = item.image;
      heroImg.alt = item.title;
      heroLabel.textContent = `ISSUE ${String(currentIdx + 1).padStart(2, "0")} // ${item.title.split("//")[0].trim()}`;
    });
  }

  // Render Dynamic CMS Cards (Work & Journal pages)
  const grid = document.getElementById("cmsGrid");
  if (grid && typeof HOTLINE_ITEMS !== "undefined") {
    const renderCards = (filter = "All") => {
      const list = filter === "All"
        ? HOTLINE_ITEMS
        : HOTLINE_ITEMS.filter(item => item.category === filter);

      grid.innerHTML = list.map(item => `
        <article class="card">
          <img src="${item.image}" alt="${item.title}" class="card-img">
          <div class="card-body">
            <span class="tag">${item.category} • ${item.date}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-text">${item.summary}</p>
            <button class="btn btn-outline open-modal" data-id="${item.id}">Inspect Concept</button>
          </div>
        </article>
      `).join("");

      document.querySelectorAll(".open-modal").forEach(btn => {
        btn.addEventListener("click", () => openConceptModal(btn.dataset.id));
      });
    };

    renderCards();

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderCards(btn.dataset.filter);
      });
    });
  }

  // Modal Logic
  const modal = document.getElementById("conceptModal");
  const closeModal = document.getElementById("closeModal");

  function openConceptModal(id) {
    const item = HOTLINE_ITEMS.find(entry => entry.id === id);
    if (!item || !modal) return;
    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.title;
    document.getElementById("modalTag").textContent = `${item.category} // ${item.era}`;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDesc").textContent = item.details;
    modal.classList.add("open");
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // Contact Form Handler
  const form = document.getElementById("hotlineForm");
  const statusBanner = document.getElementById("formStatus");
  if (form && statusBanner) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const service = document.getElementById("inquiryType").value;
      statusBanner.style.display = "block";
      statusBanner.textContent = `Transmission received, ${name}. Your "${service}" brief is logged on the HOT LINE.`;
      form.reset();
    });
  }
});