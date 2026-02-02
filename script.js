/**
 * Ahmed Tamish Portfolio - Refined JavaScript
 * Design Pattern: Module Pattern (Encapsulation)
 */

const PortfolioManager = (() => {
    // --- State Management ---
    const state = {
        lang: 'ar',
        translations: {
            ar: {
                "nav-home": "الرئيسية",
                "nav-about": "عني",
                "nav-services": "خدماتي",
                "nav-contact": "اتصل بي",
                "hero-title": "أهلاً، أنا <span class='hero__accent'>م/ أحمد طامش</span>",
                "hero-subtitle": "خبير نظم وتقنية معلومات",
                "hero-desc": "أبتكر حلولاً رقمية متكاملة، من تطبيقات الويب الحديثة إلى أنظمة الموبايل باستخدام Flutter، مع رؤية برمجية تركز على الجودة.",
                "hero-btn": "ابدأ التعاون الآن",
                "about-title": "المسيرة المهنية",
                "about-text": "أخصائي نظم معلومات وتقنية معلومات (IT). شغوف بتحويل الأفكار المعقدة إلى أنظمة بسيطة وفعالة. متخصص في هندسة البرمجيات وتحليل البيانات وبناء التطبيقات المتقاطعة بأنظمة حديثة وعالمية.",
                "skills-title": "القدرات التقنية",
                "skill-1": "هندسة الويب",
                "skill-2": "تطبيقات Flutter",
                "skill-3": "معمارية البيانات",
                "skill-4": "تحليل الأنظمة",
                "services-title": "ماذا أقدم؟",
                "service-1": "مشاريع التخرج",
                "service-1-desc": "دعم أكاديمي وتقني شامل لمشاريع التخرج وفق أعلى المعايير.",
                "service-2": "تطوير الويب",
                "service-2-desc": "بناء منصات متفاعلة تضمن أفضل تجربة مستخدم.",
                "service-3": "نظم Flutter",
                "service-3-desc": "تطبيقات موبايل احترافية لنظامي iOS و Android.",
                "service-4": "حلول Desktop",
                "service-4-desc": "برمجيات سطح مكتب قوية لإدارة العمليات.",
                "service-5": "الأنظمة المؤسسية",
                "service-5-desc": "تصميم بنية تحتية برمجية للشركات الكبيرة.",
                "service-6": "الاستشارات",
                "service-6-desc": "تحليل المشكلات التقنية وتقديم حلول استراتيجية.",
                "contact-title": "لنتواصل",
                "contact-desc": "جاهز لتحويل رؤيتك إلى واقع رقمي."
            },
            en: {
                "nav-home": "Home",
                "nav-about": "About",
                "nav-services": "Services",
                "nav-contact": "Contact",
                "hero-title": "Hi, I'm <span class='hero__accent'>Eng. Ahmed Tamish</span>",
                "hero-subtitle": "IT & Systems Specialist",
                "hero-desc": "Architecting complete digital solutions, from modern web platforms to cross-platform mobile apps with Flutter.",
                "hero-btn": "Let's Collaborate",
                "about-title": "Professional Path",
                "about-text": "Information Systems & IT Specialist. Passionate about turning complex ideas into simple, efficient systems. Specialized in software engineering, data analysis, and cross-platform app development.",
                "skills-title": "Technical Expertise",
                "skill-1": "Web Engineering",
                "skill-2": "Flutter Development",
                "skill-3": "Data Architecture",
                "skill-4": "Systems Analysis",
                "services-title": "Services",
                "service-1": "Graduation Projects",
                "service-1-desc": "Comprehensive academic and technical support for graduation projects.",
                "service-2": "Web Architecture",
                "service-2-desc": "Building responsive platforms with superior UI/UX.",
                "service-3": "Flutter Systems",
                "service-3-desc": "Professional mobile apps for both iOS and Android.",
                "service-4": "Desktop Solutions",
                "service-4-desc": "Robust desktop software for operational management.",
                "service-5": "Enterprise ERP",
                "service-5-desc": "Designing software infrastructure for large organizations.",
                "service-6": "Consulting",
                "service-6-desc": "Analyzing technical challenges and providing strategic fixes.",
                "contact-title": "Contact Me",
                "contact-desc": "Ready to turn your vision into a digital reality."
            }
        }
    };

    // --- Core Logic ---
    const updateUI = () => {
        const dictionary = state.translations[state.lang];

        // Update text content for elements with data-key
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (dictionary[key]) {
                el.innerHTML = dictionary[key];
            }
        });

        // Update Document Direction
        document.body.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
        document.body.className = state.lang === 'ar' ? 'rtl' : 'ltr';

        // Update Button Label
        const langBtn = document.querySelector('.navbar__lang-btn');
        if (langBtn) {
            langBtn.textContent = state.lang === 'ar' ? 'English' : 'العربية';
        }
    };

    const handleScroll = () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 60) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };

    const initReveal = () => {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    };

    // --- Public API ---
    return {
        init: () => {
            window.addEventListener('scroll', handleScroll);
            initReveal();
            updateUI();
        },
        toggleLanguage: () => {
            state.lang = state.lang === 'ar' ? 'en' : 'ar';
            updateUI();
        }
    };
})();

// Initialize on Load
document.addEventListener('DOMContentLoaded', PortfolioManager.init);
window.toggleLanguage = PortfolioManager.toggleLanguage;
