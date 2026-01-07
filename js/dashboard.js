// Dashboard for clients

function initializeDashboard() {
    const container = document.getElementById('dashboardContainer');
    const lang = currentLang || 'darija';
    
    container.innerHTML = `
        <div class="dashboard-wrapper">
            <div class="container">
                <h2 class="dashboard-title">${getDashboardText('welcome', lang)}, ${userData.profile?.answers?.firstName || 'Utilisateur'} 👋</h2>
                
                <div class="dashboard-grid">
                    <!-- Subscription Card -->
                    <div class="dashboard-card subscription-card">
                        <h3><i class="fas fa-gem"></i> ${getDashboardText('subscription', lang)}</h3>
                        <div class="subscription-status ${userData.subscription}">
                            ${getSubscriptionBadge(userData.subscription, lang)}
                        </div>
                        ${renderSubscriptionActions(userData.subscription, lang)}
                    </div>
                    
                    <!-- Next Session Card -->
                    <div class="dashboard-card session-card">
                        <h3><i class="fas fa-calendar"></i> ${getDashboardText('next_session', lang)}</h3>
                        ${renderNextSession(lang)}
                    </div>
                    
                    <!-- Progress Card -->
                    <div class="dashboard-card progress-card">
                        <h3><i class="fas fa-chart-line"></i> ${getDashboardText('progress', lang)}</h3>
                        ${renderProgress(lang)}
                    </div>
                    
                    <!-- Quick Actions -->
                    <div class="dashboard-card actions-card">
                        <h3><i class="fas fa-bolt"></i> ${getDashboardText('quick_actions', lang)}</h3>
                        <div class="action-buttons">
                            <button class="btn btn-primary btn-sm" onclick="showQuickBooking()">
                                📅 ${getDashboardText('book_session', lang)}
                            </button>
                            ${userData.subscription === 'premium-plus' ? `
                                <button class="btn btn-secondary btn-sm" onclick="showFormations()">
                                    🎬 ${getDashboardText('formations', lang)}
                                </button>
                            ` : ''}
                            ${userData.subscription === 'free' ? `
                                <button class="btn btn-gold btn-sm" onclick="selectTier('premium-plus')">
                                    💎 ${getDashboardText('upgrade', lang)}
                                </button>
                            ` : ''}
                            <button class="btn btn-outline btn-sm" onclick="startQCM()">
                                📋 ${getDashboardText('redo_qcm', lang)}
                            </button>
                        </div>
                    </div>
                </div>
                
                ${userData.subscription !== 'free' ? renderPremiumFeatures(lang) : ''}
            </div>
        </div>
    `;
}

// Get subscription badge
function getSubscriptionBadge(tier, lang) {
    const badges = {
        free: {
            fr: "🆓 Gratuit",
            ar: "🆓 مجاني",
            darija: "🆓 مجاني",
            en: "🆓 Free"
        },
        premium: {
            fr: "💎 Premium",
            ar: "💎 اشتراك مميّز",
            darija: "💎 اشتراك مميّز",
            en: "💎 Premium"
        },
        'premium-plus': {
            fr: "🎓 Premium+ Formations",
            ar: "🎓 اشتراك مميّز+ التدريبات",
            darija: "🎓 اشتراك مميّز+ التكوينات",
            en: "🎓 Premium+ Training"
        }
    };
    
    return `<div class="badge-large">${badges[tier][lang]}</div>`;
}

// Render subscription actions
function renderSubscriptionActions(tier, lang) {
    if (tier === 'free') {
        return `
            <p class="subscription-desc">${getDashboardText('upgrade_to_unlock', lang)}</p>
            <button class="btn btn-primary" onclick="selectTier('premium')">
                ${getDashboardText('upgrade_premium', lang)}
            </button>
        `;
    } else if (tier === 'premium') {
        return `
            <p class="subscription-desc">${getDashboardText('premium_active', lang)}</p>
            <button class="btn btn-gold" onclick="selectTier('premium-plus')">
                ${getDashboardText('upgrade_plus', lang)}
            </button>
        `;
    } else {
        return `
            <p class="subscription-desc">${getDashboardText('plus_active', lang)}</p>
            <button class="btn btn-outline" onclick="manageSub scription()">
                ${getDashboardText('manage', lang)}
            </button>
        `;
    }
}

// Render next session
function renderNextSession(lang) {
    if (!userData.sessions || userData.sessions.length === 0) {
        return `
            <p class="empty-state">${getDashboardText('no_session', lang)}</p>
            <button class="btn btn-primary" onclick="showQuickBooking()">
                ${getDashboardText('book_first', lang)}
            </button>
        `;
    }
    
    const nextSession = userData.sessions[userData.sessions.length - 1];
    const slotParts = nextSession.slot.split('_');
    
    return `
        <div class="session-info">
            <div class="session-detail">
                <strong>📅 Date:</strong> ${slotParts[0]}
            </div>
            <div class="session-detail">
                <strong>🕐 Heure:</strong> ${slotParts[1]}
            </div>
            <div class="session-detail">
                <strong>⏱️ Durée:</strong> 60 min
            </div>
        </div>
        <button class="btn btn-outline btn-sm mt-2" onclick="showQuickBooking()">
            ${getDashboardText('book_another', lang)}
        </button>
    `;
}

// Render progress
function renderProgress(lang) {
    if (!userData.profile) {
        return `<p class="empty-state">${getDashboardText('complete_qcm_first', lang)}</p>`;
    }
    
    return `
        <div class="progress-stats">
            <div class="stat-item">
                <div class="stat-value">${userData.profile.scores?.anxiety || 0}/21</div>
                <div class="stat-label">${getDashboardText('anxiety_level', lang)}</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${userData.sessions.length}</div>
                <div class="stat-label">${getDashboardText('sessions_done', lang)}</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${Math.floor((Date.now() - userData.profile.completedAt) / (1000 * 60 * 60 * 24))}</div>
                <div class="stat-label">${getDashboardText('days_since_start', lang)}</div>
            </div>
        </div>
    `;
}

// Render premium features
function renderPremiumFeatures(lang) {
    return `
        <div class="premium-section">
            <h3 class="section-title">${getDashboardText('your_tools', lang)}</h3>
            
            <div class="feature-grid">
                <div class="feature-card" onclick="showFoodTracking()">
                    <i class="fas fa-utensils"></i>
                    <h4>${getDashboardText('food_tracking', lang)}</h4>
                    <p>${getDashboardText('track_meals', lang)}</p>
                </div>
                
                <div class="feature-card" onclick="showExerciseTracking()">
                    <i class="fas fa-running"></i>
                    <h4>${getDashboardText('exercise_tracking', lang)}</h4>
                    <p>${getDashboardText('track_exercises', lang)}</p>
                </div>
                
                <div class="feature-card" onclick="showDailyTexts()">
                    <i class="fas fa-book-open"></i>
                    <h4>${getDashboardText('daily_texts', lang)}</h4>
                    <p>${getDashboardText('therapeutic_texts', lang)}</p>
                </div>
                
                ${userData.subscription === 'premium-plus' ? `
                    <div class="feature-card highlight" onclick="showFormations()">
                        <i class="fas fa-video"></i>
                        <h4>${getDashboardText('formations', lang)}</h4>
                        <p>${getDashboardText('video_library', lang)}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Get dashboard text
function getDashboardText(key, lang) {
    const texts = {
        welcome: {
            fr: "Bienvenue",
            ar: "مرحبا",
            darija: "مرحبا",
            en: "Welcome"
        },
        subscription: {
            fr: "Mon Abonnement",
            ar: "اشتراكي",
            darija: "الاشتراك ديالي",
            en: "My Subscription"
        },
        next_session: {
            fr: "Prochaine Séance",
            ar: "الجلسة القادمة",
            darija: "السيونس الجاية",
            en: "Next Session"
        },
        progress: {
            fr: "Ma Progression",
            ar: "تقدمي",
            darija: "التقدم ديالي",
            en: "My Progress"
        },
        quick_actions: {
            fr: "Actions Rapides",
            ar: "إجراءات سريعة",
            darija: "إجراءات سريعة",
            en: "Quick Actions"
        },
        book_session: {
            fr: "Réserver une séance",
            ar: "احجز جلسة",
            darija: "احجز سيونس",
            en: "Book a session"
        },
        formations: {
            fr: "Formations vidéo",
            ar: "التدريبات الفيديو",
            darija: "التكوينات فيديو",
            en: "Video Training"
        },
        upgrade: {
            fr: "Passer Premium+",
            ar: "الترقية لـ Premium+",
            darija: "مشي ل Premium+",
            en: "Upgrade to Premium+"
        },
        no_session: {
            fr: "Aucune séance programmée",
            ar: "لا توجد جلسة مجدولة",
            darija: "ما كاين حتى سيونس مجدولة",
            en: "No session scheduled"
        },
        book_first: {
            fr: "Réserver ma première séance",
            ar: "احجز جلستي الأولى",
            darija: "احجز السيونس الأولى ديالي",
            en: "Book my first session"
        },
        your_tools: {
            fr: "Vos Outils Premium",
            ar: "أدواتك Premium",
            darija: "الأدوات Premium ديالك",
            en: "Your Premium Tools"
        },
        food_tracking: {
            fr: "Suivi Alimentaire",
            ar: "متابعة الطعام",
            darija: "متابعة الماكلة",
            en: "Food Tracking"
        },
        exercise_tracking: {
            fr: "Suivi Exercices",
            ar: "متابعة التمارين",
            darija: "متابعة التمارين",
            en: "Exercise Tracking"
        }
        // Add more translations as needed
    };
    
    return texts[key]?.[lang] || key;
}

// Show formations (placeholder)
function showFormations() {
    alert(getDashboardText('formations_coming_soon', currentLang));
}

// Show food tracking (placeholder)
function showFoodTracking() {
    alert("Journal alimentaire - En développement");
}

// Show exercise tracking (placeholder)
function showExerciseTracking() {
    alert("Suivi exercices - En développement");
}

// Show daily texts (placeholder)
function showDailyTexts() {
    alert("Textes quotidiens - En développement");
}

// Manage subscription (placeholder)
function manageSubscription() {
    alert("Gestion abonnement - En développement");
}

// Export
window.initializeDashboard = initializeDashboard;
window.showFormations = showFormations;
window.showFoodTracking = showFoodTracking;
window.showExerciseTracking = showExerciseTracking;
window.showDailyTexts = showDailyTexts;
window.manageSubscription = manageSubscription;
