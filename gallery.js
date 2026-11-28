const lightbox = document.querySelector(".lightbox");

if (lightbox && typeof lightbox.showModal === "function") {
  const image = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector("#lightbox-caption");
  let opener;

  for (const link of document.querySelectorAll(".gallery-link")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const thumbnail = link.querySelector("img");
      event.preventDefault();
      opener = link;
      image.alt = thumbnail.alt;
      image.src = link.href;
      caption.textContent = link.closest("figure").querySelector("figcaption").textContent;
      lightbox.showModal();
    });
  }

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    image.removeAttribute("src");
    opener?.focus();
  });
}
