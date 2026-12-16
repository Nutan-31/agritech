/**
 * AGRITECH - MAIN APPLICATION LOGIC
 * Handles UI interactions, form submissions, and animations
 */

// Guard to avoid running in non-DOM environments (e.g., Node CLI)
const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

if (!isBrowser) {
    console.warn('main.js is intended to run in a browser with a DOM (load via index.html).');
} else {
    // ==================== DOM ELEMENTS ====================
    const soilSelect = document.getElementById('soilType');
    const cropSelect = document.getElementById('cropSelect');
    const submitBtn = document.getElementById('submitBtn');
    const formView = document.getElementById('advisory-form');
    const loadingView = document.getElementById('loading-state');
    const resultsView = document.getElementById('results-view');
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

// ==================== LOGIN & AUTH ====================

/**
 * Handle login form submission
 */
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const loginBtn = document.getElementById('btn-login');
    
    // Validate inputs
    if (!username) {
        showLoginError("Please enter your name");
        return;
    }
    
    if (!phone) {
        showLoginError("Please enter your mobile number");
        return;
    }
    
    // Validate phone number (basic check for 10 digits)
    if (!/^\d{10}$/.test(phone)) {
        showLoginError("Please enter a valid 10-digit mobile number");
        return;
    }
    
    // Show loading state
    loginBtn.textContent = "Logging in...";
    loginBtn.disabled = true;
    
    // Simulate authentication (in real app, this would call an API)
    setTimeout(() => {
        enterSite(username, true);
    }, 1000);
}

/**
 * Handle guest access
 */
function handleGuestAccess() {
    enterSite("Guest", false);
}

/**
 * Show login error message
 */
function showLoginError(message) {
    // Check if error element exists, if not create it
    let errorDiv = document.getElementById('login-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = 'login-error';
        errorDiv.className = 'bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg text-sm mb-4';
        const form = document.querySelector('#login-screen form');
        form.insertBefore(errorDiv, form.firstChild);
    }
    
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle mr-2"></i>${message}`;
    errorDiv.style.display = 'block';
    
    // Shake animation
    errorDiv.animate([
        { transform: 'translateX(0px)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(10px)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(10px)' },
        { transform: 'translateX(0px)' }
    ], {
        duration: 500,
        easing: 'ease-in-out'
    });
    
    // Hide error after 4 seconds
    setTimeout(() => {
        if (errorDiv) errorDiv.style.display = 'none';
    }, 4000);
}

/**
 * Transition from login screen to main application
 */
function enterSite(userName, isLoggedIn = false) {
    const loginScreen = document.getElementById('login-screen');
    const currentLang = document.getElementById('language-select').value;
    
    loginScreen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    loginScreen.style.opacity = '0';
    loginScreen.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
        loginScreen.style.display = 'none';
        document.getElementById('main-body').style.overflow = 'auto';
        
        // Show Navbar
        navbar.classList.remove('hidden');
        setTimeout(() => navbar.classList.remove('opacity-0'), 100);

        // Sync navbar language selector with login selection
        const navbarLangSelect = document.getElementById('language-select-navbar');
        if (navbarLangSelect) navbarLangSelect.value = currentLang;

        // Set User Display with greeting
        const greetingText = translations[currentLang].greeting || 'Hi';
        document.getElementById('greeting-text').textContent = greetingText;
        document.getElementById('username-display').textContent = userName;
        
        // Set Hero Section Greeting
        document.getElementById('hero-greeting').textContent = greetingText;
        document.getElementById('hero-username').textContent = userName;
        
        // Show welcome banner with animation
        const welcomeBanner = document.getElementById('welcome-banner');
        setTimeout(() => {
            welcomeBanner.style.opacity = '1';
        }, 300);

        // Trigger animations
        revealOnScroll();
    }, 800);
}

// ==================== SOIL ANALYSIS ====================

/**
 * Handle soil photo upload (mock AI analysis)
 */
function handleSoilUpload(event) {
    const resultDiv = document.getElementById('soil-analysis-result');
    
    if (event.target.files && event.target.files[0]) {
        // Simulate loading/analysis
        resultDiv.classList.remove('hidden');
        resultDiv.innerHTML = '<div class="flex items-center justify-center py-4"><div class="animate-spin rounded-full h-6 w-6 border-b-2 border-agri-main"></div><span class="ml-2 text-sm text-slate-500">Analyzing pixels...</span></div>';
        
        setTimeout(() => {
            resultDiv.innerHTML = `
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span class="text-xs font-bold uppercase text-slate-500">Analysis Complete</span>
                </div>
                <p class="text-sm font-bold text-slate-800">Detected: <span class="text-agri-main">Black Cotton Soil (Regur)</span></p>
                <p class="text-xs text-slate-500 mt-1">Confidence: 94%. Recommended Crop: Cotton / Soybean.</p>
                <button onclick="prefillAdvisory('black')" class="mt-2 w-full text-xs bg-slate-900 text-white py-2 rounded hover:bg-slate-700 transition font-bold">
                    Generate Advisory Report
                </button>
            `;
        }, 2000);
    }
}

/**
 * Prefill advisory form with detected soil type
 */
function prefillAdvisory(soilType) {
    document.getElementById('soilType').value = soilType;
    updateCrops();
    document.location.href = '#advisory';
}

// ==================== VOICE ASSISTANT ====================

/**
 * Activate voice assistant (mock)
 */
function activateVoice() {
    const overlay = document.getElementById('voice-overlay');
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 4000);
    } else {
        overlay.classList.add('hidden');
    }
}

// ==================== ADVISORY SYSTEM ====================

/**
 * Update crop dropdown based on selected soil type
 */
function updateCrops() {
    const selectedSoil = soilSelect.value;
    
    // Clear existing options
    cropSelect.innerHTML = '<option value="" disabled selected>Select Target Crop...</option>';
    
    if (selectedSoil && agriData[selectedSoil]) {
        const crops = agriData[selectedSoil].crops;
        crops.forEach(crop => {
            const option = document.createElement('option');
            option.value = crop;
            option.textContent = crop;
            cropSelect.appendChild(option);
        });
        
        // Enable select
        cropSelect.disabled = false;
        cropSelect.classList.remove('bg-gray-50', 'text-gray-400', 'cursor-not-allowed');
        cropSelect.classList.add('bg-white', 'text-slate-800', 'cursor-pointer', 'shadow-sm', 'focus:ring-2', 'focus:ring-agri-accent', 'hover:border-gray-400');
    } else {
        cropSelect.disabled = true;
        cropSelect.classList.add('bg-gray-50', 'text-gray-400', 'cursor-not-allowed');
    }
}

/**
 * Handle advisory form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const soil = soilSelect.value;
    const crop = cropSelect.value;

    if (!soil || !crop) {
        alert("Configuration Error: Please select both Soil Type and Crop to proceed.");
        return;
    }

    // Show Loading
    formView.classList.add('hidden');
    loadingView.classList.remove('hidden');
    loadingView.classList.add('flex');

    // Simulate API Network Delay
    setTimeout(() => {
        showResults(soil, crop);
    }, 800);
}

/**
 * Display advisory results
 */
function showResults(soil, crop) {
    loadingView.classList.add('hidden');
    loadingView.classList.remove('flex');
    resultsView.classList.remove('hidden');

    // Populate Data
    document.getElementById('result-soil-name').textContent = soil.charAt(0).toUpperCase() + soil.slice(1) + " Soil";
    document.getElementById('result-crop-name').textContent = crop;

    const data = agriData[soil].recommendations[crop];

    if (data) {
        document.getElementById('res-fertilizer').textContent = data.fertilizer;
        document.getElementById('res-qty').textContent = data.quantity;
        document.getElementById('res-water').textContent = data.water;
        document.getElementById('res-pest').textContent = data.pest;
        document.getElementById('res-pesticide').textContent = data.pesticide;
        document.getElementById('res-pest-freq').textContent = data.frequency;
    }
}

/**
 * Reset advisory form
 */
function resetForm() {
    resultsView.classList.add('hidden');
    formView.classList.remove('hidden');
}

// ==================== NAVIGATION ====================

/**
 * Navbar scroll effect
 */
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('glass-nav');
        navbar.querySelectorAll('.nav-link').forEach(el => {
           el.classList.remove('text-white/90', 'hover:text-white');
           el.classList.add('text-slate-600', 'hover:text-agri-main');
        });
        navbar.querySelector('.group').classList.remove('text-white');
        navbar.querySelector('.group').classList.add('text-slate-800');
    } else {
        navbar.classList.remove('glass-nav');
        navbar.querySelectorAll('.nav-link').forEach(el => {
           el.classList.add('text-white/90', 'hover:text-white');
           el.classList.remove('text-slate-600', 'hover:text-agri-main');
        });
        navbar.querySelector('.group').classList.add('text-white');
        navbar.querySelector('.group').classList.remove('text-slate-800');
    }
});

/**
 * Mobile menu toggle
 */
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = menuBtn.querySelector('i');
    if(mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 20) icon.style.color = 'white';
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        icon.style.color = '#1E293B';
    }
});

// ==================== ANIMATIONS ====================

/**
 * Reveal elements on scroll
 */
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    revealElements.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);

// Initial call to reveal elements already in view
revealOnScroll();

// Auto-load crops if soil is pre-selected
if (soilSelect && soilSelect.value) {
    updateCrops();
}

// Add keyboard shortcuts for efficiency
document.addEventListener('keydown', (e) => {
    // Escape key - Reset form if on results view
    if (e.key === 'Escape' && resultsView && !resultsView.classList.contains('hidden')) {
        e.preventDefault();
        resetForm();
    }
    
    // Ctrl/Cmd + K - Focus on soil selector
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (soilSelect) {
            soilSelect.focus();
            document.location.href = '#advisory';
        }
    }
});
}
