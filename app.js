// =========================
// 📦 DATA
// =========================

const resources = [
  { id: 1, title: "HCI Notes", course: "HCI", type: "Notes" },
  { id: 2, title: "DBMS Past Paper", course: "DBMS", type: "Exam" },
  { id: 3, title: "Networking Tutorial", course: "Network", type: "Tutorial" }
];

// =========================
// 📌 RENDER RESOURCES
// =========================

const container = document.getElementById("resourcesContainer");

function display(data) {
  container.innerHTML = "";

  data.forEach(r => {
    container.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p>${r.course} - ${r.type}</p>
        <button onclick="viewResource(${r.id})">View</button>
      </div>
    `;
  });
}

display(resources);

// =========================
// 🔍 SEARCH (HCI: efficiency)
// =========================

document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  display(resources.filter(r =>
    r.title.toLowerCase().includes(value) ||
    r.course.toLowerCase().includes(value)
  ));
});

// =========================
// ⭐ RECENT (HCI: memory support)
// =========================

function viewResource(id) {
  const res = resources.find(r => r.id === id);

  let recent = JSON.parse(localStorage.getItem("recent")) || [];

  recent.unshift(res);
  recent = recent.slice(0, 5);

  localStorage.setItem("recent", JSON.stringify(recent));
  loadRecent();
}

function loadRecent() {
  const recent = JSON.parse(localStorage.getItem("recent")) || [];
  const box = document.getElementById("recentContainer");

  box.innerHTML = recent.map(r => `
    <div class="cat">${r.title}</div>
  `).join("");
}

loadRecent();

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

// =========================
// 🔠 ACCESSIBILITY (HCI: inclusivity)
// =========================

let fontSize = 16;

function increaseFont() {
  fontSize += 1;
  document.body.style.fontSize = fontSize + "px";
}

function decreaseFont() {
  fontSize -= 1;
  document.body.style.fontSize = fontSize + "px";
}

// =========================
// 👀 SCROLL REVEAL SYSTEM
// (HCI: progressive disclosure)
// =========================

const elements = document.querySelectorAll(".card, .section, .stat-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(10px)";
  observer.observe(el);
});