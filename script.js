const memoryGrid = document.querySelector("#memory-grid");
const memoryCount = document.querySelector("#memory-count");
const lightbox = document.querySelector("#lightbox");
const lightboxContent = document.querySelector("#lightbox-content");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
const artifactImages = window.artifactImages || [];

function renderPhotos() {
  memoryGrid.replaceChildren();

  artifactImages.forEach((src, index) => {
    const card = document.createElement("article");
    card.className = "memory-card";

    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "memory-preview";
    preview.setAttribute("aria-label", `Open photograph ${index + 1}`);
    preview.addEventListener("click", () => openPreview(src, index));

    const image = document.createElement("img");
    image.src = src;
    image.alt = `Gemma memory photograph ${index + 1}`;
    image.loading = "lazy";
    preview.append(image);
    card.append(preview);
    memoryGrid.append(card);
  });

  memoryCount.textContent = `${artifactImages.length} photos`;
}

function openPreview(src, index) {
  lightboxContent.replaceChildren();
  const image = document.createElement("img");
  image.src = src;
  image.alt = `Gemma memory photograph ${index + 1}`;
  lightboxContent.append(image);
  lightboxCaption.textContent = `Photograph ${index + 1} of ${artifactImages.length}`;
  lightbox.showModal();
  lightboxClose.focus();
}

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  lightboxContent.replaceChildren();
});

renderPhotos();
