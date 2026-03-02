/**
 * ========================================
 * TECH WITH BEE MUN - JAVASCRIPT FILE
 * ========================================
 * 
 * HOW TO USE AND CUSTOMIZE THIS FILE:
 * 
 * 1. ADDING NEW ANNOUNCEMENTS:
 *    - Go to loadAnnouncements() function (search: "loadAnnouncements")
 *    - Add new announcement objects to the announcements array
 *    - Each announcement needs: title, message, date, icon
 *
 * 2. CHANGING WHATSAPP NUMBER:
 *    - Go to index.html
 *    - Find the WhatsApp button section
 *    - Change the href URL with your WhatsApp number
 *
 * 3. MODIFYING QUIZ ANSWERS:
 *    - Find "quizAnswers" object
 *    - Update the correct answers for each course
 *
 * 4. CHANGING ADMIN PASSWORD:
 *    - Go to admin.html
 *    - Find "correctPassword = 'admin123'"
 *    - Change to your desired password
 *
 * 5. ADDING NEW COURSES:
 *    - Create a new HTML file (e.g., mycourse.html)
 *    - Add course ID to the quizAnswers object
 *    - Add course link to index.html
 *
 * ========================================
 */

// ==================== DOM Elements ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const darkModeToggle = document.getElementById('darkModeToggle');
const backToTopBtn = document.getElementById('backToTop');
const courseSearch = document.getElementById('courseSearch');
const coursesGrid = document.getElementById('coursesGrid');

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeDarkMode();
    initializeHamburger();
    initializeBackToTop();
    initializeAccordions();
    initializeFAQ();
    initializeSearch();
    initializeContactForm();
    initializeNewsletterForm();
    loadAnnouncements();  // Load announcements on page load
    updateProgressBar();
});

// ==================== Dark Mode ====================
/**
 * Dark Mode Toggle Function
 * Allows users to switch between light and dark themes
 * Preference is saved to localStorage and persists across page reloads
 * 
 * HOW TO CUSTOMIZE:
 * - Change color scheme in style.css under "body.dark-mode" section
 * - Icons update automatically when mode is toggled
 */
function initializeDarkMode() {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'enabled') {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon();
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode ? 'enabled' : 'disabled');
    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const icon = darkModeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ==================== Hamburger Menu ====================
function initializeHamburger() {
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
        
        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
}

function toggleMenu() {
    navMenu.classList.toggle('active');
}

function closeMenu() {
    navMenu.classList.remove('active');
}

// ==================== Back to Top Button ====================
function initializeBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ==================== Accordions ====================
function initializeAccordions() {
    document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', toggleAccordion);
    });
}

function toggleAccordion(e) {
    const item = e.currentTarget.parentElement;
    const isActive = item.classList.contains('active');

    // Close all other accordion items
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    // Open clicked item if it wasn't open
    if (!isActive) {
        item.classList.add('active');
    }
}

// ==================== FAQ ====================
function initializeFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', toggleFAQ);
    });
}

function toggleFAQ(e) {
    const item = e.currentTarget.parentElement;
    item.classList.toggle('active');
}

// ==================== Search Functionality ====================
function initializeSearch() {
    if (courseSearch) {
        courseSearch.addEventListener('input', searchCourses);
    }
}

function searchCourses(e) {
    const searchTerm = e.target.value.toLowerCase();
    const courses = document.querySelectorAll('.course-card');

    courses.forEach(course => {
        const courseTitle = course.getAttribute('data-course').toLowerCase();
        if (courseTitle.includes(searchTerm)) {
            course.style.display = 'block';
        } else {
            course.style.display = 'none';
        }
    });
}

// ==================== Course Functionality ====================
function initializeCourse(courseId) {
    const courseProgress = localStorage.getItem(`course-${courseId}`);
    if (courseProgress == 'completed') {
        document.getElementById('completionBtn').classList.add('completed');
        document.getElementById('completionBtn').textContent = '✓ Course Completed';
        document.getElementById('completionBtn').disabled = true;
    }
}

function completeCourse(courseId) {
    localStorage.setItem(`course-${courseId}`, 'completed');
    const btn = document.getElementById('completionBtn');
    btn.classList.add('completed');
    btn.textContent = '✓ Course Completed';
    btn.disabled = true;
    updateProgressBar();
    showNotification('Course marked as completed!');
}

function updateCourseProgress() {
    const courseProgress = document.getElementById('courseProgress');
    const progressText = document.getElementById('progressText');
    
    if (courseProgress && progressText) {
        const progress = 100; // Course page progress (user has accessed)
        courseProgress.style.width = progress + '%';
        progressText.textContent = progress + '% Complete';
    }
}

// ==================== Progress Tracking ====================
function updateProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill && progressText) {
        const courses = ['router', 'networking', 'webdesign', 'canva', 'troubleshooting'];
        let completed = 0;

        courses.forEach(course => {
            if (localStorage.getItem(`course-${course}`) === 'completed') {
                completed++;
            }
        });

        const progress = (completed / courses.length) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '% Complete';
    }
}

// ==================== Quiz Functionality ====================
const quizAnswers = {
    'router': {
        q1: 'a',
        q2: 'b',
        q3: 'b',
        q4: 'c',
        q5: 'b'
    },
    'networking': {
        q1: 'b',
        q2: 'd',
        q3: 'a',
        q4: 'a',
        q5: 'b'
    },
    'webdesign': {
        q1: 'a',
        q2: 'c',
        q3: 'c',
        q4: 'b',
        q5: 'd'
    },
    'canva': {
        q1: 'b',
        q2: 'b',
        q3: 'b',
        q4: 'b',
        q5: 'b'
    },
    'troubleshooting': {
        q1: 'c',
        q2: 'b',
        q3: 'c',
        q4: 'b',
        q5: 'd'
    }
};

function submitQuiz(courseId) {
    const answers = quizAnswers[courseId];
    let score = 0;

    Object.keys(answers).forEach(question => {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.value === answers[question]) {
            score++;
        }
    });

    const percentage = (score / Object.keys(answers).length) * 100;
    const quizResult = document.getElementById('quizResult');
    const passed = percentage >= 70;

    let resultHTML = `
        <div style="background: ${passed ? '#4caf50' : '#ff6b6b'}; color: white; padding: 20px; border-radius: 10px; text-align: center;">
            <h4>${passed ? '🎉 Congratulations!' : '❌ Try Again'}</h4>
            <p>You scored <strong>${score}/${Object.keys(answers).length}</strong> (${Math.round(percentage)}%)</p>
            <p>${passed ? 'You have passed the quiz! You can now mark this course as completed.' : 'You need at least 70% to pass. Try again!'}</p>
        </div>
    `;

    quizResult.innerHTML = resultHTML;
    quizResult.scrollIntoView({ behavior: 'smooth' });

    if (passed) {
        document.getElementById('completionBtn').disabled = false;
    }
}

function resetQuiz() {
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.checked = false;
    });
    const quizResult = document.getElementById('quizResult');
    if (quizResult) {
        quizResult.innerHTML = '';
    }
}

// ==================== Certificate Generation ====================
function generateCertificate(courseName) {
    const userName = prompt('Enter your name for the certificate:');
    if (!userName) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#0066cc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    // Title
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);

    // Subtitle
    ctx.fillStyle = 'white';
    ctx.font = '32px Arial';
    ctx.fillText('This certifies that', canvas.width / 2, 250);

    // Name
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 48px Arial';
    ctx.fillText(userName, canvas.width / 2, 350);

    // Course name
    ctx.fillStyle = 'white';
    ctx.font = '28px Arial';
    ctx.fillText(`has successfully completed the course`, canvas.width / 2, 420);
    ctx.fillText(courseName, canvas.width / 2, 480);

    // Date
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    ctx.fillText(`Date: ${dateStr}`, canvas.width / 2, 600);

    // Signatures
    ctx.fillStyle = 'white';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('_____________________', 300, 700);
    ctx.fillText('Bee Mun', 300, 750);
    ctx.fillText('Instructor', 300, 780);

    ctx.fillText('_____________________', 900, 700);
    ctx.fillText('Tech With Bee Mun', 900, 750);
    ctx.fillText('Platform', 900, 780);

    // Download certificate
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = `${courseName}-Certificate.png`;
    link.click();

    showNotification(`Certificate generated for ${userName}!`);
}

// ==================== Download Functions ====================
function downloadNotes(courseId) {
    const notes = {
        'router': 'Router Installation Guide - Complete setup instructions for WiFi networks',
        'networking': 'Networking Setup Guide - IP addresses, LANs, WANs, and network configuration',
        'webdesign': 'Web Design Tutorials - HTML, CSS, and responsive design fundamentals',
        'canva': 'Canva Design Guide - Creating graphics, logos, and social media designs',
        'troubleshooting': 'Internet Troubleshooting Checklist - Step-by-step problem solving guide'
    };

    const content = notes[courseId] || 'Course Notes';
    
    // Create a simple text file
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `${courseId}-notes.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showNotification('Notes downloaded successfully!');
}

// ==================== Contact Form ====================
function initializeContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    // Save to localStorage (demonstration)
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push({
        name,
        email,
        message,
        timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

    // Clear form
    e.target.reset();
    
    showNotification(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
}

// ==================== Newsletter Form ====================
function initializeNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', handleNewsletterSubmit);
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value;
    
    // Save to localStorage
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
    }

    e.target.reset();
    showNotification('Successfully subscribed to our newsletter!');
}

// ==================== Testimonials Submission ====================
/**
 * Handle testimonial form submission
 * Saves user reviews to localStorage and displays success message
 * These testimonials appear in the admin dashboard
 * HOW TO MODIFY: Add more course options in the select element in index.html
 */
function handleTestimonialSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('testName').value;
    const course = document.getElementById('testCourse').value;
    const rating = parseInt(document.getElementById('testRating').value);
    const review = document.getElementById('testReview').value;
    
    // Create testimonial object
    const testimonial = {
        name: name,
        course: course,
        rating: rating,
        review: review,
        timestamp: new Date().toLocaleString()
    };
    
    // Save to localStorage
    const testimonials = JSON.parse(localStorage.getItem('courseTestimonials') || '[]');
    testimonials.push(testimonial);
    localStorage.setItem('courseTestimonials', JSON.stringify(testimonials));
    
    // Clear form
    e.target.reset();
    
    // Show success message
    showNotification('Thank you! Your testimonial has been submitted. ⭐');
}

// ==================== Announcements Section ====================
/**
 * Load and display announcements
 * HOW TO ADD NEW ANNOUNCEMENTS:
 * 1. Create an announcement object with: title, message, date, icon
 * 2. Add it to the announcements array below
 * 3. Change the icon from fa-star to any Font Awesome icon (fa-gift, fa-bell, fa-trophy, etc.)
 * Example: { title: "New Course Released!", message: "...", date: "March 2, 2026", icon: "fa-gift" }
 */
function loadAnnouncements() {
    // ===== EDIT THIS ARRAY TO ADD/CHANGE ANNOUNCEMENTS =====
    const announcements = [
        {
            title: "🎉 New Course Coming Soon!",
            message: "We're developing exciting new courses. Stay tuned for updates!",
            date: "March 2, 2026",
            icon: "fa-star"
        },
        {
            title: "📚 Free Course Update",
            message: "All courses are now updated with the latest 2026 technology standards.",
            date: "February 28, 2026",
            icon: "fa-refresh"
        },
        {
            title: "🏆 Student Success Stories",
            message: "Check back soon for inspiring stories from our successful students!",
            date: "February 25, 2026",
            icon: "fa-trophy"
        }
        // ===== ADD MORE ANNOUNCEMENTS HERE LIKE THE ABOVE =====
    ];
    
    const grid = document.getElementById('announcementsGrid');
    if (!grid) return;
    
    if (announcements.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No announcements at this time.</p>';
        return;
    }
    
    grid.innerHTML = announcements.map(ann => `
        <div class="announcement-card">
            <h3><i class="fas ${ann.icon}"></i> ${ann.title}</h3>
            <p>${ann.message}</p>
            <span class="date">${ann.date}</span>
        </div>
    `).join('');
}

// ==================== Notifications ====================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Lazy Loading Images ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== Performance - Debounce ====================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounce search
if (courseSearch) {
    courseSearch.addEventListener('input', debounce(searchCourses, 300));
}

/**
 * ========================================
 * COMPLETE CUSTOMIZATION GUIDE
 * ========================================
 * 
 * 🎯 FUNCTIONS YOU CAN CUSTOMIZE:
 * 
 * 1. loadAnnouncements()
 *    - Location: Search for "loadAnnouncements" function
 *    - What it does: Displays announcements on homepage
 *    - How to modify: Add/edit announcement objects in the announcements array
 *    - Example:
 *      {
 *        title: "Your Announcement",
 *        message: "What you want to say",
 *        date: "March 1, 2026",
 *        icon: "fa-star"  // Any Font Awesome icon
 *      }
 * 
 * 2. handleTestimonialSubmit()
 *    - Location: Search for "handleTestimonialSubmit"
 *    - What it does: Saves user testimonials to browser storage
 *    - How to modify: Add more fields or change validation
 * 
 * 3. handleContactSubmit()
 *    - Location: Search for "handleContactSubmit"
 *    - What it does: Saves contact form messages
 *    - How to modify: Add email validation, new fields, etc.
 * 
 * 4. submitQuiz()
 *    - Location: Search for "quizAnswers" object
 *    - What it does: Grades quizzes and provides feedback
 *    - How to modify: Update answer keys for each course
 * 
 * 5. toggleDarkMode()
 *    - What it does: Switches between light/dark themes
 *    - How to modify: Change colors in style.css (body.dark-mode section)
 * 
 * ========================================
 * 📱 QUICK MODIFICATION GUIDE:
 * ========================================
 * 
 * CHANGE WHATSAPP NUMBER:
 * 1. Open index.html
 * 2. Find the WhatsApp button comment
 * 3. Change: href="https://wa.me/263788018512
 * 4. Format: country code + phone number (no + or spaces)
 * 
 * ADD NEW ANNOUNCEMENT:
 * 1. In this file, find loadAnnouncements() function
 * 2. Find the announcements array
 * 3. Add a new object to the array
 * 4. Refresh the page to see it
 * 
 * CHANGE ADMIN PASSWORD:
 * 1. Open admin.html
 * 2. Search for "correctPassword = 'admin123'"
 * 3. Change 'admin123' to your desired password
 * 
 * ADD NEW COURSE:
 * 1. Create HTML file for your course
 * 2. Add quiz answers to quizAnswers object below
 * 3. Add course link to index.html
 * 4. Add course to course search functionality
 * 
 * ADD NEW QUIZ QUESTION:
 * 1. Edit the course HTML file
 * 2. Add new .quiz-question div with options
 * 3. Name input radios: q1, q2, q3, etc.
 * 4. Add correct answer to quizAnswers object
 * 5. Example: 'courseId': { q1: 'a', q2: 'b', q3: 'c' }
 * 
 * ========================================
 * 🔐 LOCAL STORAGE KEYS (Data Saved):
 * ========================================
 * 
 * darkMode: User's theme preference (enabled/disabled)
 * contactSubmissions: All contact form submissions
 * newsletterSubscribers: Newsletter email list
 * courseTestimonials: Submitted course reviews
 * course-{courseId}: Course completion status (router, networking, etc.)
 * adminAuth: Admin login session token
 * 
 * Tip: Open browser DevTools (F12) > Application > Local Storage to view saved data
 * 
 * ========================================
 */