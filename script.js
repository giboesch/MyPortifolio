 // Theme toggle functionality
 const themeToggle = document.getElementById('themeToggle');
 const themeIcon = themeToggle.querySelector('i');
 
 // Check for saved theme preference or respect OS preference
 const savedTheme = localStorage.getItem('theme') || 
                    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
 
 if (savedTheme === 'dark') {
     document.body.classList.add('dark-mode');
     themeIcon.className = 'fas fa-sun';
     themeToggle.querySelector('span').textContent = document.body.classList.contains('portuguese') ? 'Modo Claro' : 'Light Mode';
 }
 
 themeToggle.addEventListener('click', () => {
     document.body.classList.toggle('dark-mode');
     const isDarkMode = document.body.classList.contains('dark-mode');
     
     if (isDarkMode) {
         themeIcon.className = 'fas fa-sun';
         themeToggle.querySelector('span').textContent = document.body.classList.contains('portuguese') ? 'Modo Claro' : 'Light Mode';
         localStorage.setItem('theme', 'dark');
     } else {
         themeIcon.className = 'fas fa-moon';
         themeToggle.querySelector('span').textContent = document.body.classList.contains('portuguese') ? 'Modo Escuro' : 'Dark Mode';
         localStorage.setItem('theme', 'light');
     }
 });
 
 // Language toggle functionality
 const languageToggle = document.getElementById('languageToggle');
 const languageIcon = languageToggle.querySelector('i');
 
 languageToggle.addEventListener('click', () => {
     document.body.classList.toggle('portuguese');
     const isPortuguese = document.body.classList.contains('portuguese');
     
     // Update all elements with data attributes
     document.querySelectorAll('[data-en], [data-pt]').forEach(element => {
         if (isPortuguese) {
             if (element.hasAttribute('data-pt')) {
                 element.textContent = element.getAttribute('data-pt');
             }
         } else {
             if (element.hasAttribute('data-en')) {
                 element.textContent = element.getAttribute('data-en');
             }
         }
     });
     
     // Update toggle button text
     languageToggle.querySelector('span').textContent = isPortuguese ? 'English' : 'Português';
     
     // Update theme toggle text if needed
     if (document.body.classList.contains('dark-mode')) {
         themeToggle.querySelector('span').textContent = isPortuguese ? 'Modo Claro' : 'Light Mode';
     } else {
         themeToggle.querySelector('span').textContent = isPortuguese ? 'Modo Escuro' : 'Dark Mode';
     }
     
     // Save language preference
     localStorage.setItem('language', isPortuguese ? 'pt' : 'en');
 });
 
 // Check for saved language preference
 const savedLanguage = localStorage.getItem('language') || 'en';
 if (savedLanguage === 'pt') {
     document.body.classList.add('portuguese');
     // Trigger click to update all text elements
     languageToggle.click();
 }
 
 // Scroll animation functionality
 const observerOptions = {
     root: null,
     rootMargin: '0px',
     threshold: 0.1
 };
 
 const observer = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             entry.target.classList.add('visible');
         }
     });
 }, observerOptions);
 
 // Observe sections for scroll animation
 document.querySelectorAll('.about, .skills, .projects, .contact').forEach(section => {
     observer.observe(section);
 });
 
 // Smooth scrolling for navigation links
 document.querySelectorAll('nav a').forEach(anchor => {
     anchor.addEventListener('click', function(e) {
         e.preventDefault();
         const targetId = this.getAttribute('href');
         const targetSection = document.querySelector(targetId);
         
         window.scrollTo({
             top: targetSection.offsetTop - 80,
             behavior: 'smooth'
         });
     });
 });