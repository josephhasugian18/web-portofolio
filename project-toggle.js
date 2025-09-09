document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const content = document.getElementById(targetId);
      const overlay = content.querySelector("div.absolute");

      if (content.classList.contains("max-h-56")) {
 
        content.classList.remove("max-h-56", "overflow-hidden");
        if (overlay) overlay.style.display = "none";
        btn.textContent = "Show Less";
        } 
      else {
        content.classList.add("max-h-56", "overflow-hidden");
        if (overlay) overlay.style.display = "block";
        btn.textContent = "Show More";
      }
    });
  });
});