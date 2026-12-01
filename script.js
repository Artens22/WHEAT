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
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85"
    },
    {
        name: "Whole Wheat",
        description: "Хлеб из цельнозерновой муки",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85"
    },
    {
        name: "Rye Bread",
        description: "Традиционный ржаной хлеб",
        image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=700&q=85"
    },
    {
        name: "Focaccia",
        description: "Итальянская ароматная фокачча",
        image: "images/focaccia.jpg",
    },
    {
        name: "Brioche",
        description: "Мягкая французская сдоба",
        image: "https://images.unsplash.com/photo-1534620808146-d33bb39128b2?auto=format&fit=crop&w=700&q=85"
    },
    {
        name: "Country Bread",
        description: "Домашний деревенский хлеб",
        image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=700&q=85"
    },
    {
        name: "Cinnamon Roll",
        description: "Булочка с корицей",
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=85"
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
