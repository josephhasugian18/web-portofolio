document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const content = document.getElementById(targetId);
      const overlay = content.querySelector("div.absolute");

      const imgId = btn.getAttribute("data-img");
      const imgContainer = imgId ? document.getElementById(imgId) : null;

      if (content.classList.contains("max-h-56")) {
        // Expand
        content.classList.remove("max-h-56", "overflow-hidden");
        if (overlay) overlay.style.display = "none";
        if (imgContainer) {
          imgContainer.classList.remove("h-32");
          imgContainer.classList.add("h-auto");
        }
        btn.textContent = "Show Less";
      } else {
        // Collapse
        content.classList.add("max-h-56", "overflow-hidden");
        if (overlay) overlay.style.display = "block";
        if (imgContainer) {
          imgContainer.classList.add("h-32");
          imgContainer.classList.remove("h-auto");
        }
        btn.textContent = "Show More";
      }
    });
  });
});
