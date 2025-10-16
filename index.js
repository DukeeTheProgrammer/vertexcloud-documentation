document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    // Function to set the theme
    function setTheme(isDark) {
        if (isDark) {
            body.classList.add('dark-theme');
            body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
            themeToggle.setAttribute('aria-label', 'Switch to light theme');
        } else {
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
            themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        }
    }

    // 1. Initial Load: Check localStorage for user preference
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light') {
        setTheme(false); // Set to light
    } else {
        // Default or saved 'dark'
        setTheme(true); // Set to dark
    }

    // 2. Event Listener for Toggle Button
    themeToggle.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark-theme');
        setTheme(!isCurrentlyDark);
    });
});
