const grid = document.querySelector("#quoteGrid");
const filters = document.querySelector("#filters");
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

document.querySelector("#year").textContent = new Date().getFullYear();

function renderQuotes(items) {
  if (!items.length) {
    grid.innerHTML = '<p class="muted">No reflections in this category yet.</p>';
    return;
  }
  grid.innerHTML = items.map((item) => `
    <article class="quote-card">
      <span class="q-mark">“</span>
      <p>${escapeHtml(item.text)}</p>
      <small>${escapeHtml(item.source)}</small>
    </article>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadQuotes(category = "all") {
  grid.innerHTML = '<div class="loading">Loading the mindset…</div>';
  try {
    const response = await fetch(`/api/quotes?category=${encodeURIComponent(category)}`);
    if (!response.ok) throw new Error("Could not load quotes");
    const data = await response.json();
    renderQuotes(data.quotes || []);
  } catch {
    grid.innerHTML = '<p class="muted">The reflections could not load right now. Please refresh.</p>';
  }
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  filters.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  loadQuotes(button.dataset.category);
});

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) nav.classList.remove("open");
});

loadQuotes();
