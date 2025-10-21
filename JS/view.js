// ===== Tab Functionality =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    tabPanels.forEach((panel) => panel.classList.remove("active"));
    const target = document.getElementById(button.dataset.tab);
    target.classList.add("active");

    // Load messages & courses
    if (button.dataset.tab === "tab3") {
      loadCourses();
    }

    if (button.dataset.tab === "tab5") {
      loadMessages();
    }

  });
});

