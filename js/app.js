// Main application logic

// User data structure
let userData = {
    qcmCompleted: false,
    profile: null,
    subscription: 'free', // free, premium, premium-plus
    sessions: [],
    medicalInfo: null
};

// Load user data from localStorage
function loadUserData() {
    const saved = localStorage.getItem('nores_user_data');
    if (saved) {
        userData = JSON.parse(saved);
    }
}

// Save user data to localStorage
function saveUserData() {
    localStorage.setItem('nores_user_data', JSON.stringify(userData));
}

// Show/hide pages
function showPage(pageId) {
    // Hide all pages
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('qcmContainer').style.display = 'none';
    document.getElementById('quickBookingContainer').style.display = 'none';
    document.getElementById('executiveContainer').style.display = 'none';
    document.getElementById('dashboardContainer').style.display = 'none';
    
    // Show requested page
    const page = document.getElementById(pageId);
    if (page) {
        page.style.display = 'block';
        window.scrollTo(0, 0);
    }
}

// Show home page
function showHome() {
    showPage('homePage');
}

// Start QCM
function startQCM() {
    showPage('qcmContainer');
    initializeQCM();
}

// Show quick booking
function showQuickBooking() {
    showPage('quickBookingContainer');
    initializeQuickBooking();
}

// Show executive page
function showExecutive() {
    showPage('executiveContainer');
    initializeExecutivePage();
}

// Show dashboard
function showDashboard() {
    // Check if user is logged in
    if (!userData.qcmCompleted && !userData.sessions.length) {
        alert(getTranslation('dashboard.please_complete_qcm'));
        startQCM();
        return;
    }
    
    showPage('dashboardContainer');
    initializeDashboard();
}

// Select subscription tier
function selectTier(tier) {
    const priceInfo = window.CurrencySystem.getPrice(
        tier === 'premium' ? 'premium' : 'premiumPlus'
    );
    
    const confirmMsg = `${getTranslation('tier.confirm_upgrade')} ${tier.toUpperCase()} - ${priceInfo.formatted}`;
    
    if (confirm(confirmMsg)) {
        // In a real app, this would integrate with Stripe/PayPal
        alert(getTranslation('tier.payment_redirect'));
        // Simulate payment process
        processPayment(tier, priceInfo.amount);
    }
}

// Process payment (simulated)
function processPayment(tier, amount) {
    // In production, integrate with Stripe:
    // https://stripe.com/docs/payments/accept-a-payment
    
    console.log(`Processing payment for ${tier}: ${amount}`);
    
    // Simulate successful payment
    setTimeout(() => {
        userData.subscription = tier;
        saveUserData();
        alert(getTranslation('tier.payment_success'));
        showDashboard();
    }, 1500);
}

// Get translation helper
function getTranslation(key) {
    const keys = key.split('.');
    let translation = translations[currentLang] || translations['darija'];
    
    for (const k of keys) {
        translation = translation?.[k];
    }
    
    return translation || key;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    
    // Check if user should go directly to dashboard
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('page') === 'dashboard') {
        showDashboard();
    }
    
    // Listen for subscription changes
    window.addEventListener('subscription_changed', (e) => {
        userData.subscription = e.detail.tier;
        saveUserData();
    });
});

// Export global functions
window.showHome = showHome;
window.startQCM = startQCM;
window.showQuickBooking = showQuickBooking;
window.showExecutive = showExecutive;
window.showDashboard = showDashboard;
window.selectTier = selectTier;
