
// Set the current year.
document.getElementById("year")?.append(new Date().getFullYear());

// Email copy functionality.
const email = "Quentingrant82@gmail.com";
const copyBtn = document.getElementById("copyEmail");

copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied!";

    setTimeout(() => {
      copyBtn.textContent = "Copy Email";
    }, 1200);
  } catch {
    copyBtn.textContent = "Copy failed";

    setTimeout(() => {
      copyBtn.textContent = "Copy Email";
    }, 1200);
  }
});

// Available visual themes.
const themes = ["aurora", "cobalt", "orchid", "ember"];

const themeNames = {
  aurora: "Aurora",
  cobalt: "Cobalt",
  orchid: "Orchid",
  ember: "Ember"
};

// Theme and mode controls.
const themeBtn = document.getElementById("themeBtn");
const modeBtn = document.getElementById("modeBtn");

// System color preference.
const prefersDark = window.matchMedia
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;

// Read and validate saved preferences.
const savedTheme = localStorage.getItem("theme");
const savedMode = localStorage.getItem("mode");

document.body.dataset.theme =
  themes.includes(savedTheme) ? savedTheme : "aurora";

document.body.dataset.mode =
  savedMode === "dark" || savedMode === "light"
    ? savedMode
    : prefersDark?.matches
      ? "dark"
      : "light";

// Update the button labels.
function refreshControls() {
  const theme = document.body.dataset.theme || "aurora";
  const mode = document.body.dataset.mode || "dark";

  if (themeBtn) {
    themeBtn.textContent = `Theme: ${themeNames[theme] || "Aurora"}`;
  }

  if (modeBtn) {
    modeBtn.textContent =
      `Mode: ${mode[0].toUpperCase()}${mode.slice(1)}`;
  }
}

// Cycle through available themes.
themeBtn?.addEventListener("click", () => {
  const current = document.body.dataset.theme || "aurora";
  const index = themes.indexOf(current);
  const next = themes[(index + 1) % themes.length];

  document.body.dataset.theme = next;
  localStorage.setItem("theme", next);

  refreshControls();
});

// Toggle light and dark modes.
modeBtn?.addEventListener("click", () => {
  const current = document.body.dataset.mode || "dark";
  const next = current === "dark" ? "light" : "dark";

  document.body.dataset.mode = next;
  localStorage.setItem("mode", next);

  refreshControls();
});

// Follow system preference until the user manually selects a mode.
prefersDark?.addEventListener("change", (event) => {
  const userSetMode = localStorage.getItem("mode");

  if (userSetMode === "dark" || userSetMode === "light") {
    return;
  }

  document.body.dataset.mode = event.matches ? "dark" : "light";

  refreshControls();
});

// Initialize controls.
refreshControls();

// Highlight the current navigation page.
const currentPage = document.body.dataset.page;

document.querySelectorAll("nav a").forEach((link) => {
  const href = link.getAttribute("href") || "";

  if (
    (currentPage === "home" && href === "index.html") ||
    href.includes(`${currentPage}.html`)
  ) {
    link.classList.add("active");
  }
});
