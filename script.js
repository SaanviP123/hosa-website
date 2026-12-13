
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll(".page").forEach(function(page) {
    page.classList.remove("active-page");
  });

  // Show the selected page
  const selectedPage = document.getElementById(pageId);
  if (selectedPage) {
    selectedPage.classList.add("active-page");
  }

  // Update the active navigation button
  document.querySelectorAll(".nav-link").forEach(function(button) {
    button.classList.remove("active");
    if (button.dataset.page === pageId) {
      button.classList.add("active");
    }
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Make flip cards work when tapped or clicked, including on touchscreens
document.querySelectorAll(".flip-card").forEach(function(card) {
  card.addEventListener("click", function() {
    const isFlipped = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", String(isFlipped));
  });
});

