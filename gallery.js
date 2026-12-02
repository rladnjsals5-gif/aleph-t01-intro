document.querySelectorAll(".toggle").forEach(function(button) {
  button.addEventListener("click", function() {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
    button.textContent = isOpen ? "상황·행동·결과 보기" : "근거 접기";
  });
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const artworkObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        artworkObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".hero-piece img, .study img, .exhibit img").forEach(function(artwork) {
    artworkObserver.observe(artwork);
  });
}

const photoViewer = document.querySelector(".photo-viewer");
if (photoViewer && typeof photoViewer.showModal === "function") {
  const enlargedPhoto = photoViewer.querySelector("img");
  for (const link of document.querySelectorAll(".photo-zoom")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlargedPhoto.alt = link.querySelector("img").alt;
      enlargedPhoto.src = link.href;
      photoViewer.showModal();
    });
  }
  photoViewer.addEventListener("click", event => {
    if (event.target === photoViewer) {
      const bounds = photoViewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) photoViewer.close();
    }
  });
}
