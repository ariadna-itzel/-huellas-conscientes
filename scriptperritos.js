// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Filtro de Mitos y Realidades
const filterButtons = document.querySelectorAll(".filter-btn");
const infoBoxes = document.querySelectorAll("#mythsGrid .stamp-box");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filterValue = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    infoBoxes.forEach((box) => {
      const boxType = box.dataset.type;
      const shouldShow = filterValue === "all" || filterValue === boxType;
      box.classList.toggle("hidden-card", !shouldShow);
    });
  });
});

// Barra de progreso del checklist de tenencia responsable
const careItems = document.querySelectorAll(".care-item");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");

function updateChecklistProgress() {
  const total = careItems.length;
  const checked = Array.from(careItems).filter((item) => item.checked).length;
  const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;

  if (progressLabel) {
    progressLabel.textContent = `${checked} de ${total} completados (${percentage}%)`;
  }
  if (progressFill) {
    progressFill.style.width = `${percentage}%`;
  }
}

careItems.forEach((item) => {
  item.addEventListener("change", updateChecklistProgress);
});

updateChecklistProgress();