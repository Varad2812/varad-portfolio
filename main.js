const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  document.documentElement.classList.add("js");
  const reveals = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          reveals.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.07 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((section) => reveals.observe(section));
}

const dockLinks = [...document.querySelectorAll(".floating-nav a")];
const pageSections = ["home", "work", "about", "contact"].map((id) =>
  document.getElementById(id),
);
let scrollQueued = false;
function updateDock() {
  const line = window.innerHeight * 0.42;
  let active = pageSections[0];
  for (const section of pageSections) {
    if (section.getBoundingClientRect().top <= line) active = section;
  }
  dockLinks.forEach((link) => {
    const current = link.hash === `#${active.id}`;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollQueued = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateDock);
    }
  },
  { passive: true },
);
updateDock();

const filters = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll("[data-category]")];
filters.forEach((button) =>
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    projects.forEach((project) => {
      project.hidden =
        selected !== "all" && project.dataset.category !== selected;
    });
    document
      .querySelectorAll(".reveal:not([hidden])")
      .forEach((element) => element.classList.add("visible"));
    document.getElementById("filter-result").textContent =
      selected === "research"
        ? "Showing CodeRL, a work-in-progress research project."
        : selected === "live"
          ? "Showing seven live projects."
          : "Showing all eight projects.";
  }),
);

// A schematic of the bundled sample, not a screenshot or an additional allocator.
const signalCounts = [76, 67, 46];
document.querySelectorAll("[data-rack]").forEach((grid) => {
  const rack = Number(grid.dataset.rack);
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 96; index++) {
    const slot = document.createElement("i");
    const filled = index < Math.round((signalCounts[rack] / 384) * 96);
    if (filled)
      slot.classList.add(
        "filled",
        ["", "io-b", "io-c", "io-d"][(index + rack) % 4] || "io-a",
      );
    fragment.appendChild(slot);
  }
  grid.appendChild(fragment);
});

const dialog = document.getElementById("project-dialog");
const content = document.getElementById("dialog-content");
let dialogTrigger;
document.querySelectorAll("[data-project]").forEach((button) =>
  button.addEventListener("click", () => {
    const template = document.getElementById(`notes-${button.dataset.project}`);
    if (!template) return;
    dialogTrigger = button;
    content.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
    document.body.classList.add("dialog-open");
    content.querySelector("h2")?.focus();
  }),
);
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  dialogTrigger?.focus({ preventScroll: true });
});

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");
let resetCopy;
copyButton.addEventListener("click", async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText("rathorvarad18@gmail.com");
    copyButton.firstChild.textContent = "Copied ";
    copyStatus.textContent =
      "Email address copied. Say hello whenever you’re ready.";
  } catch {
    copyStatus.textContent =
      "You can copy the email address above, or select it to open your email app.";
  }
  resetCopy = setTimeout(() => {
    copyButton.firstChild.textContent = "Copy email ";
    copyStatus.textContent = "";
  }, 4500);
});
document.getElementById("year").textContent = new Date().getFullYear();
