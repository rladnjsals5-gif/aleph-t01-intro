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

const guide = document.querySelector(".exhibit-guide");
if (guide && typeof guide.showModal === "function") {
  const cards = [
    { title: "작가 노트", summary: "유도부 시절부터 인프라를 배우기까지.", section: "profile", image: "art/becoming.svg" },
    { title: "세 가지 강점", summary: "프로젝트에서 겪은 상황과 제가 취한 행동.", section: "strengths", image: "art/trace.svg" },
    { title: "전시실", summary: "웹 서버까지 요청이 닿는 길을 만든 경험.", section: "experience", image: "art/routes.svg" }
  ];
  const opener = document.querySelector(".guide-open");
  const card = guide.querySelector(".guide-card");
  const destination = guide.querySelector(".guide-go");
  const previous = guide.querySelector('[data-guide-step="-1"]');
  const next = guide.querySelector('[data-guide-step="1"]');
  let current = 0;

  function showCard(index) {
    current = index;
    const item = cards[index];
    card.querySelector("img").src = item.image;
    card.querySelector("h3").textContent = item.title;
    card.querySelector("p").textContent = item.summary;
    destination.href = "#" + item.section;
    guide.querySelector(".guide-position").textContent = (index + 1) + " / " + cards.length;
    previous.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  }

  opener.hidden = false;
  opener.addEventListener("click", () => {
    showCard(0);
    guide.showModal();
  });
  previous.addEventListener("click", () => {
    showCard(current - 1);
    if (previous.disabled) next.focus();
  });
  next.addEventListener("click", () => {
    showCard(current + 1);
    if (next.disabled) previous.focus();
  });
  destination.addEventListener("click", () => guide.close());
}
