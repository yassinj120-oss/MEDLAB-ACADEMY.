/* =========================================
   MEDLAB ACADEMY
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const loginPage = document.getElementById("loginPage");
    const dashboardPage = document.getElementById("dashboardPage");

    const loginForm = document.getElementById("loginForm");
    const studentNameInput = document.getElementById("studentName");
    const passwordInput = document.getElementById("password");

    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");
    const createAccount = document.getElementById("createAccount");

    const loginMessage = document.getElementById("loginMessage");

    const profileName = document.getElementById("profileName");

    const sidebar = document.getElementById("sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");

    const homeSection = document.getElementById("homeSection");
    const otherSection = document.getElementById("otherSection");

    const sectionTitle = document.getElementById("sectionTitle");
    const sectionDescription = document.getElementById("sectionDescription");
    const sectionContent = document.getElementById("sectionContent");

    const backHomeButton = document.getElementById("backHomeButton");

    const modalOverlay = document.getElementById("modalOverlay");
    const modalContent = document.getElementById("modalContent");
    const modalClose = document.getElementById("modalClose");

    /* =========================================
       DEMO LOGIN
    ========================================= */

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = studentNameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!name || !password) {

            showLoginMessage(
                "يرجى إدخال اسم الطالب ورمز الدخول",
                "error"
            );

            return;
        }

        showLoginMessage("جاري تسجيل الدخول...", "info");

        setTimeout(() => {

            profileName.textContent = name;

            if (document.getElementById("rememberMe").checked) {

                localStorage.setItem("medlabStudentName", name);

            } else {

                localStorage.removeItem("medlabStudentName");

            }

            loginPage.classList.add("hidden");
            dashboardPage.classList.remove("hidden");

            document.body.classList.add("dashboard-active");

            showLoginMessage("", "");

        }, 500);

    });


    /* =========================================
       LOGIN MESSAGE
    ========================================= */

    function showLoginMessage(message, type) {

        loginMessage.textContent = message;

        loginMessage.className = "login-message";

        if (type) {

            loginMessage.classList.add(type);

        }

    }


    /* =========================================
       REMEMBER STUDENT
    ========================================= */

    const savedName = localStorage.getItem("medlabStudentName");

    if (savedName) {

        studentNameInput.value = savedName;

        profileName.textContent = savedName;

    }


    /* =========================================
       PASSWORD VISIBILITY
    ========================================= */

    togglePassword.addEventListener("click", () => {

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        togglePassword.innerHTML = isPassword
            ? '<i class="fa-solid fa-eye-slash"></i>'
            : '<i class="fa-solid fa-eye"></i>';

    });


    /* =========================================
       FORGOT PASSWORD
    ========================================= */

    forgotPassword.addEventListener("click", () => {

        showModal(`
            <div class="modal-icon">
                <i class="fa-solid fa-key"></i>
            </div>

            <h2>استعادة رمز الدخول</h2>

            <p>
                إذا نسيت رمز الدخول، يرجى التواصل مع إدارة الأكاديمية
                لإعادة تعيين بيانات حسابك.
            </p>

            <button class="modal-primary" id="modalOkay">
                فهمت
            </button>
        `);

    });


    /* =========================================
       CREATE ACCOUNT
    ========================================= */

    createAccount.addEventListener("click", () => {

        showModal(`
            <div class="modal-icon">
                <i class="fa-solid fa-user-plus"></i>
            </div>

            <h2>إنشاء حساب جديد</h2>

            <p>
                سيتم إضافة نظام التسجيل الحقيقي لاحقاً.
                حالياً يمكن الدخول باستخدام اسم الطالب
                وأي رمز دخول تجريبي.
            </p>

            <button class="modal-primary" id="modalOkay">
                متابعة
            </button>
        `);

    });


    /* =========================================
       SIDEBAR
    ========================================= */

    sidebarToggle.addEventListener("click", () => {

        sidebar.classList.toggle("sidebar-collapsed");

    });


    /* =========================================
       SECTION DATA
    ========================================= */

    const sectionData = {

        home: {
            title: "الصفحة الرئيسية",
            description: "لوحة التحكم الرئيسية للأكاديمية",
            items: []
        },

        learning: {
            title: "المسار التعليمي",
            description: "ابدأ مسارك العلمي خطوة بخطوة",
            items: [
                {
                    icon: "fa-book-open",
                    title: "التعلم النظري",
                    description: "المحاضرات والمواد العلمية"
                },
                {
                    icon: "fa-flask",
                    title: "التدريب العملي",
                    description: "التطبيق العملي داخل المختبر"
                },
                {
                    icon: "fa-clipboard-check",
                    title: "التقييم",
                    description: "اختبارات تقييم المعرفة"
                }
            ]
        },

        specialties: {
            title: "التخصصات المختبرية",
            description: "استكشف أقسام علوم المختبرات الطبية",
            items: [
                "Hematology",
                "Clinical Chemistry",
                "Microbiology",
                "Immunology",
                "Molecular Biology",
                "Clinical Microscopy",
                "Blood Bank",
                "Histopathology",
                "Parasitology",
                "Coagulation",
                "Virology",
                "Bacteriology",
                "Genetics",
                "Mycology",
                "Quality Control",
                "Lab Management"
            ]
        },

        lessons: {
            title: "الدروس والمحاضرات",
            description: "المحتوى العلمي والمحاضرات التعليمية",
            items: [
                {
                    icon: "fa-video",
                    title: "محاضرات الفيديو",
                    description: "محاضرات مرئية"
                },
                {
                    icon: "fa-file-pdf",
                    title: "المحاضرات المكتوبة",
                    description: "ملفات ومواد دراسية"
                },
                {
                    icon: "fa-headphones",
                    title: "الدروس الصوتية",
                    description: "تعلم أثناء التنقل"
                }
            ]
        },

        virtualLab: {
            title: "المختبر الافتراضي",
            description: "تدريب عملي تفاعلي في بيئة افتراضية",
            items: [
                {
                    icon: "fa-flask",
                    title: "Clinical Chemistry",
                    description: "تجارب الكيمياء السريرية"
                },
                {
                    icon: "fa-microscope",
                    title: "Microbiology",
                    description: "التجارب الميكروبية"
                },
                {
                    icon: "fa-dna",
                    title: "Molecular Laboratory",
                    description: "التجارب الجزيئية"
                },
                {
                    icon: "fa-vials",
                    title: "Specimen Processing",
                    description: "تحضير العينات"
                }
            ]
        },

        microscope: {
            title: "المجهر الافتراضي",
            description: "استكشف العينات والصور المجهرية",
            items: [
                {
                    icon: "fa-droplet",
                    title: "Blood Cells",
                    description: "خلايا الدم الطبيعية وغير الطبيعية"
                },
                {
                    icon: "fa-bacteria",
                    title: "Microorganisms",
                    description: "البكتيريا والفطريات"
                },
                {
                    icon: "fa-bug",
                    title: "Parasites",
                    description: "الطفيليات"
                },
                {
                    icon: "fa-microscope",
                    title: "Histology",
                    description: "الأنسجة والخلايا"
                }
            ]
        },

        devices: {
            title: "محاكاة الأجهزة",
            description: "التعرف على الأجهزة الطبية المختبرية",
            items: [
                {
                    icon: "fa-microscope",
                    title: "Microscope",
                    description: "المجهر"
                },
                {
                    icon: "fa-vial",
                    title: "Chemistry Analyzer",
                    description: "جهاز الكيمياء"
                },
                {
                    icon: "fa-heart-pulse",
                    title: "Hematology Analyzer",
                    description: "جهاز الدم"
                },
                {
                    icon: "fa-dna",
                    title: "PCR",
                    description: "أجهزة الفحوص الجزيئية"
                }
            ]
        },

        clinical: {
            title: "الحالات السريرية",
            description: "تعلم من الحالات الطبية والتحاليل",
            items: [
                {
                    icon: "fa-heart",
                    title: "Cardiovascular Cases",
                    description: "حالات القلب"
                },
                {
                    icon: "fa-kidneys",
                    title: "Renal Cases",
                    description: "حالات الكلى"
                },
                {
                    icon: "fa-droplet",
                    title: "Hematological Cases",
                    description: "حالات الدم"
                }
            ]
        },

        exams: {
            title: "الاختبارات والتقييم",
            description: "اختبر معلوماتك وقيم مستواك",
            items: [
                {
                    icon: "fa-clipboard-list",
                    title: "اختبارات قصيرة",
                    description: "اختبارات سريعة"
                },
                {
                    icon: "fa-file-circle-check",
                    title: "اختبارات شاملة",
                    description: "اختبارات متعددة المواضيع"
                },
                {
                    icon: "fa-chart-line",
                    title: "نتائج الاختبارات",
                    description: "متابعة تقدمك"
                }
            ]
        },

        certificates: {
            title: "الشهادات والإنجازات",
            description: "إنجازاتك العلمية وشهادات إكمال الدورات",
            items: [
                {
                    icon: "fa-award",
                    title: "شهادات إكمال",
                    description: "شهادات الدورات التعليمية"
                },
                {
                    icon: "fa-medal",
                    title: "الإنجازات",
                    description: "المستويات والإنجازات"
                }
            ]
        },

        library: {
            title: "المكتبات العلمية",
            description: "مكتبة متكاملة للمعلومات المختبرية",
            items: [
                {
                    icon: "fa-vials",
                    title: "مكتبة التحاليل",
                    description: "التحاليل المختبرية"
                },
                {
                    icon: "fa-disease",
                    title: "مكتبة الأمراض",
                    description: "الأمراض والاضطرابات"
                },
                {
                    icon: "fa-book",
                    title: "المصطلحات الطبية",
                    description: "قاموس طبي"
                }
            ]
        },

        favorites: {
            title: "المفضلة",
            description: "المواد التي قمت بحفظها",
            items: [
                {
                    icon: "fa-star",
                    title: "المواد المحفوظة",
                    description: "ستظهر هنا المواد التي تضيفها للمفضلة"
                }
            ]
        },

        notes: {
            title: "الملاحظات",
            description: "ملاحظاتك الدراسية",
            items: [
                {
                    icon: "fa-pen",
                    title: "ملاحظاتي",
                    description: "يمكن إضافة الملاحظات لاحقاً"
                }
            ]
        },

        settings: {
            title: "الإعدادات",
            description: "إعدادات حسابك والمنصة",
            items: [
                {
                    icon: "fa-user",
                    title: "حساب الطالب",
                    description: "بيانات الحساب"
                },
                {
                    icon: "fa-palette",
                    title: "المظهر",
                    description: "إعدادات المظهر"
                },
                {
                    icon: "fa-language",
                    title: "اللغة",
                    description: "إعدادات اللغة"
                }
            ]
        }

    };


    /* =========================================
       NAVIGATION
    ========================================= */

    function navigateToSection(sectionName) {

        const data = sectionData[sectionName];

        if (!data) return;

        homeSection.classList.remove("active");
        homeSection.classList.add("hidden");

        otherSection.classList.remove("hidden");
        otherSection.classList.add("active");

        sectionTitle.textContent = data.title;
        sectionDescription.textContent = data.description;

        renderSectionContent(data.items);

        document.querySelectorAll(".menu-item").forEach(item => {

            item.classList.remove("active");

            if (item.dataset.section === sectionName) {

                item.classList.add("active");

            }

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    function goHome() {

        otherSection.classList.remove("active");
        otherSection.classList.add("hidden");

        homeSection.classList.remove("hidden");
        homeSection.classList.add("active");

        document.querySelectorAll(".menu-item").forEach(item => {

            item.classList.remove("active");

            if (item.dataset.section === "home") {

                item.classList.add("active");

            }

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================================
       RENDER SECTION
    ========================================= */

    function renderSectionContent(items) {

        sectionContent.innerHTML = "";

        if (!items || items.length === 0) {

            sectionContent.innerHTML = `
                <div class="empty-section">

                    <i class="fa-solid fa-folder-open"></i>

                    <h3>القسم قيد التطوير</h3>

                    <p>
                        سيتم إضافة المحتوى التفاعلي لهذا القسم قريباً.
                    </p>

                </div>
            `;

            return;

        }

        items.forEach(item => {

            let title;
            let description;
            let icon;

            if (typeof item === "string") {

                title = item;
                description = "استكشف المحتوى التعليمي لهذا التخصص";
                icon = "fa-microscope";

            } else {

                title = item.title;
                description = item.description;
                icon = item.icon || "fa-book";

            }

            const card = document.createElement("button");

            card.className = "section-content-card";

            card.innerHTML = `
                <div class="section-content-icon">

                    <i class="fa-solid ${icon}"></i>

                </div>

                <div class="section-content-info">

                    <h3>${title}</h3>

                    <p>${description}</p>

                </div>

                <i class="fa-solid fa-arrow-left section-arrow"></i>
            `;

            card.addEventListener("click", () => {

                showModal(`
                    <div class="modal-icon">
                        <i class="fa-solid ${icon}"></i>
                    </div>

                    <h2>${title}</h2>

                    <p>${description}</p>

                    <p>
                        هذا المحتوى سيتم تطويره وإضافة
                        التفاصيل التفاعلية إليه لاحقاً.
                    </p>

                    <button class="modal-primary" id="modalOkay">
                        إغلاق
                    </button>
                `);

            });

            sectionContent.appendChild(card);

        });

    }


    /* =========================================
       MENU CLICK
    ========================================= */

    document.querySelectorAll("[data-section]").forEach(button => {

        button.addEventListener("click", () => {

            const sectionName = button.dataset.section;

            if (sectionName === "home") {

                goHome();

            } else {

                navigateToSection(sectionName);

            }

        });

    });


    /* =========================================
       BACK HOME
    ========================================= */

    backHomeButton.addEventListener("click", goHome);


    /* =========================================
       SPECIALTY CARDS
    ========================================= */

    document.querySelectorAll("[data-specialty]").forEach(card => {

        card.addEventListener("click", () => {

            const specialty = card.dataset.specialty;

            showModal(`
                <div class="modal-icon">
                    <i class="fa-solid fa-microscope"></i>
                </div>

                <h2>${specialty}</h2>

                <p>
                    سيتم فتح المحتوى الخاص بتخصص ${specialty}
                    عند تطوير هذا القسم.
                </p>

                <button class="modal-primary" id="modalOkay">
                    إغلاق
                </button>
            `);

        });

    });


    /* =========================================
       MODAL
    ========================================= */

    function showModal(content) {

        modalContent.innerHTML = content;

        modalOverlay.classList.remove("hidden");

        const okayButton = document.getElementById("modalOkay");

        if (okayButton) {

            okayButton.addEventListener("click", closeModal);

        }

    }


    function closeModal() {

        modalOverlay.classList.add("hidden");

    }


    modalClose.addEventListener("click", closeModal);


    modalOverlay.addEventListener("click", event => {

        if (event.target === modalOverlay) {

            closeModal();

        }

    });


    /* =========================================
       THEME
    ========================================= */

    const themeButton = document.getElementById("themeButton");

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const icon = themeButton.querySelector("i");

        if (document.body.classList.contains("light-theme")) {

            icon.className = "fa-solid fa-sun";

        } else {

            icon.className = "fa-solid fa-moon";

        }

    });


    /* =========================================
       SEARCH
    ========================================= */

    const globalSearch = document.getElementById("globalSearch");

    globalSearch.addEventListener("input", () => {

        const value = globalSearch.value.trim().toLowerCase();

        if (!value) return;

        document.querySelectorAll(".specialty-card").forEach(card => {

            const specialty = card.dataset.specialty.toLowerCase();

            card.style.display = specialty.includes(value)
                ? ""
                : "none";

        });

    });


    /* =========================================
       NOTIFICATIONS
    ========================================= */

    document.getElementById("notificationButton").addEventListener("click", () => {

        showModal(`
            <div class="modal-icon">
                <i class="fa-solid fa-bell"></i>
            </div>

            <h2>الإشعارات</h2>

            <div class="notification-list">

                <div class="notification-item">
                    <i class="fa-solid fa-book"></i>
                    <span>تم إضافة محتوى تعليمي جديد</span>
                </div>

                <div class="notification-item">
                    <i class="fa-solid fa-clipboard-check"></i>
                    <span>اختبار جديد متاح</span>
                </div>

                <div class="notification-item">
                    <i class="fa-solid fa-award"></i>
                    <span>تابع مسارك للحصول على شهادة</span>
                </div>

            </div>

            <button class="modal-primary" id="modalOkay">
                إغلاق
            </button>
        `);

    });


    /* =========================================
       PROFILE MENU
    ========================================= */

    document.getElementById("profileMenuButton").addEventListener("click", () => {

        showModal(`
            <div class="modal-icon">
                <i class="fa-solid fa-user"></i>
            </div>

            <h2>حساب الطالب</h2>

            <p>
                ${profileName.textContent}
            </p>

            <button class="modal-primary" id="logoutButton">
                تسجيل الخروج
            </button>
        `);

        const logoutButton = document.getElementById("logoutButton");

        logoutButton.addEventListener("click", () => {

            closeModal();

            dashboardPage.classList.add("hidden");
            loginPage.classList.remove("hidden");

            document.body.classList.remove("dashboard-active");

            passwordInput.value = "";

        });

    });


    /* =========================================
       LANGUAGE BUTTON
    ========================================= */

    document.getElementById("languageButton").addEventListener("click", () => {

        showModal(`
            <div class="modal-icon">
                <i class="fa-solid fa-globe"></i>
            </div>

            <h2>اللغة</h2>

            <p>اللغة العربية هي اللغة الحالية للمنصة.</p>

            <button class="modal-primary" id="modalOkay">
                إغلاق
            </button>
        `);

    });


});
/* ===============================
   SIDEBAR MOBILE FIX
================================ */

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar, #sidebar, .side-menu");
  const menuBtn = document.querySelector(
    "#menuToggle, #menu-btn, .menu-toggle, .hamburger"
  );
  const overlay = document.querySelector(
    "#sidebarOverlay, .sidebar-overlay, .menu-overlay"
  );

  if (!sidebar) {
    console.warn("Sidebar element not found");
    return;
  }

  function openMenu() {
    sidebar.classList.add("active", "open");
    document.body.classList.add("menu-open");

    if (overlay) {
      overlay.classList.add("active");
    }
  }

  function closeMenu() {
    sidebar.classList.remove("active", "open");
    document.body.classList.remove("menu-open");

    if (overlay) {
      overlay.classList.remove("active");
    }
  }

  function toggleMenu() {
    const isOpen =
      sidebar.classList.contains("active") ||
      sidebar.classList.contains("open");

    isOpen ? closeMenu() : openMenu();
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleMenu();
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  /* Close when clicking outside the sidebar */
  document.addEventListener("click", (event) => {
    const isMobile = window.innerWidth <= 768;

    if (!isMobile) return;

    if (
      sidebar.classList.contains("active") ||
      sidebar.classList.contains("open")
    ) {
      if (
        !sidebar.contains(event.target) &&
        !menuBtn?.contains(event.target)
      ) {
        closeMenu();
      }
    }
  });

  /* Close after selecting a navigation item */
  sidebar.querySelectorAll("a, button, .nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  /* Close on ESC */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  /* Reset menu state when changing screen size */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
});
