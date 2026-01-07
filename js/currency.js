// Currency and IP detection system

let userCountry = 'MA'; // Default Morocco
let userCurrency = 'DH';
let currencySymbol = 'DH';

// Pricing structure
const pricing = {
    MA: { // Morocco
        currency: 'DH',
        symbol: 'DH',
        session: 699,
        program3months: 8999,
        sessionExecutive: 1499,
        programExecutive: 24999,
        premium: 149,
        premiumPlus: 299
    },
    INT: { // International
        currency: 'EUR',
        symbol: '€',
        session: 70,
        program3months: 900,
        sessionExecutive: 150,
        programExecutive: 2500,
        premium: 15,
        premiumPlus: 29
    }
};

// Function to detect user country (using ipapi.co)
async function detectUserCountry() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        if (data.country_code === 'MA') {
            userCountry = 'MA';
            userCurrency = 'DH';
            currencySymbol = 'DH';
        } else {
            userCountry = 'INT';
            userCurrency = 'EUR';
            currencySymbol = '€';
        }
        
        // Save to localStorage
        localStorage.setItem('user_country', userCountry);
        localStorage.setItem('user_currency', userCurrency);
        
    } catch (error) {
        console.log('Could not detect location, using default (Morocco)');
        // Default to Morocco if detection fails
        userCountry = 'MA';
        userCurrency = 'DH';
        currencySymbol = 'DH';
    }
    
    // Update prices on page
    updatePricesOnPage();
}

// Function to update all prices on page
function updatePricesOnPage() {
    const priceConfig = pricing[userCountry];
    
    // Update currency symbols
    document.querySelectorAll('.currency').forEach(el => {
        el.textContent = priceConfig.symbol;
    });
    
    // Update Premium price
    const premiumPriceEl = document.getElementById('premiumPrice');
    if (premiumPriceEl) {
        premiumPriceEl.textContent = priceConfig.premium;
    }
    
    // Update Premium+ price
    const premiumPlusPriceEl = document.getElementById('premiumPlusPrice');
    if (premiumPlusPriceEl) {
        premiumPlusPriceEl.textContent = priceConfig.premiumPlus;
    }
    
    // Update Quick Booking price
    const quickBookingPriceEl = document.getElementById('quickBookingPrice');
    if (quickBookingPriceEl) {
        quickBookingPriceEl.textContent = `${priceConfig.session} ${priceConfig.symbol}`;
    }
}

// Function to get price for specific item
function getPrice(item) {
    const priceConfig = pricing[userCountry];
    return {
        amount: priceConfig[item],
        currency: priceConfig.currency,
        symbol: priceConfig.symbol,
        formatted: `${priceConfig[item]} ${priceConfig.symbol}`
    };
}

// Function to format price
function formatPrice(amount) {
    const priceConfig = pricing[userCountry];
    return `${amount} ${priceConfig.symbol}`;
}

// Initialize currency system
document.addEventListener('DOMContentLoaded', () => {
    // Check if we have saved country preference
    const savedCountry = localStorage.getItem('user_country');
    const savedCurrency = localStorage.getItem('user_currency');
    
    if (savedCountry && savedCurrency) {
        userCountry = savedCountry;
        userCurrency = savedCurrency;
        currencySymbol = savedCurrency === 'DH' ? 'DH' : '€';
        updatePricesOnPage();
    } else {
        // Detect country
        detectUserCountry();
    }
});

// Export for use in other scripts
window.CurrencySystem = {
    getPrice,
    formatPrice,
    userCountry: () => userCountry,
    userCurrency: () => userCurrency
};
