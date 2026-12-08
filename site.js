
const dialog = document.querySelector("dialog");
const content = dialog.querySelector(".detail-content");

function fitArtboards() {
  for (const artboard of document.querySelectorAll(".artboard-window")) {
    const width = Number(artboard.dataset.width);
    const height = Number(artboard.dataset.height);
    const availableWidth = document.documentElement.clientWidth - (dialog.contains(artboard) ? 48 : 0);
    const scale = Math.min(availableWidth / width, 1);
    artboard.style.setProperty("--scale", scale);
    artboard.style.width = width * scale + "px";
    artboard.style.height = height * scale + "px";
  }
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-detail]");
  if (trigger) {
    const template = document.getElementById(trigger.dataset.detail);
    if (!template) return;
    content.replaceChildren(template.content.cloneNode(true));
    dialog.setAttribute("aria-label", trigger.getAttribute("aria-label"));
    fitArtboards();
    dialog.showModal();
    return;
  }
  if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
});
dialog.addEventListener("close", () => content.replaceChildren());
window.addEventListener("resize", fitArtboards);
fitArtboards();

