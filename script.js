// ===================================
// 1. ОТКРЫТИЕ И ЗАКРЫТИЕ МЕНЮ
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );
});

// Закрываем меню после выбора раздела

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
    });
});


// ===================================
// 2. ПОЯВЛЕНИЕ ХЛЕБА
// ===================================

const revealButton = document.getElementById("revealMenu");
const breadGrid = document.getElementById("breadGrid");

const breads = [
    {
        name: "Sourdough",
        description: "Хлеб на натуральной закваске",
        image: "images/sourdough.jpg",
    },
    {
        name: "Baguette",
        description: "Французский хрустящий багет",
        image: "images/baguette.jpg",
    },
    {
        name: "Croissant",
        description: "Нежный сливочный круассан",
        image: "images/bread1.avif"
    },
    {
        name: "Whole Wheat",
        description: "Хлеб из цельнозерновой муки",
        image: "images/bread2.avif"
    },
    {
        name: "Rye Bread",
        description: "Традиционный ржаной хлеб",
        image: "images/bread3.avif"
    },
    {
        name: "Focaccia",
        description: "Итальянская ароматная фокачча",
        image: "images/focaccia.jpg",
    },
    {
        name: "Brioche",
        description: "Мягкая французская сдоба",
        image: "images/bread4.avif"
    },
    {
        name: "Country Bread",
        description: "Домашний деревенский хлеб",
        image: "images/bread5.avif"
    },
    {
        name: "Cinnamon Roll",
        description: "Булочка с корицей",
        image: "images/bread6.avif"
    }
];

let menuIsOpen = false;

revealButton.addEventListener("click", () => {

    if (menuIsOpen) {
        breadGrid.classList.remove("visible");
        revealButton.querySelector("span:first-child").textContent =
            "Открыть коллекцию";
        revealButton.querySelector(".reveal-arrow").textContent = "↓";
        menuIsOpen = false;
        return;
    }

    breadGrid.innerHTML = breads.map((bread, index) => `
        <article class="bread-card" style="--delay: ${index * 0.1}s">
            <img src="${bread.image}" alt="${bread.name}" loading="lazy">
            <h3>${bread.name}</h3>
            <p>${bread.description}</p>
        </article>
    `).join("");

    breadGrid.classList.add("visible");

    revealButton.querySelector("span:first-child").textContent =
        "Закрыть коллекцию";
    revealButton.querySelector(".reveal-arrow").textContent = "↑";

    menuIsOpen = true;
});
// ===================================
// 3. АНИМАЦИЯ ИСТОРИИ WHEAT
// ===================================

const aboutContent = document.querySelector(".about-content");

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutContent.classList.add("visible");
            aboutObserver.unobserve(aboutContent);
        }
    });
}, {
    threshold: 0.2
});

aboutObserver.observe(aboutContent);
// ===================================
// 1. ОТКРЫТИЕ И ЗАКРЫТИЕ МЕНЮ
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );
});

// Закрываем меню после выбора раздела

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
    });
});


// ===================================
// 2. ПОЯВЛЕНИЕ ХЛЕБА
// ===================================

const revealButton = document.getElementById("revealMenu");
const breadGrid = document.getElementById("breadGrid");

const breads = [
    {
        name: "Sourdough",
        description: "Хлеб на натуральной закваске",
        image: "images/sourdough.jpg",
    },
    {
        name: "Baguette",
        description: "Французский хрустящий багет",
        image: "images/baguette.jpg",
    },
    {
        name: "Croissant",
        description: "Нежный сливочный круассан",
        image: "images/bread1.avif"
    },
    {
        name: "Whole Wheat",
        description: "Хлеб из цельнозерновой муки",
        image: "images/bread2.avif"
    },
    {
        name: "Rye Bread",
        description: "Традиционный ржаной хлеб",
        image: "images/bread3.avif"
    },
    {
        name: "Focaccia",
        description: "Итальянская ароматная фокачча",
        image: "images/focaccia.jpg",
    },
    {
        name: "Brioche",
        description: "Мягкая французская сдоба",
        image: "images/bread4.avif"
    },
    {
        name: "Country Bread",
        description: "Домашний деревенский хлеб",
        image: "images/bread5.avif"
    },
    {
        name: "Cinnamon Roll",
        description: "Булочка с корицей",
        image: "images/bread6.avif"
    }
];

let menuIsOpen = false;

revealButton.addEventListener("click", () => {

    if (menuIsOpen) {
        breadGrid.classList.remove("visible");
        revealButton.querySelector("span:first-child").textContent =
            "Открыть коллекцию";
        revealButton.querySelector(".reveal-arrow").textContent = "↓";
        menuIsOpen = false;
        return;
    }

    breadGrid.innerHTML = breads.map((bread, index) => `
        <article class="bread-card" style="--delay: ${index * 0.1}s">
            <img src="${bread.image}" alt="${bread.name}" loading="lazy">
            <h3>${bread.name}</h3>
            <p>${bread.description}</p>
        </article>
    `).join("");

    breadGrid.classList.add("visible");

    revealButton.querySelector("span:first-child").textContent =
        "Закрыть коллекцию";
    revealButton.querySelector(".reveal-arrow").textContent = "↑";

    menuIsOpen = true;
});
// ===================================
// 3. АНИМАЦИЯ ИСТОРИИ WHEAT
// ===================================

const aboutContent = document.querySelector(".about-content");

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutContent.classList.add("visible");
            aboutObserver.unobserve(aboutContent);
        }
    });
}, {
    threshold: 0.2
});

aboutObserver.observe(aboutContent);
