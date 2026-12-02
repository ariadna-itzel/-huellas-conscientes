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

// =========================================================
// MINIJUEGO INTERACTIVO DE CUIDADO CANINO
// =========================================================
const petHappinessEl = document.getElementById("petHappiness");
const petFullnessEl = document.getElementById("petFullness");
const petBubbleEl = document.getElementById("petBubble");
const resetPetBtn = document.getElementById("resetPetBtn");

const petMainPhoto = document.getElementById("petMainPhoto");
const petCollarCard = document.getElementById("petCollarCard");
const petCollarImg = document.getElementById("petCollarImg");
const petCollarText = document.getElementById("petCollarText");

const petFoodCard = document.getElementById("petFoodCard");
const petFoodImg = document.getElementById("petFoodImg");
const petFoodText = document.getElementById("petFoodText");

const petOptionButtons = document.querySelectorAll(".pet-option-btn");

const BASE_PET_PHOTO =
  "https://i.pinimg.com/1200x/f9/4d/45/f94d45b12475a903bfa3b95ca66c53a2.jpg";

const petState = {
  happiness: 60,
  fullness: 50,
  collar: "none",
  outfit: "none"
};

const collarOptions = {
  olive: {
    img: "https://i.pinimg.com/1200x/46/e0/e2/46e0e2b4abbb2c53aa3f750da730e950.jpg",
    label: "Collar verde oliva",
    msg: "¡Qué bonito collar verde oliva! Me queda súper cómodo."
  },
  pink: {
    img: "https://i.pinimg.com/736x/12/96/79/129679f79589047d530526bc9f63d297.jpg",
    label: "Collar rosita",
    msg: "¡Un collar rosita! Me encanta cómo combina."
  },
  gold: {
    img: "https://i.pinimg.com/736x/10/4f/fc/104ffc1e8ade08a4ac697555529185b1.jpg",
    label: "Collar dorado",
    msg: "¡Brilla un montón este collar dorado!"
  }
};

const foodOptions = {
  croquetas: {
    img: "https://i.pinimg.com/736x/ab/86/bf/ab86bf5b502ae67e2d4e835fac762d15.jpg",
    label: "Croquetas",
    fullnessGain: 20,
    happinessGain: 10,
    msg: "¡Ñam! Croquetas ricas y nutritivas."
  },
  agua: {
    img: "https://i.pinimg.com/1200x/45/ef/35/45ef35f8c6762023a0bf0c7c03a94f8f.jpg",
    label: "Agua fresca",
    fullnessGain: 10,
    happinessGain: 12,
    msg: "¡Qué refrescante! Siempre hace falta agua limpia."
  },
  premio: {
    img: "https://i.pinimg.com/736x/ab/86/bf/ab86bf5b502ae67e2d4e835fac762d15.jpg",
    label: "Premio sano",
    fullnessGain: 12,
    happinessGain: 15,
    msg: "¡Un premio! Muevo la colita de alegría."
  }
};

const outfitOptions = {
  blush: {
    img: "https://i.pinimg.com/736x/6b/e3/5b/6be35b3f4f57ec96f7351f53fd8e62ac.jpg",
    msg: "Este suéter rosita está suavecito y calientito."
  },
  sage: {
    img: "https://i.pinimg.com/736x/e5/21/19/e521190f8c58cfc16a8a49241b9818c4.jpg",
    msg: "¡Listo para pasear con mi suéter verde!"
  },
  cream: {
    img: "https://i.pinimg.com/736x/07/59/88/07598878fd1244250c80a987c185c20e.jpg",
    msg: "Qué cómodo es este suéter beige para los días frescos."
  }
};

function clampStat(val) {
  return Math.max(0, Math.min(100, val));
}

function renderPetState() {
  if (petHappinessEl) petHappinessEl.textContent = `${petState.happiness}%`;
  if (petFullnessEl) petFullnessEl.textContent = `${petState.fullness}%`;

  if (petMainPhoto) {
    petMainPhoto.src =
      petState.outfit === "none" ? BASE_PET_PHOTO : outfitOptions[petState.outfit].img;
  }

  if (petCollarCard && petCollarImg && petCollarText) {
    if (petState.collar === "none") {
      petCollarCard.style.display = "none";
      petCollarImg.src = "";
    } else {
      const collar = collarOptions[petState.collar];
      petCollarCard.style.display = "flex";
      petCollarImg.style.display = "block";
      petCollarImg.src = collar.img;
      petCollarText.textContent = collar.label;
    }
  }
}

function setActiveButton(category, value) {
  document
    .querySelectorAll(`.pet-option-btn[data-category="${category}"]`)
    .forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.value === value);
    });
}

petOptionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const { category, value } = btn.dataset;

    if (category === "collar") {
      petState.collar = value;
      setActiveButton("collar", value);
      if (value === "none") {
        if (petBubbleEl) petBubbleEl.textContent = "Me quité el collar por un momento.";
      } else {
        petState.happiness = clampStat(petState.happiness + 8);
        if (petBubbleEl) petBubbleEl.textContent = collarOptions[value].msg;
      }
    }

    if (category === "food") {
      const food = foodOptions[value];
      setActiveButton("food", value);

      if (food && petFoodCard && petFoodImg && petFoodText) {
        petFoodImg.style.display = "block";
        petFoodImg.src = food.img;
        petFoodText.textContent = food.label;
        petFoodCard.style.display = "flex";

        clearTimeout(window.__petFoodTimer);
        window.__petFoodTimer = setTimeout(() => {
          petFoodCard.style.display = "none";
        }, 2400);

        petState.fullness = clampStat(petState.fullness + food.fullnessGain);
        petState.happiness = clampStat(petState.happiness + food.happinessGain);
        if (petBubbleEl) petBubbleEl.textContent = food.msg;
      }
    }

    if (category === "outfit") {
      petState.outfit = value;
      setActiveButton("outfit", value);
      if (value === "none") {
        if (petBubbleEl) petBubbleEl.textContent = "Sin suéter puesto ahora.";
      } else {
        petState.happiness = clampStat(petState.happiness + 8);
        if (petBubbleEl) petBubbleEl.textContent = outfitOptions[value].msg;
      }
    }

    renderPetState();
  });
});

if (resetPetBtn) {
  resetPetBtn.addEventListener("click", () => {
    petState.happiness = 60;
    petState.fullness = 50;
    petState.collar = "none";
    petState.outfit = "none";
    petOptionButtons.forEach((btn) => btn.classList.remove("active"));
    if (petFoodCard) petFoodCard.style.display = "none";
    if (petBubbleEl) {
      petBubbleEl.textContent = "¡Hola! Pruébame un collar, dame comida o agua fresca, o ponme un suéter.";
    }
    renderPetState();
  });
}

renderPetState();