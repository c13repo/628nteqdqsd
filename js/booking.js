// Quick Booking System

function initializeQuickBooking() {
    const container = document.getElementById('quickBookingContainer');
    const lang = currentLang || 'darija';
    const priceInfo = window.CurrencySystem.getPrice('session');
    
    container.innerHTML = `
        <div class="booking-wrapper">
            <div class="container">
                <div class="booking-card">
                    <h2 class="booking-title">⚡ ${getBookingText('title', lang)}</h2>
                    <p class="booking-subtitle">${getBookingText('subtitle', lang)}</p>
                    
                    <div class="booking-step active" id="step1">
                        <h3 class="step-title">${getBookingText('step1_title', lang)}</h3>
                        
                        <div class="calendar-container" id="calendarContainer">
                            ${renderCalendar(lang)}
                        </div>
                        
                        <div class="price-display">
                            <span class="price-label">${getBookingText('price', lang)}:</span>
                            <span class="price-amount">${priceInfo.formatted}</span>
                        </div>
                        
                        <button class="btn btn-primary" onclick="goToBookingStep2()" id="continueBtn" disabled>
                            ${getBookingText('continue', lang)}
                        </button>
                    </div>
                    
                    <div class="booking-step" id="step2" style="display: none;">
                        <h3 class="step-title">${getBookingText('step2_title', lang)}</h3>
                        
                        <form class="booking-form" id="bookingForm">
                            <div class="form-group">
                                <label>${getBookingText('first_name', lang)} *</label>
                                <input type="text" class="form-input" id="bookingFirstName" required>
                            </div>
                            
                            <div class="form-group">
                                <label>${getBookingText('last_name', lang)} *</label>
                                <input type="text" class="form-input" id="bookingLastName" required>
                            </div>
                            
                            <div class="form-group">
                                <label>${getBookingText('email', lang)} *</label>
                                <input type="email" class="form-input" id="bookingEmail" required>
                            </div>
                            
                            <div class="form-group">
                                <label>${getBookingText('phone', lang)} *</label>
                                <input type="tel" class="form-input" id="bookingPhone" required placeholder="+212 6XX XXX XXX">
                            </div>
                            
                            <div class="form-group">
                                <label>${getBookingText('reason', lang)} (${getBookingText('optional', lang)})</label>
                                <textarea class="form-input" id="bookingReason" rows="3" placeholder="${getBookingText('reason_placeholder', lang)}"></textarea>
                            </div>
                            
                            <div class="safety-check">
                                <h4>${getBookingText('safety_title', lang)}</h4>
                                <label class="checkbox-label">
                                    <input type="checkbox" id="safetyCheck" required>
                                    <span>${getBookingText('safety_confirm', lang)}</span>
                                </label>
                                <p class="safety-note">${getBookingText('safety_note', lang)}</p>
                                <p class="emergency-info">
                                    📞 SOS Détresse: 0801 00 180<br>
                                    🏥 Urgences: 05 22 48 20 20
                                </p>
                            </div>
                            
                            <div class="form-buttons">
                                <button type="button" class="btn btn-outline" onclick="goToBookingStep1()">
                                    ${getBookingText('back', lang)}
                                </button>
                                <button type="button" class="btn btn-primary" onclick="confirmBooking()">
                                    ${getBookingText('confirm_pay', lang)} ${priceInfo.formatted}
                                </button>
                            </div>
                        </form>
                    </div>
                    
                    <div class="booking-step" id="step3" style="display: none;">
                        <!-- Confirmation will be shown here -->
                    </div>
                    
                    <div class="recommendation-box">
                        <h4>💡 ${getBookingText('recommendation', lang)}</h4>
                        <p>${getBookingText('recommendation_text', lang)}</p>
                        <button class="btn btn-secondary btn-sm" onclick="startQCM()">
                            ${getBookingText('do_qcm', lang)}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    initializeCalendar();
}

// Render calendar
function renderCalendar(lang) {
    const today = new Date();
    const availableSlots = generateAvailableSlots();
    
    let html = '<div class="calendar-grid">';
    
    availableSlots.forEach(slot => {
        html += `
            <div class="time-slot" data-slot="${slot.id}" onclick="selectTimeSlot('${slot.id}')">
                <div class="slot-day">${slot.day}</div>
                <div class="slot-date">${slot.date}</div>
                <div class="slot-time">${slot.time}</div>
            </div>
        `;
    });
    
    html += '</div>';
    return html;
}

// Generate available slots
function generateAvailableSlots() {
    const slots = [];
    const today = new Date();
    const daysToGenerate = 7;
    const timesPerDay = ['10:00', '14:00', '16:30'];
    
    for (let i = 1; i <= daysToGenerate; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);
        
        // Skip weekends (for demo)
        if (date.getDay() === 0 || date.getDay() === 6) continue;
        
        timesPerDay.forEach(time => {
            slots.push({
                id: `${date.toISOString().split('T')[0]}_${time}`,
                day: getDayName(date, currentLang),
                date: formatDate(date, currentLang),
                time: time,
                dateObj: date
            });
        });
    }
    
    return slots.slice(0, 12); // Show first 12 slots
}

// Day name
function getDayName(date, lang) {
    const days = {
        fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
        ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
        darija: ['الحد', 'التنين', 'التلات', 'الاربع', 'الخميس', 'الجمعة', 'السبت'],
        en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    };
    return days[lang][date.getDay()];
}

// Format date
function formatDate(date, lang) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    return `${day}/${month}`;
}

// Initialize calendar
function initializeCalendar() {
    // Calendar is already rendered
}

// Select time slot
let selectedSlot = null;
function selectTimeSlot(slotId) {
    // Remove previous selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Select new slot
    const slot = document.querySelector(`[data-slot="${slotId}"]`);
    if (slot) {
        slot.classList.add('selected');
        selectedSlot = slotId;
        document.getElementById('continueBtn').disabled = false;
    }
}

// Go to booking step 2
function goToBookingStep2() {
    if (!selectedSlot) {
        alert(getBookingText('please_select_slot', currentLang));
        return;
    }
    
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    window.scrollTo(0, 0);
}

// Go back to booking step 1
function goToBookingStep1() {
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step1').style.display = 'block';
    window.scrollTo(0, 0);
}

// Confirm booking
function confirmBooking() {
    const form = document.getElementById('bookingForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const safetyCheck = document.getElementById('safetyCheck');
    if (!safetyCheck.checked) {
        alert(getBookingText('safety_required', currentLang));
        return;
    }
    
    // Collect booking data
    const bookingData = {
        slot: selectedSlot,
        firstName: document.getElementById('bookingFirstName').value,
        lastName: document.getElementById('bookingLastName').value,
        email: document.getElementById('bookingEmail').value,
        phone: document.getElementById('bookingPhone').value,
        reason: document.getElementById('bookingReason').value,
        timestamp: Date.now()
    };
    
    // In production: Process payment with Stripe
    // For demo: Simulate payment
    processBookingPayment(bookingData);
}

// Process booking payment
function processBookingPayment(bookingData) {
    // Show loading
    const btn = event.target;
    btn.disabled = true;
    btn.textContent = getBookingText('processing', currentLang) + '...';
    
    // Simulate payment process
    setTimeout(() => {
        // Save booking
        userData.sessions.push(bookingData);
        saveUserData();
        
        // Show confirmation
        showBookingConfirmation(bookingData);
    }, 2000);
}

// Show booking confirmation
function showBookingConfirmation(bookingData) {
    const lang = currentLang || 'darija';
    const step3 = document.getElementById('step3');
    
    document.getElementById('step2').style.display = 'none';
    step3.style.display = 'block';
    
    step3.innerHTML = `
        <div class="confirmation-box">
            <div class="confirmation-icon">✅</div>
            <h2>${getBookingText('confirmed', lang)}</h2>
            <p>${getBookingText('thank_you', lang)}</p>
            
            <div class="booking-details">
                <h3>📅 ${getBookingText('your_session', lang)}</h3>
                <div class="detail-item">
                    <strong>${getBookingText('date', lang)}:</strong> ${bookingData.slot.split('_')[0]}
                </div>
                <div class="detail-item">
                    <strong>${getBookingText('time', lang)}:</strong> ${bookingData.slot.split('_')[1]}
                </div>
                <div class="detail-item">
                    <strong>${getBookingText('duration', lang)}:</strong> 60 min
                </div>
                <div class="detail-item">
                    <strong>${getBookingText('price', lang)}:</strong> ${window.CurrencySystem.getPrice('session').formatted} ✓
                </div>
            </div>
            
            <div class="confirmation-info">
                <p>📧 ${getBookingText('email_sent', lang)}</p>
                <p>📲 ${getBookingText('sms_reminder', lang)}</p>
            </div>
            
            <div class="qcm-prompt">
                <h4>💡 ${getBookingText('before_session', lang)}</h4>
                <p>${getBookingText('optimize_session', lang)}</p>
                <button class="btn btn-primary" onclick="startQCM()">
                    ${getBookingText('do_evaluation', lang)}
                </button>
                <button class="btn btn-outline" onclick="showHome()">
                    ${getBookingText('do_later', lang)}
                </button>
            </div>
        </div>
    `;
    
    window.scrollTo(0, 0);
}

// Get booking text
function getBookingText(key, lang) {
    const texts = {
        title: {
            fr: "Réservation Rapide",
            ar: "حجز سريع",
            darija: "حجز سريع",
            en: "Quick Booking"
        },
        subtitle: {
            fr: "Choisissez votre créneau et réservez en quelques minutes",
            ar: "اختر موعدك واحجز في دقائق",
            darija: "اختار الموعد ديالك و احجز فدقائق",
            en: "Choose your slot and book in minutes"
        },
        step1_title: {
            fr: "📅 Choisissez votre créneau",
            ar: "📅 اختر موعدك",
            darija: "📅 اختار الموعد ديالك",
            en: "📅 Choose your slot"
        },
        step2_title: {
            fr: "📝 Vos coordonnées",
            ar: "📝 معلوماتك",
            darija: "📝 المعلومات ديالك",
            en: "📝 Your information"
        },
        continue: {
            fr: "Continuer",
            ar: "متابعة",
            darija: "كمل",
            en: "Continue"
        },
        safety_confirm: {
            fr: "Je confirme que je ne suis pas actuellement en situation de crise psychiatrique aiguë (idées suicidaires actives, psychose, etc.)",
            ar: "أؤكد أنني لست حاليا في حالة أزمة نفسية حادة",
            darija: "كانأكد بلي ماشي دابا فحالة أزمة نفسية حادة",
            en: "I confirm that I am not currently in acute psychiatric crisis"
        },
        confirmed: {
            fr: "Réservation Confirmée !",
            ar: "تم تأكيد الحجز!",
            darija: "تأكد الحجز!",
            en: "Booking Confirmed!"
        }
        // Add more translations as needed...
    };
    
    return texts[key]?.[lang] || key;
}

// Export
window.initializeQuickBooking = initializeQuickBooking;
window.selectTimeSlot = selectTimeSlot;
window.goToBookingStep2 = goToBookingStep2;
window.goToBookingStep1 = goToBookingStep1;
window.confirmBooking = confirmBooking;
