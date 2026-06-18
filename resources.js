// 📦 DATA (this simulates your database)
const resources = [
  {
    id: 1,
    title: "HCI Lecture Notes",
    course: "HCI",
    type: "Notes",
    tags: ["UI", "UX"],
    desc: "Introduction to usability principles and interface design."
  },
  {
    id: 2,
    title: "DBMS Past Paper 2023",
    course: "DBMS",
    type: "Past Paper",
    tags: ["Exam", "Important"],
    desc: "Database systems examination paper."
  },
  {
    id: 3,
    title: "Network Tutorial Week 2",
    course: "Network",
    type: "Tutorial",
    tags: ["TCP/IP"],
    desc: "Basics of networking protocols."
  }
];

// =========================
// 📦 STATE
// =========================

let filtered = [...resources];
let selectedResource = null;

// =========================
// 📌 RENDER FUNCTION
// =========================

function render(data) {
  const grid = document.getElementById("resourceGrid");
  grid.innerHTML = "";

  data.forEach(r => {
    grid.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p>${r.course} - ${r.type}</p>

        <button onclick="openModal(${r.id})">
          Preview
        </button>

        <button onclick="openModal(${r.id})">
          View
        </button>

        <button onclick="bookmark(${r.id})">
          Bookmark
        </button>

      </div>
    `;
  });
}

render(resources);

// =========================
// 🔍 SEARCH SYSTEM (LIVE)
// =========================

document.getElementById("search").addEventListener("input", (e) => {
  filterData();
});

// =========================
// 🎛️ FILTER SYSTEM
// =========================

document.getElementById("courseFilter").addEventListener("change", filterData);
document.getElementById("typeFilter").addEventListener("change", filterData);

function filterData() {
  const search = document.getElementById("search").value.toLowerCase();
  const course = document.getElementById("courseFilter").value;
  const type = document.getElementById("typeFilter").value;

  filtered = resources.filter(r => {

    const matchSearch =
      r.title.toLowerCase().includes(search) ||
      r.course.toLowerCase().includes(search) ||
      r.tags.join(" ").toLowerCase().includes(search);

    const matchCourse = course === "all" || r.course === course;
    const matchType = type === "all" || r.type === type;

    return matchSearch && matchCourse && matchType;
  });

  render(filtered);
}

// =========================
// 🪟 MODAL SYSTEM
// =========================

function openModal(id) {

  selectedResource =
    resources.find(r => r.id === id);

  // 📜 Add resource to history
  addToHistory(selectedResource);

  document.getElementById("modalTitle").innerText =
    selectedResource.title;

  document.getElementById("modalCourse").innerText =
    selectedResource.course;

  document.getElementById("modalDesc").innerText =
    selectedResource.desc;

  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// =========================
// ❤️ BOOKMARK SYSTEM (LOCAL STORAGE)
// =========================

function bookmark(id) {
  let saved = JSON.parse(localStorage.getItem("bookmarks")) || [];

  const exists = saved.find(r => r.id === id);

  if (!exists) {
    const item = resources.find(r => r.id === id);
    saved.push(item);
  } else {
    saved = saved.filter(r => r.id !== id);
  }

  localStorage.setItem("bookmarks", JSON.stringify(saved));

  alert("Bookmark updated!");
}

// =========================
// 📜 RECENTLY VIEWED SYSTEM
// =========================

function addToHistory(resource) {

  let history =
    JSON.parse(localStorage.getItem("recentlyViewed")) || [];

  // Remove if already exists
  history = history.filter(item => item.id !== resource.id);

  // Add to top
  history.unshift({
    ...resource,
    viewedAt: new Date().toISOString()
  });

  // Keep only latest 15 items
  history = history.slice(0, 15);

  localStorage.setItem(
    "recentlyViewed",
    JSON.stringify(history)
  );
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