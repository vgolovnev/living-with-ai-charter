const menu = document.querySelector("#menu");
const nav = document.querySelector("#navigation");
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("visible", open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains("visible"));
nav.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("visible")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.documentElement.classList.add("js");

const toc = document.querySelector(".contents");
if (toc && matchMedia("(max-width: 800px)").matches) {
  toc.open = false;
  toc.addEventListener("click", event => {
    if (event.target.closest("a")) toc.open = false;
  });
}

const expand = document.querySelector("#expand");
if (expand) {
  const principles = [...document.querySelectorAll("#principle-list details")];
  const allOpen = () => principles.every(node => node.open);
  expand.hidden = false;
  expand.onclick = () => {
    const open = !allOpen();
    for (const node of principles) node.open = open;
  };
  for (const node of principles) node.ontoggle = () => {
    expand.textContent = allOpen() ? "Collapse all" : "Expand all";
  };

  const pick = document.querySelector("#pick");
  const cases = document.querySelectorAll(".case article");
  pick.closest("label").hidden = false;
  const show = () => {
    for (const node of cases) node.hidden = node.id !== pick.value;
  };
  pick.onchange = show;
  show();
  function openAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    if (principles.includes(target)) target.open = true;
    if (target?.matches(".case article")) {
      pick.value = target.id;
      show();
      target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", openAnchor);
  openAnchor();
}
