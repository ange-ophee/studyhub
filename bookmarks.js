// =========================
// ⭐ LOAD BOOKMARKS
// =========================

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

const list = document.getElementById("bookmarkList");

function render(data) {
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<p>No bookmarks yet.</p>";
    return;
  }

  data.forEach(item => {
    list.innerHTML += `
      <div class="bookmark-card">
        <h3>${item.title}</h3>
        <p>${item.course}</p>
        <small>${item.type}</small>

        <div class="bookmark-actions">
          <button class="open-btn" onclick="openItem(${item.id})">Open</button>
          <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `;
  });
}

render(bookmarks);

// =========================
// ❌ REMOVE BOOKMARK
// =========================

function removeItem(id) {

  const confirmDelete = confirm("Remove this bookmark?");

  if (!confirmDelete) return;

  bookmarks = bookmarks.filter(b => b.id !== id);

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  render(bookmarks);
}

// =========================
// 🔍 SEARCH INSIDE BOOKMARKS
// =========================

document.getElementById("bookmarkSearch").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = bookmarks.filter(b =>
    b.title.toLowerCase().includes(value) ||
    b.course.toLowerCase().includes(value)
  );

  render(filtered);
});

// =========================
// 🎛️ FILTER BY COURSE
// =========================

document.getElementById("courseFilter").addEventListener("change", (e) => {
  const value = e.target.value;

  if (value === "all") {
    render(bookmarks);
    return;
  }

  const filtered = bookmarks.filter(b => b.course === value);
  render(filtered);
});

// =========================
// 📄 OPEN ITEM (placeholder behavior)
// =========================

function openItem(id) {
  const item = bookmarks.find(b => b.id === id);

  alert("Opening: " + item.title);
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