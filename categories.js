// 📦 SAME SAMPLE DATA (shared idea with Resources module)
const resources = [
  { id: 1, title: "HCI Notes", course: "Computer Science", views: 10 },
  { id: 2, title: "Algorithms Basics", course: "Computer Science", views: 30 },
  { id: 3, title: "Linear Algebra", course: "Mathematics", views: 25 },
  { id: 4, title: "Contract Law Intro", course: "Law", views: 15 },
];

// =========================
// 📂 OPEN CATEGORY
// =========================

let currentCategory = [];

function openCategory(category) {

  currentCategory = resources.filter(r => r.course === category);

  document.getElementById("categoryGrid").classList.add("hidden");
  document.getElementById("categoryView").classList.remove("hidden");

  document.getElementById("categoryTitle").innerText = category;

  document.getElementById("breadcrumb").innerText =
    `Home > Categories > ${category}`;

  renderCategory(currentCategory);
}

// =========================
// 📊 RENDER CATEGORY RESOURCES
// =========================

function renderCategory(data) {
  const container = document.getElementById("categoryResources");

  container.innerHTML = "";

  data.forEach(r => {
    container.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p>${r.course}</p>
        <small>Views: ${r.views}</small>
      </div>
    `;
  });
}

// =========================
// 🔙 BACK FUNCTION
// =========================

function goBack() {
  document.getElementById("categoryGrid").classList.remove("hidden");
  document.getElementById("categoryView").classList.add("hidden");

  document.getElementById("breadcrumb").innerText =
    "Home > Categories";
}

// =========================
// 🎛️ SORT SYSTEM
// =========================

function sortResources() {
  const value = document.getElementById("sortSelect").value;

  let sorted = [...currentCategory];

  if (value === "az") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (value === "newest") {
    sorted.reverse(); // simulated
  }

  if (value === "popular") {
    sorted.sort((a, b) => b.views - a.views);
  }

  renderCategory(sorted);
}

// =========================
// 🌙 DARK MODE (HCI: personalization)
// =========================

const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

// load saved theme
window.onload = () => {
  const theme = localStorage.getItem("theme");
  if (theme) document.body.className = theme;
};