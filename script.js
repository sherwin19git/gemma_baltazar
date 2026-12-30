const memoryGrid = document.querySelector("#memory-grid");
const memoryCount = document.querySelector("#memory-count");
const lightbox = document.querySelector("#lightbox");
const lightboxContent = document.querySelector("#lightbox-content");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
const driveFrame = document.querySelector(".video-frame");
const driveIframe = driveFrame?.querySelector("iframe");
const artifactImages = window.artifactImages || [];
const artifactNewImages = window.artifactNewImages || [];
const artifactVideos = window.artifactVideos || [];
const artifactMedia = [
  ...artifactImages.map((src) => ({ src, type: "image" })),
  ...artifactNewImages.map((src) => ({ src, type: "image" })),
  ...artifactVideos.map((src) => ({ src, type: "video" }))
];

function renderPhotos() {
  memoryGrid.replaceChildren();

  artifactMedia.forEach((media, index) => {
    const card = document.createElement("article");
    card.className = "memory-card";

    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "memory-preview";
    const label = media.type === "video" ? "video" : "photograph";
    preview.setAttribute("aria-label", `Open ${label} ${index + 1}`);
    preview.addEventListener("click", () => openPreview(media, index));

    if (media.type === "video") {
      const video = document.createElement("video");
      video.src = media.src;
      video.muted = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.setAttribute("aria-hidden", "true");
      preview.append(video);

      const badge = document.createElement("span");
      badge.className = "video-badge";
      badge.textContent = "▶";
      badge.setAttribute("aria-hidden", "true");
      preview.append(badge);
    } else {
      const image = document.createElement("img");
      image.src = media.src;
      image.alt = `Gemma memory photograph ${index + 1}`;
      image.loading = "lazy";
      preview.append(image);
    }
    card.append(preview);
    memoryGrid.append(card);
  });

  memoryCount.textContent = `${artifactImages.length + artifactNewImages.length} photos · ${artifactVideos.length} videos`;
}

function resizeDrivePlayer() {
  if (!driveFrame || !driveIframe) return;

  if (window.innerWidth <= 768) {
    const scale = Math.min(
      driveFrame.clientWidth / 640,
      driveFrame.clientHeight / 360
    );
    driveIframe.style.transform = `scale(${scale})`;
  } else {
    driveIframe.style.removeProperty("transform");
  }
}

function openPreview(media, index) {
  lightboxContent.replaceChildren();
  if (media.type === "video") {
    const video = document.createElement("video");
    video.src = media.src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", `Gemma memory video ${index + 1}`);
    video.addEventListener("error", () => {
      lightboxCaption.textContent = "This video could not be played.";
    });
    lightboxContent.append(video);
    lightboxCaption.textContent = `Video ${index + 1} of ${artifactVideos.length}`;
  } else {
    const image = document.createElement("img");
    image.src = media.src;
    image.alt = `Gemma memory photograph ${index + 1}`;
    lightboxContent.append(image);
    lightboxCaption.textContent = `Photograph ${index + 1} of ${artifactImages.length + artifactNewImages.length}`;
  }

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

window.addEventListener("resize", resizeDrivePlayer);
window.addEventListener("orientationchange", resizeDrivePlayer);
window.visualViewport?.addEventListener("resize", resizeDrivePlayer);
driveIframe?.addEventListener("load", resizeDrivePlayer);
requestAnimationFrame(resizeDrivePlayer);
renderPhotos();
