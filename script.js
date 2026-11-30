/* =========================================
   MEDLAB ACADEMY
   MAIN JAVASCRIPT - UPDATED
   Hematology Module + Platform Features
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

    const loginPage = $("#loginPage");
    const dashboardPage = $("#dashboardPage");
    const loginForm = $("#loginForm");
    const studentNameInput = $("#studentName");
    const passwordInput = $("#password");
    const togglePassword = $("#togglePassword");
    const forgotPassword = $("#forgotPassword");
    const createAccount = $("#createAccount");
    const loginMessage = $("#loginMessage");
    const profileName = $("#profileName");
    const sidebar = $("#sidebar");
    const sidebarToggle = $("#sidebarToggle");
    const homeSection = $("#homeSection");
    const otherSection = $("#otherSection");
    const sectionTitle = $("#sectionTitle");
    const sectionDescription = $("#sectionDescription");
    const sectionContent = $("#sectionContent");
    const backHomeButton = $("#backHomeButton");
    const modalOverlay = $("#modalOverlay");
    const modalContent = $("#modalContent");
    const modalClose = $("#modalClose");

    const studentStorageKey = "medlabStudentName";
    const progressKey = "medlabHematologyProgress";
    const notesKey = "medlabStudentNotes";
    const favoritesKey = "medlabFavorites";

    /* =========================================
       LOGIN
    ========================================= */

    function showLoginMessage(message, type) {
        if (!loginMessage) return;

        loginMessage.textContent = message;
        loginMessage.className = "login-message";

        if (type) {
            loginMessage.classList.add(type);
        }
    }

    if (loginForm) {
        loginForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = studentNameInput?.value.trim();
            const password = passwordInput?.value.trim();

            if (!name || !password) {
                showLoginMessage(
                    "يرجى إدخال اسم الطالب ورمز الدخول",
                    "error"
                );
                return;
            }

            showLoginMessage("جاري تسجيل الدخول...", "info");

            setTimeout(() => {

                if (profileName) {
                    profileName.textContent = name;
                }

                if ($("#rememberMe")?.checked) {
                    localStorage.setItem(studentStorageKey, name);
                } else {
                    localStorage.removeItem(studentStorageKey);
                }

                loginPage?.classList.add("hidden");
                dashboardPage?.classList.remove("hidden");
                document.body.classList.add("dashboard-active");

                showLoginMessage("", "");

            }, 350);

        });
    }

    const savedName = localStorage.getItem(studentStorageKey);

    if (savedName) {
        if (studentNameInput) studentNameInput.value = savedName;
        if (profileName) profileName.textContent = savedName;
    }

    /* PASSWORD VISIBILITY */

    togglePassword?.addEventListener("click", () => {

        if (!passwordInput) return;

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        togglePassword.innerHTML = isPassword
            ? '<i class="fa-solid fa-eye-slash"></i>'
            : '<i class="fa-solid fa-eye"></i>';

    });


    /* =========================================
       MODAL HELPERS
    ========================================= */

    function showModal(content) {

        if (!modalContent || !modalOverlay) return;

        modalContent.innerHTML = content;
        modalOverlay.classList.remove("hidden");

        const okayButton = $("#modalOkay", modalContent);

        okayButton?.addEventListener("click", closeModal);

    }

    function closeModal() {
        modalOverlay?.classList.add("hidden");
    }

    modalClose?.addEventListener("click", closeModal);

    modalOverlay?.addEventListener("click", event => {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });


    /* =========================================
       FORGOT PASSWORD
    ========================================= */

    forgotPassword?.addEventListener("click", () => {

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

    createAccount?.addEventListener("click", () => {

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

    sidebarToggle?.addEventListener("click", () => {
        sidebar?.classList.toggle("sidebar-collapsed");
    });


    /* =========================================
       EXISTING SECTION DATA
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
       HEMATOLOGY SCIENTIFIC CONTENT
    ========================================= */

    const hematologyUnits = [

        {
            id: 1,
            title: "مقدمة في علم الدم",
            en: "Introduction to Hematology",
            subtitle: "مكونات الدم، وظائفه، وأهميته السريرية",
            icon: "fa-droplet",
            content: [
                {
                    heading: "تعريف علم الدم",
                    text: "علم الدم هو العلم الذي يدرس الدم ومكوناته وخلايا الدم وتكوينها ووظائفها والتغيرات المرضية المرتبطة بها."
                },
                {
                    heading: "مكونات الدم",
                    text: "يتكون الدم من Plasma والعناصر الخلوية التي تشمل Red Blood Cells وWhite Blood Cells وPlatelets."
                },
                {
                    heading: "وظائف الدم",
                    text: "يشمل نقل الأكسجين وثاني أكسيد الكربون، نقل المواد الغذائية والهرمونات، تنظيم الحرارة والتوازن الداخلي، والدفاع المناعي والمشاركة في الإرقاء."
                },
                {
                    heading: "الأهمية المختبرية",
                    text: "يساعد فحص الدم في تقييم فقر الدم، العدوى، الالتهاب، اضطرابات التخثر، والأمراض الدموية المختلفة."
                }
            ]
        },

        {
            id: 2,
            title: "تكوين خلايا الدم",
            en: "Hematopoiesis",
            subtitle: "من الخلية الجذعية إلى خلايا الدم الناضجة",
            icon: "fa-dna",
            content: [
                {
                    heading: "Hematopoietic Stem Cell",
                    text: "تبدأ عملية تكوين الدم من الخلايا الجذعية المكونة للدم في نخاع العظم، والتي تمتلك القدرة على التجدد والتمايز."
                },
                {
                    heading: "Myeloid Lineage",
                    text: "السلالة النخاعية تنتج كريات الدم الحمراء والصفائح ومعظم الخلايا المحببة والوحيدات."
                },
                {
                    heading: "Lymphoid Lineage",
                    text: "السلالة اللمفاوية تنتج الخلايا اللمفاوية B وT وNatural Killer Cells."
                },
                {
                    heading: "عوامل التنظيم",
                    text: "تشمل عوامل النمو والسيتوكينات مثل EPO لتكوين RBCs وTPO لتكوين الصفائح، إضافة إلى عوامل تحفز إنتاج الخلايا البيضاء."
                }
            ]
        },

        {
            id: 3,
            title: "كريات الدم الحمراء",
            en: "Red Blood Cells (RBCs)",
            subtitle: "التركيب، الوظيفة، المؤشرات، والاضطرابات",
            icon: "fa-circle",
            content: [
                {
                    heading: "التركيب والوظيفة",
                    text: "كريات الدم الحمراء خلايا مرنة ذات شكل قرصي ثنائي التقعر، تفقد النواة عند النضج في الإنسان، وتحتوي على الهيموغلوبين لنقل الأكسجين وجزء من ثاني أكسيد الكربون."
                },
                {
                    heading: "مؤشرات RBC",
                    text: "RBC count، Hemoglobin، Hematocrit، MCV، MCH، MCHC، وRDW تساعد على تقييم حجم الخلايا ومحتواها من الهيموغلوبين وتباين الحجم."
                },
                {
                    heading: "العمر والتجدد",
                    text: "يبلغ العمر المعتاد لكريات الدم الحمراء نحو 120 يوماً، ويتم التخلص من الخلايا القديمة بصورة رئيسية بواسطة الجهاز الشبكي البطاني."
                },
                {
                    heading: "الاضطرابات",
                    text: "تشمل فقر الدم، كثرة الحمر، اضطرابات الغشاء، واضطرابات الهيموغلوبين."
                }
            ]
        },

        {
            id: 4,
            title: "كريات الدم البيضاء",
            en: "White Blood Cells (WBCs)",
            subtitle: "الأنواع، الوظائف المناعية، والتغيرات المرضية",
            icon: "fa-shield-virus",
            content: [
                {
                    heading: "التصنيف",
                    text: "تشمل Neutrophils، Eosinophils، Basophils، Lymphocytes، وMonocytes."
                },
                {
                    heading: "Neutrophils",
                    text: "تعد من أهم الخلايا في الاستجابة للعدوى البكتيرية والالتهاب الحاد، وتقوم بالبلعمة وإطلاق آليات قتل الميكروبات."
                },
                {
                    heading: "Lymphocytes",
                    text: "تشمل B cells وT cells وNatural Killer cells، وتؤدي وظائف المناعة المكتسبة والمناعة الخلوية."
                },
                {
                    heading: "التغيرات",
                    text: "قد تشمل leukocytosis، leukopenia، neutrophilia، lymphocytosis، eosinophilia وغيرها، ويجب تفسيرها ضمن السياق السريري."
                }
            ]
        },

        {
            id: 5,
            title: "الصفائح الدموية",
            en: "Platelets",
            subtitle: "التكوين، الوظيفة، واضطرابات النزف والتجلط",
            icon: "fa-burst",
            content: [
                {
                    heading: "التكوين",
                    text: "تتكون الصفائح من أجزاء سيتوبلازمية تنفصل عن Megakaryocytes في نخاع العظم."
                },
                {
                    heading: "وظيفة الصفائح",
                    text: "تشارك في الالتصاق والتفعيل والتجمع، وتكوين السدادة الدموية الأولية، والتفاعل مع عوامل التخثر."
                },
                {
                    heading: "اختبارات الصفائح",
                    text: "يشمل التقييم عدد الصفائح، لطاخة الدم، وبعض اختبارات وظيفة الصفائح عند الحاجة."
                },
                {
                    heading: "الاضطرابات",
                    text: "Thrombocytopenia، Thrombocytosis، واضطرابات الوظيفة مثل خلل الالتصاق أو التجمع."
                }
            ]
        },

        {
            id: 6,
            title: "فحص CBC",
            en: "Complete Blood Count",
            subtitle: "قراءة وتحليل نتائج العد الدموي الكامل",
            icon: "fa-list-check",
            content: [
                {
                    heading: "مكونات CBC",
                    text: "يتضمن عادة Hb، Hct، RBC count، مؤشرات RBC، WBC count مع التفريق، وPlatelet count."
                },
                {
                    heading: "قراءة النتائج",
                    text: "تُقرأ النتائج مع العمر والجنس والحالة السريرية ومدى المختبر، مع مراجعة flags ومؤشرات جودة العينة."
                },
                {
                    heading: "مراجعة النتائج",
                    text: "تُقارن النتائج باللطاخة عند وجود مؤشرات أو نتائج غير متوقعة، ويجب التحقق من التداخلات والعوامل قبل التحليلية."
                }
            ]
        },

        {
            id: 7,
            title: "فقر الدم",
            en: "Anemia",
            subtitle: "التصنيف، الأسباب، والخوارزمية المختبرية",
            icon: "fa-heart-pulse",
            content: [
                {
                    heading: "تعريف",
                    text: "فقر الدم هو انخفاض تركيز الهيموغلوبين عن الحدود المرجعية المناسبة للعمر والجنس والحالة الفسيولوجية."
                },
                {
                    heading: "التصنيف حسب MCV",
                    text: "Microcytic، Normocytic، وMacrocytic anemia، مع دمج RDW ومؤشرات أخرى."
                },
                {
                    heading: "التقييم الأولي",
                    text: "CBC، Reticulocyte count، Blood film، Ferritin، Iron studies، B12 وFolate حسب نمط الحالة."
                },
                {
                    heading: "التفسير",
                    text: "التصنيف المخبري يوجه التشخيص التفريقي، لكنه لا يستبدل التقييم السريري."
                }
            ]
        },

        {
            id: 8,
            title: "فيلم الدم المحيطي",
            en: "Peripheral Blood Film",
            subtitle: "تحضير الشريحة، الصبغ، والفحص المجهري",
            icon: "fa-microscope",
            content: [
                {
                    heading: "تحضير الشريحة",
                    text: "يُحضّر فيلم رقيق مناسب، ويُجفف ويُصبغ بصبغات Romanowsky وفق بروتوكول المختبر."
                },
                {
                    heading: "منطقة القراءة",
                    text: "يُختار الجزء المناسب من الفيلم حيث تكون الخلايا منفصلة جزئياً وتسمح بتقييم الشكل."
                },
                {
                    heading: "التقييم",
                    text: "يُقيّم RBC morphology، التفريق اليدوي للخلايا البيضاء عند الحاجة، والصفائح مع البحث عن تجمعات أو خلايا غير طبيعية."
                }
            ]
        },

        {
            id: 9,
            title: "شكل كريات الدم الحمراء",
            en: "RBC Morphology",
            subtitle: "التعرف على الأشكال الطبيعية وغير الطبيعية",
            icon: "fa-shapes",
            content: [
                {
                    heading: "التغيرات الحجمية",
                    text: "Microcytes، Macrocytes، Anisocytosis، مع تقييمها باللطاخة ومؤشرات CBC."
                },
                {
                    heading: "التغيرات الشكلية",
                    text: "قد تشمل Spherocytes، Schistocytes، Target cells، Elliptocytes، Sickle cells، وTeardrop cells."
                },
                {
                    heading: "التغيرات اللونية",
                    text: "Hypochromia، Polychromasia، وغيرها من التغيرات المرتبطة بمحتوى الهيموغلوبين أو تجدد الخلايا."
                },
                {
                    heading: "التفسير",
                    text: "الشكل قد يدعم تشخيصات مختلفة، ويجب ربطه بالتاريخ السريري والفحوص الأخرى."
                }
            ]
        },

        {
            id: 10,
            title: "اضطرابات الهيموغلوبين",
            en: "Hemoglobinopathies",
            subtitle: "الثلاسيميا، المنجلية، وفحوص الهيموغلوبين",
            icon: "fa-dna",
            content: [
                {
                    heading: "Hemoglobin",
                    text: "الهيموغلوبين بروتين رباعي الوحدات يتكون من سلاسل globin ومجموعات heme، ويؤدي وظيفة نقل الأكسجين."
                },
                {
                    heading: "Thalassemia",
                    text: "اضطرابات وراثية تقل فيها صناعة إحدى سلاسل globin، وقد تؤدي إلى microcytosis ودرجات متفاوتة من فقر الدم."
                },
                {
                    heading: "Sickle Cell Disease",
                    text: "اضطراب مرتبط بوجود HbS وتغير خواصه عند ظروف معينة، ويؤثر في شكل RBCs ووظيفتها."
                },
                {
                    heading: "الفحوص",
                    text: "قد تشمل electrophoresis أو HPLC، والفحوص الجزيئية وفق الحالة وإجراءات المختبر."
                }
            ]
        },

        {
            id: 11,
            title: "انحلال الدم",
            en: "Hemolysis",
            subtitle: "الانحلال داخل وخارج الأوعية وتقييمه",
            icon: "fa-droplet",
            content: [
                {
                    heading: "مفهوم الانحلال",
                    text: "هو تكسير كريات الدم الحمراء بمعدل يتجاوز إنتاجها، وقد يكون داخل الأوعية أو خارجها."
                },
                {
                    heading: "العلامات المختبرية",
                    text: "قد تشمل ارتفاع LDH وIndirect bilirubin، انخفاض haptoglobin، وزيادة reticulocytes بحسب الحالة."
                },
                {
                    heading: "الفحوص المساعدة",
                    text: "Blood film، Direct antiglobulin test، ومجموعة فحوص موجهة حسب سبب الانحلال المحتمل."
                }
            ]
        },

        {
            id: 12,
            title: "اضطرابات كريات الدم البيضاء",
            en: "WBC Disorders",
            subtitle: "التغيرات العددية والمورفولوجية",
            icon: "fa-shield",
            content: [
                {
                    heading: "التغيرات العددية",
                    text: "Leukocytosis وLeukopenia، مع تفسير التفريق العددي لكل نوع من الخلايا."
                },
                {
                    heading: "التغيرات المورفولوجية",
                    text: "قد تظهر toxic granulation، Döhle bodies، vacuolation، atypical lymphocytes أو خلايا غير ناضجة."
                },
                {
                    heading: "متى تُراجع اللطاخة؟",
                    text: "عند وجود flags، نتائج غير متوقعة، اشتباه خلايا غير طبيعية، أو حسب سياسة المختبر."
                }
            ]
        },

        {
            id: 13,
            title: "الأورام الدموية",
            en: "Hematologic Malignancies",
            subtitle: "مدخل إلى اللوكيميا واللمفوما والاضطرابات النخاعية",
            icon: "fa-ribbon",
            content: [
                {
                    heading: "التصنيف العام",
                    text: "تشمل الأورام الدموية اللوكيميا، اللمفوما، وبعض اضطرابات الخلايا البلازمية والنخاع."
                },
                {
                    heading: "التقييم المختبري",
                    text: "CBC، Blood film، Bone marrow examination، immunophenotyping، cytogenetics وmolecular studies حسب الاشتباه."
                },
                {
                    heading: "مبدأ مهم",
                    text: "التشخيص يعتمد على دمج المورفولوجيا والمناعة والوراثة والبيانات السريرية، وليس اختباراً واحداً."
                }
            ]
        },

        {
            id: 14,
            title: "التخثر",
            en: "Hemostasis & Coagulation",
            subtitle: "الإرقاء الأولي والثانوي واختبارات PT وAPTT",
            icon: "fa-link",
            content: [
                {
                    heading: "Hemostasis",
                    text: "يشمل تضيق الأوعية، الإرقاء الأولي عبر الصفائح، والإرقاء الثانوي عبر شبكة عوامل التخثر، ثم تنظيم وتحلل الخثرة."
                },
                {
                    heading: "PT وAPTT",
                    text: "PT يقيّم مساراً من منظومة التخثر يتضمن عوامل المسار الخارجي والمشترك، وAPTT يقيّم عوامل المسار الداخلي والمشترك وفق الكواشف المستخدمة."
                },
                {
                    heading: "اختبارات أخرى",
                    text: "TT، Fibrinogen، D-dimer، Mixing studies، واختبارات عوامل التخثر عند الحاجة."
                }
            ]
        },

        {
            id: 15,
            title: "الجودة والسلامة",
            en: "Quality Control & Safety",
            subtitle: "ضبط الجودة، السلامة، والعوامل قبل التحليلية",
            icon: "fa-shield-halved",
            content: [
                {
                    heading: "Preanalytical",
                    text: "تشمل تعريف المريض، نوع العينة، جمعها، النقل، التخزين، وتجنب الأخطاء مثل hemolysis أو clotting في عينات CBC."
                },
                {
                    heading: "Quality Control",
                    text: "تشمل مراقبة الجودة الداخلية، مراجعة الاتجاهات، التحقق من الأداء، ومعالجة النتائج خارج حدود القبول وفق إجراءات المختبر."
                },
                {
                    heading: "السلامة",
                    text: "اتباع إجراءات الوقاية القياسية، التعامل الصحيح مع العينات، التخلص من النفايات، والإبلاغ عن الحوادث."
                }
            ]
        },

        {
            id: 16,
            title: "الحالات والتدريب العملي",
            en: "Practical Cases",
            subtitle: "تطبيق المعرفة على نتائج وحالات مختبرية",
            icon: "fa-user-doctor",
            content: [
                {
                    heading: "Case-based Learning",
                    text: "تعلم قراءة CBC وربط النتائج باللطاخة والمؤشرات المختبرية والبيانات السريرية."
                },
                {
                    heading: "التدريب",
                    text: "يشمل مراجعة العينات، قراءة فيلم الدم، التعرف على الأنماط، ومناقشة التشخيص التفريقي."
                },
                {
                    heading: "التقييم",
                    text: "تُستخدم أسئلة قصيرة، صور مجهرية، حالات تدريجية، ومهام تطبيقية لقياس الفهم."
                }
            ]
        }

    ];

    /* =========================================
       PROGRESS STORAGE
    ========================================= */

    function getProgress() {
        try {
            return JSON.parse(localStorage.getItem(progressKey) || "{}");
        } catch {
            return {};
        }
    }

    function saveProgress(progress) {
        localStorage.setItem(progressKey, JSON.stringify(progress));
    }

    function progressPercent() {
        const progress = getProgress();

        const completed = hematologyUnits.filter(
            unit => progress[unit.id]?.completed
        ).length;

        return Math.round(
            completed / hematologyUnits.length * 100
        );
    }


    /* =========================================
       NAVIGATION
    ========================================= */

    function setActiveMenu(sectionName) {

        $$(".menu-item").forEach(item => {

            item.classList.toggle(
                "active",
                item.dataset.section === sectionName
            );

        });

    }

    function navigateToSection(sectionName) {

        const data = sectionData[sectionName];

        if (!data) return;

        homeSection?.classList.remove("active");
        homeSection?.classList.add("hidden");

        otherSection?.classList.remove("hidden");
        otherSection?.classList.add("active");

        if (sectionTitle) sectionTitle.textContent = data.title;
        if (sectionDescription) sectionDescription.textContent = data.description;

        renderSectionContent(data.items, sectionName);

        setActiveMenu(sectionName);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        closeMobileSidebar();

    }

    function goHome() {

        otherSection?.classList.remove("active");
        otherSection?.classList.add("hidden");

        homeSection?.classList.remove("hidden");
        homeSection?.classList.add("active");

        setActiveMenu("home");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        closeMobileSidebar();

    }


    /* =========================================
       RENDER GENERAL SECTIONS
    ========================================= */

    function renderSectionContent(items, sectionName = "") {

        if (!sectionContent) return;

        sectionContent.innerHTML = "";

        if (sectionName === "learning") {

            const progress = progressPercent();

            sectionContent.innerHTML = `

                <div class="section-content-card hematology-launch-card"
                     data-open-hematology="true">

                    <div class="section-content-icon">
                        <i class="fa-solid fa-droplet"></i>
                    </div>

                    <div class="section-content-info">

                        <h3>Hematology — علم الدم</h3>

                        <p>
                            16 وحدة تعليمية · تقدمك الحالي ${progress}%
                            · نظري وعملي وصور مجهرية
                        </p>

                    </div>

                    <i class="fa-solid fa-arrow-left section-arrow"></i>

                </div>

                <div class="section-content-card">

                    <div class="section-content-icon">
                        <i class="fa-solid fa-book-open"></i>
                    </div>

                    <div class="section-content-info">
                        <h3>التعلم النظري</h3>
                        <p>المواد العلمية والوحدات والمحاضرات</p>
                    </div>

                </div>

                <div class="section-content-card">

                    <div class="section-content-icon">
                        <i class="fa-solid fa-flask"></i>
                    </div>

                    <div class="section-content-info">
                        <h3>التدريب العملي</h3>
                        <p>المهارات والإجراءات العملية المختبرية</p>
                    </div>

                </div>

                <div class="section-content-card">

                    <div class="section-content-icon">
                        <i class="fa-solid fa-clipboard-check"></i>
                    </div>

                    <div class="section-content-info">
                        <h3>التقييم والاختبارات</h3>
                        <p>اختبارات قصيرة ومراجعة مستوى التعلم</p>
                    </div>

                </div>

            `;

            $("[data-open-hematology]", sectionContent)
                ?.addEventListener("click", openHematology);

            return;

        }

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

            const title = typeof item === "string"
                ? item
                : item.title;

            const description = typeof item === "string"
                ? "استكشف المحتوى التعليمي لهذا التخصص"
                : item.description;

            const icon = typeof item === "string"
                ? "fa-microscope"
                : item.icon || "fa-book";

            const card = document.createElement("button");

            card.className = "section-content-card";

            card.innerHTML = `

                <div class="section-content-icon">
                    <i class="fa-solid ${icon}"></i>
                </div>

                <div class="section-content-info">

                    <h3>${escapeHTML(title)}</h3>

                    <p>${escapeHTML(description)}</p>

                </div>

                <i class="fa-solid fa-arrow-left section-arrow"></i>

            `;

            card.addEventListener("click", () => {

                showModal(`

                    <div class="modal-icon">
                        <i class="fa-solid ${icon}"></i>
                    </div>

                    <h2>${escapeHTML(title)}</h2>

                    <p>${escapeHTML(description)}</p>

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
       OPEN HEMATOLOGY
    ========================================= */

    function openHematology() {

        homeSection?.classList.add("hidden");
        homeSection?.classList.remove("active");

        otherSection?.classList.remove("hidden");
        otherSection?.classList.add("active");

        if (sectionTitle) {
            sectionTitle.textContent = "Hematology | علم الدم";
        }

        if (sectionDescription) {
            sectionDescription.textContent =
                "مسار تعليمي تفاعلي في علم الدم — من الأساسيات إلى التطبيق المختبري";
        }

        setActiveMenu("learning");

        renderHematology();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        closeMobileSidebar();

    }


    /* =========================================
       HEMATOLOGY MAIN PAGE
    ========================================= */

    function renderHematology() {

        if (!sectionContent) return;

        const progress = getProgress();

        const completed = hematologyUnits.filter(
            unit => progress[unit.id]?.completed
        ).length;

        const percent = progressPercent();

        const current = hematologyUnits.find(
            unit => !progress[unit.id]?.completed
        ) || hematologyUnits[hematologyUnits.length - 1];

        sectionContent.innerHTML = `

            <div class="hematology-page">

                <div class="hematology-hero"
                     style="background-image:
                     linear-gradient(
                        90deg,
                        rgba(4,20,45,.94) 0%,
                        rgba(4,20,45,.78) 40%,
                        rgba(4,20,45,.1) 100%
                     ),
                     url('assets/images/hematology/hematology-hero.webp')">

                    <div class="hematology-hero-copy">

                        <div class="hematology-icon">
                            <i class="fa-solid fa-droplet"></i>
                        </div>

                        <div>
                            <h1>Hematology</h1>
                            <h2>علم الدم</h2>
                        </div>

                        <p>
                            دراسة الدم وخلاياه وتكوينها ووظائفها واضطراباتها،
                            والتدرب على تشخيصها ومتابعتها مختبرياً.
                        </p>

                        <div class="hematology-stats">

                            <span>
                                <i class="fa-solid fa-book"></i>
                                16 وحدة
                            </span>

                            <span>
                                <i class="fa-solid fa-play-circle"></i>
                                محتوى تعليمي
                            </span>

                            <span>
                                <i class="fa-solid fa-clipboard-question"></i>
                                اختبارات
                            </span>

                        </div>

                    </div>

                </div>


                <div class="hematology-progress-card">

                    <div class="hematology-progress-ring"
                         style="--progress:${percent}%">

                        <div>
                            <strong>${percent}%</strong>
                            <small>مكتمل</small>
                        </div>

                    </div>

                    <div class="hematology-progress-info">

                        <h3>مسارك في علم الدم</h3>

                        <p>
                            الوحدة الحالية:
                            <strong>${escapeHTML(current.title)}</strong>
                            (${escapeHTML(current.en)})
                        </p>

                        <div class="hematology-progress-bar">
                            <span style="width:${percent}%"></span>
                        </div>

                        <small>
                            ${completed} من ${hematologyUnits.length}
                            وحدة مكتملة
                        </small>

                    </div>

                </div>


                <div class="hematology-tabs">

                    <button class="active" data-hema-tab="path">
                        <i class="fa-solid fa-graduation-cap"></i>
                        مسار التعلم
                    </button>

                    <button data-hema-tab="practical">
                        <i class="fa-solid fa-flask"></i>
                        الجانب العملي
                    </button>

                    <button data-hema-tab="exams">
                        <i class="fa-solid fa-chart-column"></i>
                        الاختبارات
                    </button>

                    <button data-hema-tab="references">
                        <i class="fa-solid fa-book-open"></i>
                        المراجع
                    </button>

                </div>


                <div class="hematology-tab-panel"
                     id="hematologyTabPanel">

                </div>

            </div>

        `;

        renderHematologyTab("path");

        $$("[data-hema-tab]", sectionContent).forEach(tab => {

            tab.addEventListener("click", () => {

                $$("[data-hema-tab]", sectionContent)
                    .forEach(t => t.classList.remove("active"));

                tab.classList.add("active");

                renderHematologyTab(tab.dataset.hemaTab);

            });

        });

    }


    /* =========================================
       HEMATOLOGY TABS
    ========================================= */

    function renderHematologyTab(tab) {

        const panel = $("#hematologyTabPanel", sectionContent);

        if (!panel) return;


        /* LEARNING PATH */

        if (tab === "path") {

            const progress = getProgress();

            panel.innerHTML = `

                <div class="hematology-unit-heading">

                    <h2>
                        <i class="fa-solid fa-layer-group"></i>
                        الوحدات التعليمية
                    </h2>

                    <span>
                        عرض ${hematologyUnits.length} وحدة
                    </span>

                </div>

                <div class="hematology-units-list">

                    ${hematologyUnits.map(unit => {

                        const done = !!progress[unit.id]?.completed;

                        const pct = done
                            ? 100
                            : progress[unit.id]?.percent || 0;

                        return `

                            <button class="hematology-unit-card
                                ${done ? "completed" : ""}"
                                data-unit-id="${unit.id}">

                                <div class="hematology-unit-number">
                                    ${unit.id}
                                </div>

                                <div class="hematology-unit-image">

                                    <img
                                        src="assets/images/hematology/hematology-main.webp"
                                        alt="${escapeHTML(unit.title)}"
                                        loading="lazy"
                                    >

                                    <span class="unit-image-icon">
                                        <i class="fa-solid ${unit.icon}"></i>
                                    </span>

                                </div>

                                <div class="hematology-unit-info">

                                    <h3>
                                        ${escapeHTML(unit.title)}
                                        <small>
                                            (${escapeHTML(unit.en)})
                                        </small>
                                    </h3>

                                    <p>
                                        ${escapeHTML(unit.subtitle)}
                                    </p>

                                    <div class="unit-progress-line">
                                        <span style="width:${pct}%"></span>
                                    </div>

                                    <small>
                                        ${done ? "مكتملة" : pct ? `${pct}% تقدم` : "ابدأ الوحدة"}
                                    </small>

                                </div>

                                <div class="hematology-unit-status">

                                    ${done
                                        ? '<i class="fa-solid fa-circle-check"></i>'
                                        : '<i class="fa-solid fa-chevron-left"></i>'
                                    }

                                </div>

                            </button>

                        `;

                    }).join("")}

                </div>

            `;

            $$("[data-unit-id]", panel).forEach(card => {

                card.addEventListener("click", () => {
                    openUnit(Number(card.dataset.unitId));
                });

            });

            return;

        }


        /* PRACTICAL */

        if (tab === "practical") {

            panel.innerHTML = `

                <div class="hematology-unit-heading">

                    <h2>
                        <i class="fa-solid fa-flask"></i>
                        التدريب العملي
                    </h2>

                    <span>مهارات مختبرية</span>

                </div>

                <div class="hematology-practical-grid">

                    ${[
                        [
                            "fa-vial",
                            "جمع عينة الدم",
                            "أنواع الأنابيب، اختيار العينة، التعريف الصحيح، ومراعاة العوامل قبل التحليل."
                        ],
                        [
                            "fa-microscope",
                            "فيلم الدم",
                            "تحضير الفيلم، الصبغ، اختيار منطقة القراءة، والتقييم المجهري."
                        ],
                        [
                            "fa-laptop-medical",
                            "CBC Analyzer",
                            "مبدأ الجهاز، histogram، flags، ومراجعة النتائج وفق SOP."
                        ],
                        [
                            "fa-droplet",
                            "Reticulocyte Count",
                            "مفهوم reticulocytes وتقييم استجابة نخاع العظم."
                        ],
                        [
                            "fa-link",
                            "Coagulation Testing",
                            "مبادئ PT، APTT، TT، fibrinogen، ومراجعة جودة العينة."
                        ],
                        [
                            "fa-shield-halved",
                            "Quality & Safety",
                            "السلامة، ضبط الجودة، التوثيق، ومراجعة النتائج غير المتوقعة."
                        ]
                    ].map(x => `

                        <article class="hematology-practical-card">

                            <i class="fa-solid ${x[0]}"></i>

                            <h3>${x[1]}</h3>

                            <p>${x[2]}</p>

                        </article>

                    `).join("")}

                </div>

            `;

            return;

        }


        /* QUIZ */

        if (tab === "exams") {

            panel.innerHTML = `

                <div class="hematology-unit-heading">

                    <h2>
                        <i class="fa-solid fa-clipboard-check"></i>
                        اختبارات علم الدم
                    </h2>

                </div>

                <div class="hematology-exam-card">

                    <div class="exam-icon">
                        <i class="fa-solid fa-brain"></i>
                    </div>

                    <h3>اختبار أساسيات علم الدم</h3>

                    <p>
                        اختبار تجريبي من 5 أسئلة حول الدم،
                        تكوين الخلايا، CBC، والصفائح.
                    </p>

                    <button class="modal-primary" id="startHematologyQuiz">
                        ابدأ الاختبار
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>

                </div>

            `;

            $("#startHematologyQuiz", panel)
                ?.addEventListener("click", startHematologyQuiz);

            return;

        }


        /* REFERENCES */

        if (tab === "references") {

            panel.innerHTML = `

                <div class="hematology-unit-heading">

                    <h2>
                        <i class="fa-solid fa-book-open"></i>
                        المراجع العلمية
                    </h2>

                </div>

                <div class="hematology-reference-list">

                    <article>
                        <i class="fa-solid fa-book"></i>
                        <div>
                            <h3>Hematology Textbooks</h3>
                            <p>
                                المصادر الأساسية في علم الدم،
                                المورفولوجيا، وفحوص الدم.
                            </p>
                        </div>
                    </article>

                    <article>
                        <i class="fa-solid fa-file-medical"></i>
                        <div>
                            <h3>Laboratory Procedures</h3>
                            <p>
                                الإجراءات القياسية للمختبر،
                                SOPs، وضبط الجودة.
                            </p>
                        </div>
                    </article>

                    <article>
                        <i class="fa-solid fa-microscope"></i>
                        <div>
                            <h3>Peripheral Blood Morphology</h3>
                            <p>
                                مصادر تعليمية لتقييم شكل خلايا الدم
                                الطبيعية وغير الطبيعية.
                            </p>
                        </div>
                    </article>

                </div>

            `;

        }

    }


    /* =========================================
       OPEN UNIT
    ========================================= */

    function openUnit(unitId) {

        const unit = hematologyUnits.find(
            item => item.id === unitId
        );

        if (!unit) return;

        const progress = getProgress();

        const unitProgress = progress[unit.id] || {
            completed: false,
            percent: 0
        };

        const note = getStudentNote(`hema-unit-${unit.id}`);

        showModal(`

            <div class="hematology-unit-modal">

                <div class="unit-modal-header">

                    <div class="unit-modal-icon">
                        <i class="fa-solid ${unit.icon}"></i>
                    </div>

                    <div>

                        <span>الوحدة ${unit.id}</span>

                        <h2>${escapeHTML(unit.title)}</h2>

                        <h3>${escapeHTML(unit.en)}</h3>

                    </div>

                </div>

                <p class="unit-modal-subtitle">
                    ${escapeHTML(unit.subtitle)}
                </p>

                <div class="unit-modal-content">

                    ${unit.content.map(section => `

                        <article class="unit-content-block">

                            <h3>
                                <i class="fa-solid fa-circle-info"></i>
                                ${escapeHTML(section.heading)}
                            </h3>

                            <p>
                                ${escapeHTML(section.text)}
                            </p>

                        </article>

                    `).join("")}

                </div>


                <div class="unit-modal-image">

                    <img
                        src="assets/images/hematology/hematology-main.webp"
                        alt="${escapeHTML(unit.title)}"
                    >

                </div>


                <div class="unit-note-section">

                    <h3>
                        <i class="fa-solid fa-pen"></i>
                        ملاحظاتي
                    </h3>

                    <textarea
                        id="unitStudentNote"
                        placeholder="اكتب ملاحظاتك على هذه الوحدة..."
                    >${escapeHTML(note)}</textarea>

                    <button
                        class="secondary-button"
                        id="saveUnitNote"
                    >
                        <i class="fa-solid fa-floppy-disk"></i>
                        حفظ الملاحظة
                    </button>

                </div>


                <div class="unit-modal-actions">

                    <button
                        class="modal-primary"
                        id="completeUnitButton"
                    >
                        <i class="fa-solid fa-check"></i>
                        ${unitProgress.completed
                            ? "إلغاء إكمال الوحدة"
                            : "تحديد الوحدة مكتملة"
                        }
                    </button>

                    <button
                        class="secondary-button"
                        id="toggleUnitFavorite"
                    >
                        <i class="fa-solid fa-star"></i>
                        إضافة للمفضلة
                    </button>

                </div>

            </div>

        `);


        /* SAVE NOTE */

        $("#saveUnitNote", modalContent)?.addEventListener("click", () => {

            const value = $("#unitStudentNote", modalContent)?.value || "";

            saveStudentNote(`hema-unit-${unit.id}`, value);

            const button = $("#saveUnitNote", modalContent);

            if (button) {
                button.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    تم حفظ الملاحظة
                `;
            }

        });


        /* COMPLETE UNIT */

        $("#completeUnitButton", modalContent)?.addEventListener("click", () => {

            const latest = getProgress();

            latest[unit.id] = {

                completed: !latest[unit.id]?.completed,

                percent: !latest[unit.id]?.completed ? 100 : 0,

                date: new Date().toISOString()

            };

            saveProgress(latest);

            closeModal();

            renderHematology();

        });


        /* FAVORITE */

        $("#toggleUnitFavorite", modalContent)?.addEventListener("click", () => {

            toggleFavorite(
                `hema-unit-${unit.id}`,
                unit.title
            );

        });

    }


    /* =========================================
       HEMATOLOGY QUIZ
    ========================================= */

    function startHematologyQuiz() {

        const quiz = [

            {
                q: "ما المكون المسؤول بصورة رئيسية عن نقل الأكسجين؟",
                options: [
                    "Platelets",
                    "Hemoglobin داخل RBCs",
                    "Plasma proteins",
                    "Basophils"
                ],
                answer: 1,
                explain: "الهيموغلوبين داخل كريات الدم الحمراء يرتبط بالأكسجين وينقله."
            },

            {
                q: "أين يحدث تكوين الدم بصورة رئيسية لدى البالغين؟",
                options: [
                    "الكبد فقط",
                    "الطحال فقط",
                    "نخاع العظم",
                    "الغدة الدرقية"
                ],
                answer: 2,
                explain: "نخاع العظم هو الموقع الرئيسي لتكوين الدم لدى البالغين."
            },

            {
                q: "أي مؤشر يعكس متوسط حجم كريات الدم الحمراء؟",
                options: [
                    "MCV",
                    "PT",
                    "MPV فقط",
                    "CRP"
                ],
                answer: 0,
                explain: "MCV يعكس متوسط حجم RBCs."
            },

            {
                q: "ما الوظيفة الأساسية للصفائح في الإرقاء الأولي؟",
                options: [
                    "نقل الأكسجين",
                    "تكوين السدادة الصفائحية",
                    "إنتاج الأجسام المضادة",
                    "إنتاج البيليروبين"
                ],
                answer: 1,
                explain: "الصفائح تلتصق وتتفعّل وتتجمع لتكوين السدادة الأولية."
            },

            {
                q: "أي اختبار يقيس زمن التخثر ضمن مسار يتضمن عوامل المسار الخارجي والمشترك؟",
                options: [
                    "PT",
                    "CBC",
                    "Reticulocyte count",
                    "ESR"
                ],
                answer: 0,
                explain: "PT يقيّم مسار التخثر الخارجي والمشترك وفق الكاشف المستخدم."
            }

        ];

        let index = 0;
        let score = 0;


        function renderQuestion() {

            const item = quiz[index];

            showModal(`

                <div class="quiz-progress">
                    السؤال ${index + 1} من ${quiz.length}
                </div>

                <h2>${escapeHTML(item.q)}</h2>

                <div class="quiz-options">

                    ${item.options.map((option, i) => `

                        <button
                            class="quiz-option"
                            data-answer="${i}"
                        >
                            ${escapeHTML(option)}
                        </button>

                    `).join("")}

                </div>

                <div id="quizFeedback"></div>

                <button
                    class="modal-primary hidden"
                    id="quizNext"
                >
                    ${index === quiz.length - 1
                        ? "عرض النتيجة"
                        : "السؤال التالي"
                    }
                </button>

            `);


            $$(".quiz-option", modalContent).forEach(button => {

                button.addEventListener("click", () => {

                    $$(".quiz-option", modalContent)
                        .forEach(b => b.disabled = true);

                    const selected = Number(button.dataset.answer);

                    if (selected === item.answer) {

                        score++;

                        button.classList.add("correct");

                    } else {

                        button.classList.add("incorrect");

                        $(
                            `.quiz-option[data-answer="${item.answer}"]`,
                            modalContent
                        )?.classList.add("correct");

                    }

                    $("#quizFeedback", modalContent).innerHTML = `

                        <p class="quiz-explanation">
                            ${escapeHTML(item.explain)}
                        </p>

                    `;

                    $("#quizNext", modalContent)
                        ?.classList.remove("hidden");

                });

            });


            $("#quizNext", modalContent)?.addEventListener("click", () => {

                index++;

                if (index < quiz.length) {

                    renderQuestion();

                } else {

                    showModal(`

                        <div class="modal-icon">
                            <i class="fa-solid fa-trophy"></i>
                        </div>

                        <h2>نتيجة الاختبار</h2>

                        <p class="quiz-result-score">
                            ${score} / ${quiz.length}
                        </p>

                        <p>
                            أجبت بصورة صحيحة على
                            ${score} من ${quiz.length} أسئلة.
                        </p>

                        <button class="modal-primary" id="modalOkay">
                            إنهاء
                        </button>

                    `);

                }

            });

        }

        renderQuestion();

    }


    /* =========================================
       STUDENT NOTES
    ========================================= */

    function getStudentNote(key) {

        try {

            return JSON.parse(
                localStorage.getItem(notesKey) || "{}"
            )[key] || "";

        } catch {

            return "";

        }

    }

    function saveStudentNote(key, value) {

        let notes = {};

        try {
            notes = JSON.parse(localStorage.getItem(notesKey) || "{}");
        } catch {}

        notes[key] = value;

        localStorage.setItem(notesKey, JSON.stringify(notes));

    }


    /* =========================================
       FAVORITES
    ========================================= */

    function getFavorites() {

        try {
            return JSON.parse(localStorage.getItem(favoritesKey) || "[]");
        } catch {
            return [];
        }

    }

    function toggleFavorite(id, title) {

        let list = getFavorites();

        const exists = list.some(item => item.id === id);

        if (exists) {

            list = list.filter(item => item.id !== id);

        } else {

            list.push({
                id,
                title
            });

        }

        localStorage.setItem(
            favoritesKey,
            JSON.stringify(list)
        );

        showModal(`

            <div class="modal-icon">
                <i class="fa-solid fa-star"></i>
            </div>

            <h2>
                ${exists
                    ? "تمت إزالة العنصر من المفضلة"
                    : "تمت الإضافة إلى المفضلة"
                }
            </h2>

            <p>${escapeHTML(title)}</p>

            <button class="modal-primary" id="modalOkay">
                حسناً
            </button>

        `);

    }


    /* =========================================
       NAVIGATION EVENTS
    ========================================= */

    $$("[data-section]").forEach(button => {

        button.addEventListener("click", () => {

            const sectionName = button.dataset.section;

            if (sectionName === "home") {
                goHome();
            } else {
                navigateToSection(sectionName);
            }

        });

    });

    backHomeButton?.addEventListener("click", goHome);


    /* =========================================
       SPECIALTY CARDS
    ========================================= */

    $$("[data-specialty]").forEach(card => {

        card.addEventListener("click", () => {

            const specialty = card.dataset.specialty;

            if (specialty?.toLowerCase() === "hematology") {

                openHematology();

                return;

            }

            showModal(`

                <div class="modal-icon">
                    <i class="fa-solid fa-microscope"></i>
                </div>

                <h2>${escapeHTML(specialty)}</h2>

                <p>
                    سيتم فتح المحتوى الخاص بتخصص
                    ${escapeHTML(specialty)}
                    عند تطوير هذا القسم.
                </p>

                <button class="modal-primary" id="modalOkay">
                    إغلاق
                </button>

            `);

        });

    });


    /* =========================================
       THEME
    ========================================= */

    const themeButton = $("#themeButton");

    themeButton?.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const icon = themeButton.querySelector("i");

        if (icon) {

            icon.className =
                document.body.classList.contains("light-theme")
                    ? "fa-solid fa-sun"
                    : "fa-solid fa-moon";

        }

        localStorage.setItem(
            "medlabTheme",
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark"
        );

    });


    if (localStorage.getItem("medlabTheme") === "light") {

        document.body.classList.add("light-theme");

        const icon = themeButton?.querySelector("i");

        if (icon) {
            icon.className = "fa-solid fa-sun";
        }

    }


    /* =========================================
       SEARCH
    ========================================= */

    const globalSearch = $("#globalSearch");

    globalSearch?.addEventListener("input", () => {

        const value = globalSearch.value.trim().toLowerCase();

        $$(".specialty-card").forEach(card => {

            const specialty = (
                card.dataset.specialty || ""
            ).toLowerCase();

            card.style.display =
                !value || specialty.includes(value)
                    ? ""
                    : "none";

        });

        if (
            value &&
            /hematology|علم الدم|blood|rbc|wbc/.test(value)
        ) {

            const hemaCard = $(
                "[data-specialty='Hematology']"
            );

            if (hemaCard) {
                hemaCard.style.display = "";
            }

        }

    });


    /* =========================================
       NOTIFICATIONS
    ========================================= */

    $("#notificationButton")?.addEventListener("click", () => {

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
       PROFILE / LOGOUT
    ========================================= */

    $("#profileMenuButton")?.addEventListener("click", () => {

        showModal(`

            <div class="modal-icon">
                <i class="fa-solid fa-user"></i>
            </div>

            <h2>حساب الطالب</h2>

            <p>
                ${escapeHTML(
                    profileName?.textContent || "طالب الأكاديمية"
                )}
            </p>

            <button class="modal-primary" id="logoutButton">
                تسجيل الخروج
            </button>

        `);

        $("#logoutButton", modalContent)?.addEventListener("click", () => {

            closeModal();

            dashboardPage?.classList.add("hidden");
            loginPage?.classList.remove("hidden");

            document.body.classList.remove("dashboard-active");

            if (passwordInput) {
                passwordInput.value = "";
            }

        });

    });


    /* =========================================
       LANGUAGE
    ========================================= */

    $("#languageButton")?.addEventListener("click", () => {

        showModal(`

            <div class="modal-icon">
                <i class="fa-solid fa-globe"></i>
            </div>

            <h2>اللغة</h2>

            <p>
                اللغة العربية هي اللغة الحالية للمنصة.
            </p>

            <button class="modal-primary" id="modalOkay">
                إغلاق
            </button>

        `);

    });


    /* =========================================
       MOBILE SIDEBAR
    ========================================= */

    const overlay = $(
        "#sidebarOverlay, .sidebar-overlay, .menu-overlay"
    );

    function openMobileSidebar() {

        sidebar?.classList.add("active", "open");

        document.body.classList.add("menu-open");

        overlay?.classList.add("active");

    }

    function closeMobileSidebar() {

        if (window.innerWidth > 768) return;

        sidebar?.classList.remove("active", "open");

        document.body.classList.remove("menu-open");

        overlay?.classList.remove("active");

    }

    sidebarToggle?.addEventListener("click", event => {

        if (window.innerWidth <= 768) {

            event.stopPropagation();

            const open =
                sidebar?.classList.contains("active") ||
                sidebar?.classList.contains("open");

            open
                ? closeMobileSidebar()
                : openMobileSidebar();

        }

    });

    overlay?.addEventListener(
        "click",
        closeMobileSidebar
    );

    document.addEventListener("click", event => {

        if (
            window.innerWidth > 768 ||
            !(
                sidebar?.classList.contains("active") ||
                sidebar?.classList.contains("open")
            )
        ) {
            return;
        }

        if (
            !sidebar?.contains(event.target) &&
            !sidebarToggle?.contains(event.target)
        ) {
            closeMobileSidebar();
        }

    });

    sidebar?.querySelectorAll("a,button,.nav-item")
        .forEach(item => {

            item.addEventListener(
                "click",
                closeMobileSidebar
            );

        });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileSidebar();
        }

    });


    /* =========================================
       SMALL HELPER
    ========================================= */

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>'"]/g,
            char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "'": "&#39;",
                '"': "&quot;"
            }[char])
        );

    }

});
