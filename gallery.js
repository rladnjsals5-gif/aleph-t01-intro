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
