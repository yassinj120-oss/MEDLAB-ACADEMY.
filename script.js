
/* =========================================
   MEDLAB ACADEMY
   MAIN DASHBOARD JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const toast = document.getElementById("toast");
    const globalSearch = document.getElementById("globalSearch");
    const themeBtn = document.getElementById("themeBtn");
    const languageBtn = document.getElementById("languageBtn");
    const notificationBtn = document.getElementById("notificationBtn");


    /* =====================================
       TOAST MESSAGE
    ===================================== */

    let toastTimer;

    function showToast(message) {

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);

    }


    /* =====================================
       SIDEBAR
    ===================================== */

    menuToggle.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });


    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 850 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            sidebar.classList.remove("open");

        }

    });


    /* =====================================
       PAGE NAVIGATION
    ===================================== */

    const menuItems = document.querySelectorAll(".menu-item");

    function openPage(pageName, pageTitle) {

        menuItems.forEach(function (item) {
            item.classList.remove("active");
        });

        const matchingMenu = document.querySelector(
            '.menu-item[data-page="' + pageName + '"]'
        );

        if (matchingMenu) {
            matchingMenu.classList.add("active");
        }

        if (pageTitle) {
            showToast("تم اختيار: " + pageTitle);
        } else {
            showToast("تم فتح القسم");
        }

        if (window.innerWidth <= 850) {
            sidebar.classList.remove("open");
        }

    }


    menuItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const page = item.dataset.page;
            const title = item.querySelector("span:last-child").textContent;

            openPage(page, title);

        });

    });


    /* =====================================
       ALL NAVIGATION BUTTONS
    ===================================== */

    const pageButtons = document.querySelectorAll("[data-page]");

    pageButtons.forEach(function (button) {

        if (button.classList.contains("menu-item")) {
            return;
        }

        button.addEventListener("click", function () {

            const page = button.dataset.page;

            const title =
                button.querySelector("strong")?.textContent ||
                button.textContent.trim();

            openPage(page, title);

        });

    });


    /* =====================================
       SPECIALTY CARDS
    ===================================== */

    const specialtyCards = document.querySelectorAll("[data-specialty]");

    specialtyCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const specialty = card.dataset.specialty;

            const specialtyName =
                card.querySelector("strong").textContent;

            showToast(
                "سيتم فتح قسم " +
                specialtyName +
                " — " +
                specialty.toUpperCase()
            );

        });

    });


    /* =====================================
       LIBRARY CARDS
    ===================================== */

    const libraryCards = document.querySelectorAll("[data-library]");

    libraryCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const libraryName =
                card.querySelector("strong").textContent;

            showToast("فتح " + libraryName);

        });

    });


    /* =====================================
       SEARCH
    ===================================== */

    globalSearch.addEventListener("input", function () {

        const searchText =
            globalSearch.value.trim().toLowerCase();

        if (!searchText) {

            document.querySelectorAll(
                ".specialty-card, .library-card, .quick-card, .interactive-card"
            ).forEach(function (card) {

                card.style.display = "";

            });

            return;

        }


        const searchableCards = document.querySelectorAll(
            ".specialty-card, .library-card, .quick-card, .interactive-card"
        );

        let resultsCount = 0;

        searchableCards.forEach(function (card) {

            const cardText =
                card.textContent.toLowerCase();

            if (cardText.includes(searchText)) {

                card.style.display = "";
                resultsCount++;

            } else {

                card.style.display = "none";

            }

        });


        if (resultsCount === 0) {

            showToast("لم يتم العثور على نتائج");

        }

    });


    /* =====================================
       THEME
    ===================================== */

    const savedTheme = localStorage.getItem("medlab-theme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");
        themeBtn.textContent = "☀";

    }


    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");

        if (isLight) {

            themeBtn.textContent = "☀";
            localStorage.setItem("medlab-theme", "light");
            showToast("تم تفعيل الوضع النهاري");

        } else {

            themeBtn.textContent = "☾";
            localStorage.setItem("medlab-theme", "dark");
            showToast("تم تفعيل الوضع الليلي");

        }

    });


    /* =====================================
       LANGUAGE BUTTON
    ===================================== */

    languageBtn.addEventListener("click", function () {

        showToast(
            "سيتم إضافة واجهة اللغة الإنجليزية في المرحلة القادمة"
        );

    });


    /* =====================================
       NOTIFICATIONS
    ===================================== */

    notificationBtn.addEventListener("click", function () {

        showToast(
            "لديك 3 إشعارات: دروس جديدة، اختبار، وتحديث للمكتبة"
        );

    });


    /* =====================================
       FAVORITES
    ===================================== */

    const favoriteButtons =
        document.querySelectorAll("[data-favorite]");

    favoriteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("favorite-active");

            showToast(
                button.classList.contains("favorite-active")
                    ? "تمت الإضافة إلى المفضلة"
                    : "تمت الإزالة من المفضلة"
            );

        });

    });


    /* =====================================
       USER PROFILE
    ===================================== */

    const profile = document.querySelector(".profile");

    profile.addEventListener("click", function () {

        showToast("الملف الشخصي للطالب");

    });


    /* =====================================
       START LEARNING
    ===================================== */

    const learningButton =
        document.querySelector('[data-page="learning"]');

    if (learningButton) {

        learningButton.addEventListener("click", function () {

            showToast("مرحباً بك في المسار التعليمي");

        });

    }


    /* =====================================
       SAVE USER NAME
    ===================================== */

    const studentName =
        document.getElementById("studentName");

    const savedName =
        localStorage.getItem("medlab-student-name");

    if (savedName) {
        studentName.textContent = savedName;
    }


    /* =====================================
       INITIAL MESSAGE
    ===================================== */

    console.log(
        "MEDLAB ACADEMY Dashboard loaded successfully."
    );

});
