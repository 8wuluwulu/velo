/* =========================================================
   VELECOPIDE - FRONTEND DESIGN MOCKUP
   Minimal student-level JS focusing exclusively on navigation
   ========================================================= */

// --- 1. MINIMAL PRODUCT DATABASE ---
const productsDatabase = [
    {
        id: "milk",
        name: "Молоко 3.2%",
        category: "Молочное",
        emoji: "🥛",
        options: [
            { freshness: 98, days: 9, discount: 0, price: 90, shelfDate: "9 дней", isEco: false, description: "" },
            { freshness: 80, days: 4, discount: 20, price: 72, shelfDate: "4 дня", isEco: true, description: "" },
            { freshness: 55, days: 1, discount: 50, price: 45, shelfDate: "1 день", isEco: true, description: "" }
        ]
    },
    {
        id: "strawberry",
        name: "Клубника 250г",
        category: "Ягоды",
        emoji: "🍓",
        options: [
            { freshness: 99, days: 5, discount: 0, price: 300, shelfDate: "5 дней", isEco: false, description: "" },
            { freshness: 80, days: 2, discount: 20, price: 240, shelfDate: "2 дня", isEco: true, description: "" },
            { freshness: 60, days: 1, discount: 50, price: 150, shelfDate: "1 день", isEco: true, description: "" }
        ]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // 2. Interactive Role Selector (Toggles Views)
    const roleBtns = document.querySelectorAll(".role-btn");
    const viewSections = document.querySelectorAll(".view-section");
    const roleIndicator = document.getElementById("current-role-indicator");

    roleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const role = btn.getAttribute("data-role");
            
            // Remove active state from all buttons and add to the clicked one
            roleBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // Show/Hide corresponding view sections
            viewSections.forEach(section => {
                section.classList.remove("active");
                if (section.id === `${role}-view`) {
                    section.classList.add("active");
                }
            });
            
            // Update role indicator text in header
            if (role === "client") roleIndicator.innerText = "Покупатель";
            else if (role === "picker") roleIndicator.innerText = "Сборщик заказов";
            else if (role === "manager") roleIndicator.innerText = "Управляющий магазина";
        });
    });
});
