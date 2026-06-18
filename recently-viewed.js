const STORAGE_KEY = "recentlyViewed";

let history =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const historyContainer =
    document.getElementById("historyContainer");

const searchInput =
    document.getElementById("searchInput");

const courseFilter =
    document.getElementById("courseFilter");

const typeFilter =
    document.getElementById("typeFilter");

const historyCount =
    document.getElementById("historyCount");

renderHistory(history);
populateFilters();

/* ==========================
   RENDER
========================== */

function renderHistory(data)
{
    historyCount.textContent =
        `${data.length} Resources Viewed`;

    if(data.length === 0)
    {
        historyContainer.innerHTML = `
            <div class="empty-state">
                <h2>No Recently Viewed Resources</h2>

                <p>
                    Start exploring StudyHub resources.
                    Your activity history will appear here.
                </p>
            </div>
        `;

        return;
    }

    historyContainer.innerHTML = "";

    data.forEach(resource =>
    {
        historyContainer.innerHTML += `
            <div class="history-card">

                <h3>${resource.title}</h3>

                <span class="course-tag">
                    ${resource.course}
                </span>

                <p>${resource.type}</p>

                <small>
                    Viewed:
                    ${formatDate(resource.viewedAt)}
                </small>

                <div class="history-actions">

                    <button
                        onclick="reopenResource(${resource.id})"
                    >
                        Open Again
                    </button>

                    <button
                        onclick="removeHistoryItem(${resource.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;
    });
}

/* ==========================
   DATE FORMATTER
========================== */

function formatDate(dateString)
{
    const date = new Date(dateString);

    return date.toLocaleString();
}

/* ==========================
   REMOVE ITEM
========================== */

function removeHistoryItem(id)
{
    history =
        history.filter(item => item.id !== id);

    saveHistory();

    applyFilters();
}

/* ==========================
   CLEAR HISTORY
========================== */

document
.getElementById("clearHistoryBtn")
.addEventListener("click", () =>
{
    const confirmed =
        confirm(
            "Are you sure you want to clear your history?"
        );

    if(!confirmed) return;

    history = [];

    saveHistory();

    renderHistory(history);
});

/* ==========================
   REOPEN
========================== */

function reopenResource(id)
{
    const resource =
        history.find(item => item.id === id);

    if(resource)
    {
        alert(
            `Opening ${resource.title}`
        );
    }
}

/* ==========================
   FILTERS
========================== */

searchInput.addEventListener(
    "input",
    applyFilters
);

courseFilter.addEventListener(
    "change",
    applyFilters
);

typeFilter.addEventListener(
    "change",
    applyFilters
);

function applyFilters()
{
    const search =
        searchInput.value.toLowerCase();

    const course =
        courseFilter.value;

    const type =
        typeFilter.value;

    let filtered =
        history.filter(item =>
        {
            const matchesSearch =
                item.title.toLowerCase().includes(search)
                ||
                item.course.toLowerCase().includes(search)
                ||
                item.type.toLowerCase().includes(search);

            const matchesCourse =
                course === "all"
                ||
                item.course === course;

            const matchesType =
                type === "all"
                ||
                item.type === type;

            return (
                matchesSearch
                &&
                matchesCourse
                &&
                matchesType
            );
        });

    renderHistory(filtered);
}

/* ==========================
   FILTER DROPDOWNS
========================== */

function populateFilters()
{
    const courses =
        [...new Set(
            history.map(item => item.course)
        )];

    const types =
        [...new Set(
            history.map(item => item.type)
        )];

    courses.forEach(course =>
    {
        courseFilter.innerHTML += `
            <option value="${course}">
                ${course}
            </option>
        `;
    });

    types.forEach(type =>
    {
        typeFilter.innerHTML += `
            <option value="${type}">
                ${type}
            </option>
        `;
    });
}

/* ==========================
   STORAGE
========================== */

function saveHistory()
{
    localStorage.setItem(
        STORAGE_KEY,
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