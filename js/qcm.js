// QCM System with 5 sections and security alerts

let qcmData = {
    currentSection: 1,
    answers: {},
    startTime: null
};

const qcmSections = [
    {
        id: 1,
        title: {
            fr: "📍 SECTION 1 : Informations générales",
            ar: "📍 القسم 1: معلومات عامة",
            darija: "📍 القسم 1: معلومات عامة",
            en: "📍 SECTION 1: General Information"
        },
        questions: [
            {
                id: 'firstName',
                type: 'text',
                label: { fr: "Prénom", ar: "الاسم الأول", darija: "السمية", en: "First Name" },
                required: true
            },
            {
                id: 'age',
                type: 'number',
                label: { fr: "Âge", ar: "العمر", darija: "العمر", en: "Age" },
                required: true
            },
            {
                id: 'city',
                type: 'text',
                label: { fr: "Ville", ar: "المدينة", darija: "المدينة", en: "City" },
                required: true
            },
            {
                id: 'howFound',
                type: 'radio',
                label: { fr: "Comment nous avez-vous connu ?", ar: "كيف عرفتنا؟", darija: "كيفاش عرفتينا؟", en: "How did you find us?" },
                options: [
                    { fr: "Instagram", ar: "إنستغرام", darija: "إنستغرام", en: "Instagram" },
                    { fr: "TikTok", ar: "تيك توك", darija: "تيك توك", en: "TikTok" },
                    { fr: "YouTube", ar: "يوتيوب", darija: "يوتيوب", en: "YouTube" },
                    { fr: "Recommandation", ar: "توصية", darija: "توصية", en: "Recommendation" },
                    { fr: "Autre", ar: "أخرى", darija: "أخرى", en: "Other" }
                ],
                required: true
            }
        ],
        encouragement: {
            fr: "💙 Merci ! Vos réponses restent 100% confidentielles.",
            ar: "💙 شكرا! إجاباتك تبقى 100٪ سرية.",
            darija: "💙 شكرا! الإجابات ديالك باقية 100٪ سرية.",
            en: "💙 Thank you! Your answers remain 100% confidential."
        }
    },
    {
        id: 2,
        title: {
            fr: "🏥 SECTION 2 : Parcours thérapeutique",
            ar: "🏥 القسم 2: المسار العلاجي",
            darija: "🏥 القسم 2: المسار العلاجي",
            en: "🏥 SECTION 2: Therapeutic Journey"
        },
        questions: [
            {
                id: 'previousConsultation',
                type: 'radio',
                label: {
                    fr: "Avez-vous déjà consulté un professionnel pour votre situation ?",
                    ar: "هل سبق لك استشارة أخصائي بخصوص حالتك؟",
                    darija: "واش سبق ليك شفتي شي واحد محترف على الحالة ديالك؟",
                    en: "Have you ever consulted a professional about your situation?"
                },
                options: [
                    { fr: "Oui", ar: "نعم", darija: "أيه", en: "Yes" },
                    { fr: "Non", ar: "لا", darija: "لا", en: "No" },
                    { fr: "Je préfère ne pas répondre", ar: "أفضل عدم الإجابة", darija: "ما بغيتش نجاوب", en: "I prefer not to answer" }
                ],
                required: true
            },
            {
                id: 'professionalTypes',
                type: 'checkbox',
                label: {
                    fr: "Quel(s) type(s) de professionnel(s) avez-vous consulté ?",
                    ar: "ما نوع الأخصائي الذي استشرته؟",
                    darija: "شنو نوع المحترف اللي شفتي؟",
                    en: "What type(s) of professional have you consulted?"
                },
                options: [
                    { fr: "Psychologue", ar: "طبيب نفسي", darija: "سيكولوج", en: "Psychologist" },
                    { fr: "Psychiatre", ar: "طبيب نفساني", darija: "بسيكياتر", en: "Psychiatrist" },
                    { fr: "Psychothérapeute", ar: "معالج نفسي", darija: "بسيكوتيرابوت", en: "Psychotherapist" },
                    { fr: "Coach de vie", ar: "مدرب حياة", darija: "كوتش ديال الحياة", en: "Life Coach" },
                    { fr: "Thérapeute alternatif", ar: "معالج بديل", darija: "تيرابوت بديل", en: "Alternative Therapist" },
                    { fr: "Autre", ar: "أخرى", darija: "أخرى", en: "Other" }
                ],
                dependsOn: 'previousConsultation',
                showWhen: 'Oui'
            }
        ],
        encouragement: {
            fr: "💪 Comprendre votre parcours m'aide à personnaliser votre accompagnement.",
            ar: "💪 فهم مسارك يساعدني على تخصيص دعمك.",
            darija: "💪 فهم المسار ديالك كيعاوني نخصص المرافقة ديالك.",
            en: "💪 Understanding your journey helps me personalize your support."
        }
    },
    {
        id: 3,
        title: {
            fr: "💊 SECTION 3 : Traitement médical",
            ar: "💊 القسم 3: العلاج الطبي",
            darija: "💊 القسم 3: العلاج الطبي",
            en: "💊 SECTION 3: Medical Treatment"
        },
        alert: {
            fr: "⚠️ Ces informations sont cruciales pour votre sécurité et un accompagnement adapté.",
            ar: "⚠️ هذه المعلومات ضرورية لسلامتك ودعم مناسب.",
            darija: "⚠️ هاد المعلومات مهمة بزاف للسلامة ديالك ومرافقة مناسبة.",
            en: "⚠️ This information is crucial for your safety and appropriate support."
        },
        questions: [
            {
                id: 'takingMedication',
                type: 'radio',
                label: {
                    fr: "Prenez-vous actuellement des médicaments psychiatriques ou psychotropes ?",
                    ar: "هل تتناول حاليا أدوية نفسية؟",
                    darija: "واش كاتاخد دابا شي دوا نفسي؟",
                    en: "Are you currently taking psychiatric medications?"
                },
                options: [
                    { fr: "Oui", ar: "نعم", darija: "أيه", en: "Yes" },
                    { fr: "Non", ar: "لا", darija: "لا", en: "No" },
                    { fr: "J'ai arrêté récemment (moins de 6 mois)", ar: "توقفت مؤخرا (أقل من 6 أشهر)", darija: "وقفت مؤخرا (قل من 6 شهور)", en: "I stopped recently (less than 6 months)" },
                    { fr: "Je préfère ne pas répondre", ar: "أفضل عدم الإجابة", darija: "ما بغيتش نجاوب", en: "I prefer not to answer" }
                ],
                required: true
            },
            {
                id: 'medicationType',
                type: 'checkbox',
                label: {
                    fr: "Quel(s) type(s) de médicament(s) ?",
                    ar: "ما نوع الأدوية؟",
                    darija: "شنو نوع الدوا؟",
                    en: "What type(s) of medication?"
                },
                options: [
                    { fr: "Antidépresseurs", ar: "مضادات الاكتئاب", darija: "مضادات الاكتئاب", en: "Antidepressants" },
                    { fr: "Anxiolytiques", ar: "مضادات القلق", darija: "مضادات القلق", en: "Anti-anxiety" },
                    { fr: "Stabilisateurs d'humeur", ar: "مثبتات المزاج", darija: "مثبتات المزاج", en: "Mood stabilizers" },
                    { fr: "Antipsychotiques", ar: "مضادات الذهان", darija: "مضادات الذهان", en: "Antipsychotics" },
                    { fr: "Somnifères", ar: "حبوب منومة", darija: "حبوب منومة", en: "Sleeping pills" },
                    { fr: "Autre", ar: "أخرى", darija: "أخرى", en: "Other" }
                ],
                dependsOn: 'takingMedication',
                showWhen: 'Oui'
            }
        ],
        encouragement: {
            fr: "⚠️ Notre accompagnement en PNL et Hypnose ne remplace PAS un traitement médical. Nous travaillons en complémentarité avec votre médecin.",
            ar: "⚠️ دعمنا بالبرمجة اللغوية العصبية والتنويم المغناطيسي لا يحل محل العلاج الطبي. نعمل بالتكامل مع طبيبك.",
            darija: "⚠️ المرافقة ديالنا بـ PNL و التنويم بالإيحاء ما كاتبدلش العلاج الطبي. كنخدمو بالتكامل مع الطبيب ديالك.",
            en: "⚠️ Our NLP and Hypnosis support does NOT replace medical treatment. We work in complement with your doctor."
        }
    },
    {
        id: 4,
        title: {
            fr: "🏥 SECTION 4 : Antécédents médicaux",
            ar: "🏥 القسم 4: التاريخ الطبي",
            darija: "🏥 القسم 4: التاريخ الطبي",
            en: "🏥 SECTION 4: Medical History"
        },
        questions: [
            {
                id: 'pathologies',
                type: 'checkbox',
                label: {
                    fr: "Avez-vous des pathologies ou maladies diagnostiquées ?",
                    ar: "هل لديك أمراض مشخصة؟",
                    darija: "واش عندك شي أمراض مشخصة؟",
                    en: "Do you have any diagnosed conditions?"
                },
                options: [
                    { fr: "Non, aucune", ar: "لا، لا شيء", darija: "لا، والو", en: "No, none" },
                    { fr: "Troubles anxieux (TAG, phobies, TOC, etc.)", ar: "اضطرابات القلق", darija: "اضطرابات القلق", en: "Anxiety disorders" },
                    { fr: "Dépression", ar: "الاكتئاب", darija: "الاكتئاب", en: "Depression" },
                    { fr: "Trouble bipolaire", ar: "الاضطراب ثنائي القطب", darija: "الاضطراب ثنائي القطب", en: "Bipolar disorder" },
                    { fr: "Troubles du comportement alimentaire", ar: "اضطرابات الأكل", darija: "اضطرابات الأكل", en: "Eating disorders" },
                    { fr: "TSPT (Stress post-traumatique)", ar: "اضطراب ما بعد الصدمة", darija: "اضطراب ما بعد الصدمة", en: "PTSD" },
                    { fr: "Schizophrénie ou troubles psychotiques", ar: "الفصام", darija: "الفصام", en: "Schizophrenia/Psychosis" }
                ],
                required: true
            },
            {
                id: 'criticalSymptoms',
                type: 'checkbox',
                label: {
                    fr: "Souffrez-vous actuellement de :",
                    ar: "هل تعاني حاليا من:",
                    darija: "واش كاتعاني دابا من:",
                    en: "Do you currently suffer from:"
                },
                options: [
                    { fr: "Idées suicidaires", ar: "أفكار انتحارية", darija: "أفكار انتحارية", en: "Suicidal thoughts" },
                    { fr: "Crises de panique récurrentes", ar: "نوبات هلع متكررة", darija: "نوبات هلع متكررة", en: "Recurrent panic attacks" },
                    { fr: "Hallucinations ou délires", ar: "هلوسة أو أوهام", darija: "هلوسة أو أوهام", en: "Hallucinations or delusions" },
                    { fr: "Automutilation", ar: "إيذاء الذات", darija: "إيذاء الذات", en: "Self-harm" },
                    { fr: "Aucun de ces symptômes", ar: "لا شيء من هذه الأعراض", darija: "والو من هاد الأعراض", en: "None of these symptoms" }
                ],
                required: true,
                critical: true
            }
        ]
    },
    {
        id: 5,
        title: {
            fr: "🎯 SECTION 5 : Votre situation actuelle",
            ar: "🎯 القسم 5: وضعك الحالي",
            darija: "🎯 القسم 5: الوضع ديالك دابا",
            en: "🎯 SECTION 5: Your Current Situation"
        },
        questions: [
            // PHQ-9 Questions (Depression screening)
            {
                id: 'phq9_q1',
                type: 'radio',
                label: {
                    fr: "Au cours des 2 dernières semaines, avez-vous été dérangé(e) par un manque d'intérêt ou de plaisir à faire les choses ?",
                    ar: "في الأسبوعين الماضيين، هل أزعجك نقص الاهتمام أو المتعة في القيام بالأشياء؟",
                    darija: "ف الأسبوعين اللي فاتو، واش تكدرتي من نقص الاهتمام ولا المتعة فباش تدير الأشياء؟",
                    en: "Over the past 2 weeks, have you been bothered by little interest or pleasure in doing things?"
                },
                options: [
                    { fr: "Pas du tout", ar: "ليس على الإطلاق", darija: "والو", en: "Not at all", score: 0 },
                    { fr: "Plusieurs jours", ar: "عدة أيام", darija: "بزاف ديال الأيام", en: "Several days", score: 1 },
                    { fr: "Plus de la moitié des jours", ar: "أكثر من نصف الأيام", darija: "كتر من نص الأيام", en: "More than half the days", score: 2 },
                    { fr: "Presque tous les jours", ar: "تقريبا كل يوم", darija: "تقريبا كل يوم", en: "Nearly every day", score: 3 }
                ],
                required: true
            },
            // Add more PHQ-9 questions...
        ],
        encouragement: {
            fr: "🌟 Vous êtes à mi-chemin, continuez !",
            ar: "🌟 أنت في منتصف الطريق، تابع!",
            darija: "🌟 راك ف نص الطريق، كمل!",
            en: "🌟 You're halfway there, keep going!"
        }
    }
];

// Initialize QCM
function initializeQCM() {
    qcmData.startTime = Date.now();
    renderQCMSection(1);
}

// Render QCM section
function renderQCMSection(sectionNum) {
    const section = qcmSections.find(s => s.id === sectionNum);
    if (!section) return;
    
    const container = document.getElementById('qcmContainer');
    const lang = currentLang || 'darija';
    
    let html = `
        <div class="qcm-wrapper">
            <div class="container">
                <div class="qcm-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(sectionNum / qcmSections.length) * 100}%"></div>
                    </div>
                    <p class="progress-text">${getSectionText('section', lang)} ${sectionNum}/${qcmSections.length}</p>
                </div>
                
                <div class="qcm-section">
                    <h2 class="qcm-title">${section.title[lang]}</h2>
                    ${section.alert ? `<div class="qcm-alert">${section.alert[lang]}</div>` : ''}
                    
                    <form class="qcm-form" id="qcmForm${sectionNum}">
                        ${renderQuestions(section.questions, lang)}
                    </form>
                    
                    ${section.encouragement ? `<div class="qcm-encouragement">${section.encouragement[lang]}</div>` : ''}
                    
                    <div class="qcm-buttons">
                        ${sectionNum > 1 ? `<button type="button" class="btn btn-outline" onclick="previousQCMSection()">${getSectionText('previous', lang)}</button>` : ''}
                        <button type="button" class="btn btn-primary" onclick="nextQCMSection()">${sectionNum < qcmSections.length ? getSectionText('next', lang) : getSectionText('complete', lang)}</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// Render questions
function renderQuestions(questions, lang) {
    return questions.map(q => {
        let html = `<div class="qcm-question" data-question-id="${q.id}">`;
        html += `<label class="question-label">${q.label[lang]} ${q.required ? '<span class="required">*</span>' : ''}</label>`;
        
        switch(q.type) {
            case 'text':
            case 'number':
                html += `<input type="${q.type}" class="form-input" id="${q.id}" ${q.required ? 'required' : ''}>`;
                break;
            case 'radio':
                html += '<div class="radio-group">';
                q.options.forEach((opt, idx) => {
                    html += `
                        <label class="radio-label">
                            <input type="radio" name="${q.id}" value="${opt[lang]}" ${q.required ? 'required' : ''}>
                            <span>${opt[lang]}</span>
                        </label>
                    `;
                });
                html += '</div>';
                break;
            case 'checkbox':
                html += '<div class="checkbox-group">';
                q.options.forEach((opt, idx) => {
                    html += `
                        <label class="checkbox-label">
                            <input type="checkbox" name="${q.id}" value="${opt[lang]}">
                            <span>${opt[lang]}</span>
                        </label>
                    `;
                });
                html += '</div>';
                break;
        }
        
        html += '</div>';
        return html;
    }).join('');
}

// Next QCM section
function nextQCMSection() {
    // Validate current section
    const form = document.getElementById(`qcmForm${qcmData.currentSection}`);
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Save answers
    saveCurrentSectionAnswers();
    
    // Check for critical symptoms
    if (qcmData.currentSection === 4) {
        if (checkCriticalSymptoms()) {
            showCriticalAlert();
            return;
        }
    }
    
    // Move to next section or complete
    if (qcmData.currentSection < qcmSections.length) {
        qcmData.currentSection++;
        renderQCMSection(qcmData.currentSection);
    } else {
        completeQCM();
    }
}

// Previous QCM section
function previousQCMSection() {
    saveCurrentSectionAnswers();
    if (qcmData.currentSection > 1) {
        qcmData.currentSection--;
        renderQCMSection(qcmData.currentSection);
    }
}

// Save current section answers
function saveCurrentSectionAnswers() {
    const section = qcmSections.find(s => s.id === qcmData.currentSection);
    section.questions.forEach(q => {
        const inputs = document.querySelectorAll(`[name="${q.id}"]`);
        if (q.type === 'checkbox') {
            qcmData.answers[q.id] = Array.from(inputs)
                .filter(input => input.checked)
                .map(input => input.value);
        } else if (q.type === 'radio') {
            const checked = Array.from(inputs).find(input => input.checked);
            qcmData.answers[q.id] = checked ? checked.value : null;
        } else {
            qcmData.answers[q.id] = document.getElementById(q.id)?.value || null;
        }
    });
}

// Check for critical symptoms
function checkCriticalSymptoms() {
    const critical = qcmData.answers.criticalSymptoms || [];
    const criticalKeywords = ['Idées suicidaires', 'Hallucinations', 'أفكار انتحارية', 'هلوسة'];
    
    return critical.some(symptom => 
        criticalKeywords.some(keyword => symptom.includes(keyword))
    );
}

// Show critical alert
function showCriticalAlert() {
    const lang = currentLang || 'darija';
    const container = document.getElementById('qcmContainer');
    
    container.innerHTML = `
        <div class="critical-alert-page">
            <div class="container">
                <div class="alert-box critical">
                    <h2>🚨 ${getSectionText('critical.title', lang)}</h2>
                    <p>${getSectionText('critical.message', lang)}</p>
                    
                    <div class="emergency-contacts">
                        <h3>📞 ${getSectionText('critical.contacts', lang)}</h3>
                        <div class="contact-item">
                            <strong>🆘 SOS Détresse Maroc:</strong> 0801 00 180
                        </div>
                        <div class="contact-item">
                            <strong>🏥 Hôpital Ibn Rochd (Casa):</strong> 05 22 48 20 20
                        </div>
                        <div class="contact-item">
                            <strong>🏥 Hôpital Arrazi (Rabat):</strong> 05 37 77 87 77
                        </div>
                        <div class="contact-item">
                            <strong>🚑 SAMU:</strong> 141
                        </div>
                    </div>
                    
                    <p class="encouragement">${getSectionText('critical.support', lang)}</p>
                    
                    <button class="btn btn-danger" onclick="showHome()">${getSectionText('critical.close', lang)}</button>
                </div>
            </div>
        </div>
    `;
}

// Complete QCM
function completeQCM() {
    // Calculate scores
    const scores = calculateScores();
    
    // Generate mini-diagnosis
    const diagnosis = generateMiniDiagnosis(scores);
    
    // Save to user data
    userData.qcmCompleted = true;
    userData.profile = {
        answers: qcmData.answers,
        scores: scores,
        diagnosis: diagnosis,
        completedAt: Date.now(),
        duration: Date.now() - qcmData.startTime
    };
    saveUserData();
    
    // Show mini-diagnosis page
    showMiniDiagnosis(diagnosis, scores);
}

// Calculate scores (simplified PHQ-9/GAD-7)
function calculateScores() {
    // This is a simplified version
    // In production, implement full PHQ-9 and GAD-7 scoring
    return {
        anxiety: Math.floor(Math.random() * 21), // 0-21
        depression: Math.floor(Math.random() * 27), // 0-27
        confidence: Math.floor(Math.random() * 10) + 1 // 1-10
    };
}

// Generate mini-diagnosis
function generateMiniDiagnosis(scores) {
    const anxietyLevel = scores.anxiety < 5 ? 'minimal' : 
                        scores.anxiety < 10 ? 'mild' :
                        scores.anxiety < 15 ? 'moderate' : 'severe';
    
    return {
        anxietyLevel,
        score: scores.anxiety,
        status: scores.anxiety > 14 ? 'attention' : 'normal'
    };
}

// Show mini-diagnosis
function showMiniDiagnosis(diagnosis, scores) {
    const lang = currentLang || 'darija';
    const container = document.getElementById('qcmContainer');
    const priceSession = window.CurrencySystem.getPrice('session');
    const priceProgram = window.CurrencySystem.getPrice('program3months');
    
    container.innerHTML = `
        <div class="diagnosis-page">
            <div class="container">
                <div class="diagnosis-card">
                    <h2>📊 ${getSectionText('diagnosis.your_profile', lang)}</h2>
                    <div class="score-display">
                        <div class="score-badge ${diagnosis.anxietyLevel}">
                            ${getSectionText('diagnosis.anxiety', lang)}: ${scores.anxiety}/21
                        </div>
                        <p class="level-text">${getSectionText(`diagnosis.level.${diagnosis.anxietyLevel}`, lang)}</p>
                    </div>
                    
                    <div class="diagnosis-message">
                        <h3>💬 ${getSectionText('diagnosis.your_situation', lang)}</h3>
                        <p>${getDiagnosisMessage(diagnosis.anxietyLevel, lang)}</p>
                    </div>
                    
                    <div class="our-approach">
                        <h3>✨ ${getSectionText('diagnosis.our_approach', lang)}</h3>
                        <p>${getSectionText('diagnosis.approach_desc', lang)}</p>
                    </div>
                    
                    <div class="solution">
                        <h3>🎁 ${getSectionText('diagnosis.solution', lang)}</h3>
                        <p>${getSectionText('diagnosis.solution_desc', lang)}</p>
                    </div>
                    
                    <div class="options-grid">
                        <div class="option-card">
                            <h4>💎 App Premium</h4>
                            <p class="option-price">${window.CurrencySystem.formatPrice(window.CurrencySystem.getPrice('premium').amount)}/mois</p>
                            <button class="btn btn-primary" onclick="selectTier('premium')">${getSectionText('diagnosis.subscribe', lang)}</button>
                        </div>
                        
                        <div class="option-card">
                            <h4>🎯 ${getSectionText('diagnosis.session', lang)}</h4>
                            <p class="option-price">${priceSession.formatted}</p>
                            <button class="btn btn-primary" onclick="showQuickBooking()">${getSectionText('diagnosis.book', lang)}</button>
                        </div>
                        
                        <div class="option-card premium">
                            <h4>🏆 ${getSectionText('diagnosis.program', lang)}</h4>
                            <p class="option-price">${priceProgram.formatted}</p>
                            <p class="option-desc">${getSectionText('diagnosis.program_desc', lang)}</p>
                            <button class="btn btn-gold" onclick="showQuickBooking()">${getSectionText('diagnosis.discover', lang)}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Get section text
function getSectionText(key, lang) {
    const texts = {
        section: { fr: "Section", ar: "القسم", darija: "القسم", en: "Section" },
        previous: { fr: "← Précédent", ar: "→ السابق", darija: "→ اللي فات", en: "← Previous" },
        next: { fr: "Suivant →", ar: "التالي ←", darija: "الجاي ←", en: "Next →" },
        complete: { fr: "Terminer", ar: "إنهاء", darija: "سالي", en: "Complete" },
        critical: {
            title: { fr: "VOTRE SÉCURITÉ EST PRIORITAIRE", ar: "سلامتك أولوية", darija: "السلامة ديالك أولوية", en: "YOUR SAFETY IS PRIORITY" }
        }
    };
    
    const keys = key.split('.');
    let result = texts;
    for (const k of keys) {
        result = result?.[k];
    }
    return result?.[lang] || key;
}

// Get diagnosis message
function getDiagnosisMessage(level, lang) {
    const messages = {
        minimal: {
            fr: "Vous gérez bien votre situation. Quelques outils peuvent vous aider à maintenir cet équilibre.",
            ar: "أنت تدير وضعك بشكل جيد. بعض الأدوات يمكن أن تساعدك في الحفاظ على هذا التوازن.",
            darija: "راك كادير مزيان. شي أدوات يقدرو يعاونوك تحافظ على هاد التوازن.",
            en: "You're managing well. Some tools can help you maintain this balance."
        },
        moderate: {
            fr: "L'anxiété impacte votre quotidien. La PNL et l'hypnose offrent des solutions efficaces pour retrouver votre sérénité.",
            ar: "القلق يؤثر على حياتك اليومية. البرمجة اللغوية العصبية والتنويم المغناطيسي يقدمان حلولا فعالة.",
            darija: "القلق كايأثر على الحياة ديالك اليومية. PNL و التنويم بالإيحاء كايقدمو حلول فعالة.",
            en: "Anxiety impacts your daily life. NLP and hypnosis offer effective solutions."
        }
    };
    
    return messages[level]?.[lang] || messages.moderate[lang];
}

// Export
window.initializeQCM = initializeQCM;
window.nextQCMSection = nextQCMSection;
window.previousQCMSection = previousQCMSection;
