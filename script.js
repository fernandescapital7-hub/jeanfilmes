document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector(".hero-video");
  if (video) {
    video.play().catch(() => {});
  }
});
