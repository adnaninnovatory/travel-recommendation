const DESTINATIONS = [
  {
    id: "beach-1",
    title: "Navagio & Turquoise Bays",
    category: "beach",
    country: "Greece",
    keywords: ["beach", "beaches", "coast", "ocean", "swim", "greece"],
    description: "Crystal-clear turquoise bays framed by limestone cliffs and calm waters.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "beach-2",
    title: "Golden Hour Coastlines",
    category: "beach",
    country: "Thailand",
    keywords: ["beach", "beaches", "sunset", "sand", "coast", "thailand"],
    description: "Wide sandy shores glowing at sunset with gentle coastal breezes.",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "temple-1",
    title: "Fushimi Shrine Gates",
    category: "temple",
    country: "Japan",
    keywords: ["temple", "temples", "shrine", "japan", "kyoto", "heritage"],
    description: "Thousands of vermilion torii gates winding through forested hills.",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "temple-2",
    title: "Golden Heritage Sanctuaries",
    category: "temple",
    country: "Thailand",
    keywords: ["temple", "temples", "gold", "architecture", "thailand", "bangkok"],
    description: "Intricate golden spires, courtyards, and traditional Southeast Asian design.",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "country-1",
    title: "Japan — Kyoto & Heritage Routes",
    category: "country",
    country: "Japan",
    keywords: ["country", "countries", "japan", "kyoto", "culture", "travel"],
    description: "Historic wooden streets, tranquil shrines, and seamless high-speed rail.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "country-2",
    title: "Italy — Cinque Terre & Coastal Towns",
    category: "country",
    country: "Italy",
    keywords: ["country", "countries", "italy", "coast", "village", "europe"],
    description: "Pastel harbor towns perched along dramatic Mediterranean cliffs.",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
  }
];

function fallbackImage(img) {
  img.onerror = null;
  const svg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="#e2e8f0"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="24">
        Wanderly Destination Preview
      </text>
    </svg>`
  );
  img.src = `data:image/svg+xml,${svg}`;
}

function renderSearchResults(query) {
  const resultsSection = document.getElementById("searchResultsSection");
  const resultsGrid = document.getElementById("searchResultsGrid");
  const resultsHeading = document.getElementById("resultsHeading");
  const resultsMeta = document.getElementById("resultsMeta");

  if (!resultsSection || !resultsGrid) return;

  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    resultsSection.classList.add("hidden");
    resultsGrid.innerHTML = "";
    return;
  }

  const matches = DESTINATIONS.filter((item) => {
    const haystack = [
      item.title,
      item.category,
      item.country,
      item.description,
      ...item.keywords
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(trimmed);
  });

  resultsSection.classList.remove("hidden");
  resultsHeading.textContent = `Search Results for "${query.trim()}"`;
  resultsMeta.textContent = `${matches.length} matching destination${matches.length === 1 ? "" : "s"} found.`;

  if (matches.length === 0) {
    resultsGrid.innerHTML = `<p class="muted">No destinations matched "${query.trim()}". Try searching for "beach", "temple", "Japan", or "Italy".</p>`;
    return;
  }

  resultsGrid.innerHTML = matches
    .map(
      (item) => `
      <article class="result-card">
        <img src="${item.image}" alt="${item.title} in ${item.country}" />
        <div class="result-card-body">
          <span class="badge">${item.category.toUpperCase()} &bull; ${item.country}</span>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");

  resultsGrid.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => fallbackImage(img));
  });
}

function initSearch() {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const resetBtn = document.getElementById("resetBtn");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = input.value.trim();
    if (!q) {
      renderSearchResults("");
      return;
    }

    const resultsSection = document.getElementById("searchResultsSection");
    if (!resultsSection) {
      window.location.href = `index.html?q=${encodeURIComponent(q)}`;
      return;
    }

    renderSearchResults(q);
    resultsSection.scrollIntoView({ behavior: "smooth" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      input.value = "";
      renderSearchResults("");
    });
  }

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q");
  if (initialQuery) {
    input.value = initialQuery;
    renderSearchResults(initialQuery);
  }
}

function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!contactForm || !statusEl) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    statusEl.classList.remove("hidden", "success", "error");

    if (!name || !emailValid || !subject || !message) {
      statusEl.classList.add("error");
      statusEl.textContent = "Please complete all fields with a valid email address before sending.";
      return;
    }

    statusEl.classList.add("success");
    statusEl.textContent = `Thank you, ${name}. Your message ("${subject}") has been prepared for ${email}.`;
    contactForm.reset();
  });
}

function initImagesAndYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => fallbackImage(img));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initImagesAndYear();
  initSearch();
  initContactForm();
});