// Executive Page for CEO, Managers, Leaders

function initializeExecutivePage() {
    const container = document.getElementById('executiveContainer');
    const lang = currentLang || 'darija';
    const priceSession = window.CurrencySystem.getPrice('sessionExecutive');
    const priceProgram = window.CurrencySystem.getPrice('programExecutive');
    
    container.innerHTML = `
        <div class="executive-wrapper">
            <div class="container">
                <!-- Hero Section -->
                <div class="executive-hero">
                    <h1 class="executive-title">${getExecutiveText('title', lang)}</h1>
                    <p class="executive-subtitle">${getExecutiveText('subtitle', lang)}</p>
                </div>
                
                <!-- Features Grid -->
                <div class="executive-features">
                    <div class="exec-feature">
                        <i class="fas fa-brain"></i>
                        <h3>${getExecutiveText('leadership', lang)}</h3>
                        <p>${getExecutiveText('leadership_desc', lang)}</p>
                    </div>
                    <div class="exec-feature">
                        <i class="fas fa-chart-line"></i>
                        <h3>${getExecutiveText('performance', lang)}</h3>
                        <p>${getExecutiveText('performance_desc', lang)}</p>
                    </div>
                    <div class="exec-feature">
                        <i class="fas fa-comments"></i>
                        <h3>${getExecutiveText('communication', lang)}</h3>
                        <p>${getExecutiveText('communication_desc', lang)}</p>
                    </div>
                    <div class="exec-feature">
                        <i class="fas fa-balance-scale"></i>
                        <h3>${getExecutiveText('decisions', lang)}</h3>
                        <p>${getExecutiveText('decisions_desc', lang)}</p>
                    </div>
                </div>
                
                <!-- Offers -->
                <div class="executive-offers">
                    <h2 class="section-title">${getExecutiveText('offers_title', lang)}</h2>
                    
                    <div class="exec-offers-grid">
                        <div class="exec-offer-card">
                            <h3>💼 ${getExecutiveText('session_title', lang)}</h3>
                            <div class="exec-price">${priceSession.formatted}</div>
                            <p class="exec-duration">90 ${getExecutiveText('minutes', lang)}</p>
                            <ul class="exec-includes">
                                <li>${getExecutiveText('session_feat1', lang)}</li>
                                <li>${getExecutiveText('session_feat2', lang)}</li>
                                <li>${getExecutiveText('session_feat3', lang)}</li>
                                <li>${getExecutiveText('session_feat4', lang)}</li>
                            </ul>
                            <button class="btn btn-premium" onclick="bookExecutiveSession()">
                                ${getExecutiveText('book_now', lang)}
                            </button>
                        </div>
                        
                        <div class="exec-offer-card premium">
                            <div class="exec-badge">${getExecutiveText('best_value', lang)}</div>
                            <h3>🚀 ${getExecutiveText('program_title', lang)}</h3>
                            <div class="exec-price">${priceProgram.formatted}</div>
                            <p class="exec-duration">3 ${getExecutiveText('months', lang)}</p>
                            <ul class="exec-includes">
                                <li>${getExecutiveText('program_feat1', lang)}</li>
                                <li>${getExecutiveText('program_feat2', lang)}</li>
                                <li>${getExecutiveText('program_feat3', lang)}</li>
                                <li>${getExecutiveText('program_feat4', lang)}</li>
                                <li>${getExecutiveText('program_feat5', lang)}</li>
                                <li>${getExecutiveText('program_feat6', lang)}</li>
                            </ul>
                            <button class="btn btn-gold" onclick="bookExecutiveProgram()">
                                ${getExecutiveText('discover', lang)}
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Testimonials -->
                <div class="executive-testimonials">
                    <h2 class="section-title">${getExecutiveText('testimonials_title', lang)}</h2>
                    <div class="testimonials-grid">
                        <div class="testimonial-card">
                            <p class="testimonial-text">"${getExecutiveText('testimonial1_text', lang)}"</p>
                            <p class="testimonial-author">- ${getExecutiveText('testimonial1_author', lang)}</p>
                        </div>
                        <div class="testimonial-card">
                            <p class="testimonial-text">"${getExecutiveText('testimonial2_text', lang)}"</p>
                            <p class="testimonial-author">- ${getExecutiveText('testimonial2_author', lang)}</p>
                        </div>
                    </div>
                </div>
                
                <!-- CTA -->
                <div class="executive-cta">
                    <h2>${getExecutiveText('cta_title', lang)}</h2>
                    <p>${getExecutiveText('cta_desc', lang)}</p>
                    <button class="btn btn-gold btn-large" onclick="startExecutiveQCM()">
                        ${getExecutiveText('start_evaluation', lang)}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Book executive session
function bookExecutiveSession() {
    showQuickBooking();
}

// Book executive program
function bookExecutiveProgram() {
    alert(getExecutiveText('contact_us', currentLang));
}

// Start executive QCM
function startExecutiveQCM() {
    // For now, redirect to regular QCM
    // In production, create a specialized executive QCM
    startQCM();
}

// Get executive text
function getExecutiveText(key, lang) {
    const texts = {
        title: {
            fr: "Accompagnement Executive",
            ar: "مرافقة تنفيذية",
            darija: "مرافقة تنفيذية",
            en: "Executive Coaching"
        },
        subtitle: {
            fr: "Pour CEO, Managers et Leaders qui veulent exceller",
            ar: "للرؤساء التنفيذيين والمديرين والقادة الذين يريدون التميز",
            darija: "للمديرين و القادة اللي بغاو يتميزو",
            en: "For CEOs, Managers and Leaders who want to excel"
        },
        leadership: {
            fr: "Leadership d'Impact",
            ar: "القيادة المؤثرة",
            darija: "القيادة المؤثرة",
            en: "Impact Leadership"
        },
        leadership_desc: {
            fr: "Développez votre présence et influence",
            ar: "طور حضورك وتأثيرك",
            darija: "طور الحضور و التأثير ديالك",
            en: "Develop your presence and influence"
        },
        performance: {
            fr: "Haute Performance",
            ar: "الأداء العالي",
            darija: "الأداء العالي",
            en: "High Performance"
        },
        performance_desc: {
            fr: "Gérez le stress et maintenez l'excellence",
            ar: "إدارة الإجهاد والحفاظ على التميز",
            darija: "دير الضغط و حافظ على التميز",
            en: "Manage stress and maintain excellence"
        },
        communication: {
            fr: "Communication Stratégique",
            ar: "التواصل الاستراتيجي",
            darija: "التواصل الاستراتيجي",
            en: "Strategic Communication"
        },
        communication_desc: {
            fr: "Négociez et persuadez avec impact",
            ar: "تفاوض وأقنع بتأثير",
            darija: "فاوض و اقنع بتأثير",
            en: "Negotiate and persuade with impact"
        },
        decisions: {
            fr: "Décisions Stratégiques",
            ar: "القرارات الاستراتيجية",
            darija: "القرارات الاستراتيجية",
            en: "Strategic Decisions"
        },
        decisions_desc: {
            fr: "Prenez des décisions claires sous pression",
            ar: "اتخذ قرارات واضحة تحت الضغط",
            darija: "خود قرارات واضحة تحت الضغط",
            en: "Make clear decisions under pressure"
        },
        session_title: {
            fr: "Séance Executive",
            ar: "جلسة تنفيذية",
            darija: "سيونس تنفيذية",
            en: "Executive Session"
        },
        program_title: {
            fr: "Programme Executive Mastery",
            ar: "برنامج الإتقان التنفيذي",
            darija: "برنامج الإتقان التنفيذي",
            en: "Executive Mastery Program"
        },
        minutes: {
            fr: "minutes",
            ar: "دقيقة",
            darija: "دقيقة",
            en: "minutes"
        },
        months: {
            fr: "mois",
            ar: "أشهر",
            darija: "شهور",
            en: "months"
        },
        session_feat1: {
            fr: "90 min intensive",
            ar: "90 دقيقة مكثفة",
            darija: "90 دقيقة مكثفة",
            en: "90 min intensive"
        },
        program_feat1: {
            fr: "10 séances executive (90 min)",
            ar: "10 جلسات تنفيذية (90 دقيقة)",
            darija: "10 سيونسات تنفيذية (90 دقيقة)",
            en: "10 executive sessions (90 min)"
        },
        book_now: {
            fr: "Réserver maintenant",
            ar: "احجز الآن",
            darija: "احجز دابا",
            en: "Book now"
        },
        discover: {
            fr: "Découvrir le programme",
            ar: "اكتشف البرنامج",
            darija: "اكتشف البرنامج",
            en: "Discover the program"
        },
        contact_us: {
            fr: "Pour le programme Executive, contactez-nous directement.",
            ar: "للبرنامج التنفيذي، اتصل بنا مباشرة.",
            darija: "للبرنامج التنفيذي، اتصل بينا مباشرة.",
            en: "For the Executive program, contact us directly."
        }
        // Add more translations as needed
    };
    
    return texts[key]?.[lang] || key;
}

// Export
window.initializeExecutivePage = initializeExecutivePage;
window.bookExecutiveSession = bookExecutiveSession;
window.bookExecutiveProgram = bookExecutiveProgram;
window.startExecutiveQCM = startExecutiveQCM;
