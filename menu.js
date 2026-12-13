const menuKnop = document.getElementById("menu-knop");
const menuSluit = document.getElementById("menu-sluit");
const menu = document.getElementById("navmenu");
const overlay = document.getElementById("menu-overlay");

function openMenu() {
  menu.classList.add("open");
  overlay.classList.add("open");
  document.body.classList.add("menu-open");
  menuKnop.setAttribute("aria-expanded", "true");
}

function sluitMenu() {
  menu.classList.remove("open");
  overlay.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuKnop.setAttribute("aria-expanded", "false");
}

menuKnop.addEventListener("click", openMenu);
menuSluit.addEventListener("click", sluitMenu);
overlay.addEventListener("click", sluitMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") sluitMenu();
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", sluitMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 600) sluitMenu();
});