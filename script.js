// Loading screen functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if this is a page refresh (not navigation)
    const isPageRefresh = performance.navigation.type === 1 || 
                         (performance.getEntriesByType('navigation')[0] && 
                          performance.getEntriesByType('navigation')[0].type === 'reload');
    
    // Only show loading screen on page refresh
    if (isPageRefresh) {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            // Hide loading screen after 2.5 seconds
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.visibility = 'hidden';
            }, 2500);
        }
    } else {
        // Hide loading screen immediately if not a refresh
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }

    // Language switching functionality
    const languageOptions = document.querySelectorAll('.language-option');
    let currentLanguage = 'fr'; // Default language is French

    // Check if there's a saved language preference (for navigation)
    const savedLanguage = sessionStorage.getItem('selectedLanguage');
    
    // If it's a page refresh, reset to French (main language)
    // If it's navigation, use the saved language preference
    if (isPageRefresh) {
        // Reset to French on page refresh
        sessionStorage.removeItem('selectedLanguage');
        currentLanguage = 'fr';
    } else if (savedLanguage) {
        // Use saved language for navigation
        currentLanguage = savedLanguage;
        changeLanguage(savedLanguage);
    }

    // Function to change language
    function changeLanguage(lang) {
        currentLanguage = lang;
        
        // Save language preference to session storage
        sessionStorage.setItem('selectedLanguage', lang);
        
        // Update all elements with data attributes
        const elements = document.querySelectorAll('[data-fr][data-en]');
        elements.forEach(element => {
            if (lang === 'fr') {
                element.textContent = element.getAttribute('data-fr');
            } else {
                element.textContent = element.getAttribute('data-en');
            }
        });

        // Update active language button
        languageOptions.forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            }
        });

        // Update language button text
        const languageBtn = document.querySelector('.language-btn');
        if (lang === 'fr') {
            languageBtn.innerHTML = 'Languages ▼';
        } else {
            languageBtn.innerHTML = 'Languages ▼';
        }
    }

    // Add click event listeners to language options
    languageOptions.forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.querySelector('.language-dropdown');
        if (!dropdown.contains(event.target)) {
            const options = document.querySelector('.language-options');
            options.style.opacity = '0';
            options.style.visibility = 'hidden';
            options.style.transform = 'translateY(-10px)';
        }
    });

    // Toggle dropdown on button click
    const languageBtn = document.querySelector('.language-btn');
    languageBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        const options = document.querySelector('.language-options');
        const isVisible = options.style.opacity === '1';
        
        if (isVisible) {
            options.style.opacity = '0';
            options.style.visibility = 'hidden';
            options.style.transform = 'translateY(-10px)';
        } else {
            options.style.opacity = '1';
            options.style.visibility = 'visible';
            options.style.transform = 'translateY(0)';
        }
    });
}); 