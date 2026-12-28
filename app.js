const THEME_KEY = "nova-theme";
const RELEASES_API = "https://api.github.com/repos/victoragudo/nova-terminal/releases?per_page=20";
const DMG_PATTERN = /\.dmg$/i;
const WINDOWS_ZIP_PATTERN = /-windows-x64\.zip$/i;
const WINDOWS_MSI_PATTERN = /-windows-x64\.msi$/i;
const MENU_QUERY = "(max-width: 900px)";
const LIGHT_THEMES = new Set([
  "nova-light", "solar", "aurora", "pulsar", "nova-one-light", "nova-flat-light", "nova-paper",
]);
const root = document.documentElement;
const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

function currentTheme() {
  return root.dataset.theme || (prefersLight.matches ? "nova-light" : "nova-dark");
}

/** Point every capture at the version taken in this theme, or in its light or dark family. */
function showCaptures(theme) {
  document.querySelectorAll("picture[data-shot]").forEach((picture) => {
    const image = picture.querySelector("img");
    const base = picture.dataset.shot;
    const name = base.endsWith("themes/") ? theme : LIGHT_THEMES.has(theme) ? "-light" : "";
    picture.querySelectorAll("source").forEach((source) => source.remove());
    image.srcset = `${base}${name}-960.webp 960w, ${base}${name}.webp ${image.getAttribute("width")}w`;
    image.src = `${base}${name}.webp`;
  });
}

function markTheme(theme) {
  document.querySelectorAll("input[name=theme]").forEach((input) => {
    input.checked = input.value === theme;
  });
  const select = document.querySelector("[data-theme-select]");
  if (select) select.value = theme;
  const background = getComputedStyle(root).getPropertyValue("--bg").trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = background;
  });
}

let wanted;

function wearTheme(theme) {
  wanted = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
  // A view transition runs this later, when a newer choice may already be in place.
  const change = () => {
    root.dataset.theme = wanted;
    showCaptures(wanted);
    markTheme(wanted);
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !still) document.startViewTransition(change).ready.catch(() => {});
  else change();
}

function setupThemes() {
  if (root.dataset.theme) showCaptures(root.dataset.theme);
  markTheme(currentTheme());
  document.addEventListener("change", (event) => {
    if (event.target.matches("input[name=theme], [data-theme-select]")) wearTheme(event.target.value);
  });
  prefersLight.addEventListener("change", () => markTheme(currentTheme()));
}

function setupPaneLayouts() {
  const layout = document.querySelector(".layout");
  if (!layout) return;
  const arrangements = {
    grid: [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]],
    columns: [[0, 0, 25, 100], [25, 0, 25, 100], [50, 0, 25, 100], [75, 0, 25, 100]],
    rows: [[0, 0, 100, 25], [0, 25, 100, 25], [0, 50, 100, 25], [0, 75, 100, 25]],
  };
  const buttons = document.querySelectorAll("[data-arrange]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      arrangements[button.dataset.arrange].forEach((box, index) => {
        ["--x", "--y", "--w", "--h"].forEach((side, i) => {
          layout.children[index].style.setProperty(side, `${box[i]}%`);
        });
      });
    });
  });
}

/** The Git captures are stacked without this script; with it, the buttons show one at a time. */
function setupViews() {
  const buttons = document.querySelectorAll("[data-view]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      document.querySelectorAll("[data-view-panel]").forEach((panel) => {
        panel.classList.toggle("on", panel.dataset.viewPanel === button.dataset.view);
      });
    });
  });
}

function pointLinks(selector, asset) {
  if (!asset) return;
  document.querySelectorAll(selector).forEach((link) => {
    link.href = asset.browser_download_url;
  });
}

async function showLatestRelease() {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) return;
    const releases = (await response.json()).filter((release) => !release.draft && !release.prerelease);
    const newest = (pattern) => {
      for (const release of releases) {
        const asset = (release.assets || []).find((candidate) => pattern.test(candidate.name));
        if (asset) return { ...asset, version: release.tag_name };
      }
    };
    const mac = newest(DMG_PATTERN);
    const zip = newest(WINDOWS_ZIP_PATTERN);
    const windows = newest(WINDOWS_MSI_PATTERN) || zip;
    pointLinks("[data-download]", mac);
    pointLinks("[data-download-windows]", windows);
    pointLinks("[data-download-windows-zip]", zip);
    [["[data-version]", mac], ["[data-version-windows]", windows]].forEach(([selector, asset]) => {
      const label = document.querySelector(selector);
      if (label && asset) label.textContent = `Version ${asset.version.replace(/^v/, "")}. `;
    });
  } catch {}
}

function setupMenu() {
  const bar = document.querySelector(".top");
  const toggle = document.querySelector("[data-menu-toggle]");
  if (!bar || !toggle) return;

  const setOpen = (open) => {
    bar.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setOpen(!bar.hasAttribute("data-open")));
  bar.querySelectorAll(".links a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bar.hasAttribute("data-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (bar.hasAttribute("data-open") && !bar.contains(event.target)) setOpen(false);
  });
  window.matchMedia(MENU_QUERY).addEventListener("change", () => setOpen(false));
}

setupThemes();
setupPaneLayouts();
setupViews();
setupMenu();
showLatestRelease();
