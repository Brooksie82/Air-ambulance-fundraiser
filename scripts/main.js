// Fundraising amount raised (update manually as donations come in)
// Update this value to reflect the current amount raised on JustGiving
const amountRaised = 663;  // Update this value (e.g., 125 for £125 raised)
const fundraisingTarget = 250;  // Target amount in pounds

// Run times for completed months (format: "mm:ss")
// Add run times here as they are completed
const runTimes = {
    0: "35:27",  // January
    1: "35:35",  // February
    2: "34:35",  // March
    3: "37:32",  // April
    4: "33:17",  // May
    5: "40:24",  // June
    6: "38:06",  // July
    7: "35:08",  // August
    8: "36:06",  // September
    9: "39:23",  // October
    10: "38:22", // November
    11: "33:17"  // December
};

// Result links for completed months
// Add result links here as they become available
// If null, the runTime will be displayed as plain text (not a link)
const resultLinks = {
    0: "https://www.parkrun.org.uk/southwickcountrypark/results/677/",  // January - add link when available
    1: "https://www.parkrun.org.uk/melksham/results/325/",  // February
    2: "https://www.parkrun.org.uk/brickfieldspark/results/39/",  // March
    3: "https://www.parkrun.org.uk/tidworth/results/190/",  // April
    4: "https://www.parkrun.org.uk/marlboroughcommon/results/303/",  // May
    5: "https://www.parkrun.org.uk/thoulstone/results/69/",  // June
    6: 'https://www.parkrun.org.uk/bathskyline/results/533/',  // July
    7: 'https://www.parkrun.org.uk/sevenfields/results/284/',  // August
    8: 'https://www.parkrun.org.uk/chippenham/results/570/',  // September
    9: "https://www.parkrun.org.uk/quakerswalk/results/152/",  // October
    10: "https://www.parkrun.org.uk/lydiard/results/757/", // November
    11: "https://www.parkrun.org.uk/salisbury/results/522/"  // December
};

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Initialize progress tracker
    initializeProgressTracker();
    
    // Initialize fundraising progress bar
    initializeFundraisingProgress();
    
    // Initialize calendar
    initializeCalendar();
    
    // Initialize scroll spy for navigation
    initializeScrollSpy();
});

// Progress Tracker
function initializeProgressTracker() {
    // Count completed runs based on runTimes (non-null entries)
    let completedRuns = 0;
    for (let i = 0; i < 12; i++) {
        if (runTimes[i] !== null) {
            completedRuns++;
        }
    }
    
    const totalRuns = 12;
    const remainingRuns = Math.max(0, totalRuns - completedRuns);
    const progressPercent = Math.round((completedRuns / totalRuns) * 100);
    
    // Update DOM
    const completedElement = document.getElementById('completed-runs');
    const remainingElement = document.getElementById('remaining-runs');
    const progressFill = document.getElementById('progress-fill');
    const progressPercentElement = document.getElementById('progress-percent');
    
    if (completedElement) {
        completedElement.textContent = completedRuns;
    }
    if (remainingElement) {
        remainingElement.textContent = remainingRuns;
    }
    if (progressFill) {
        progressFill.style.width = progressPercent + '%';
    }
    if (progressPercentElement) {
        progressPercentElement.textContent = progressPercent;
    }
}

// Fundraising Progress Tracker
function initializeFundraisingProgress() {
    const progressPercent = Math.round((amountRaised / fundraisingTarget) * 100);
    const barPercent = Math.min(progressPercent, 100);
    
    // Update DOM
    const moneyRaisedElement = document.getElementById('money-raised');
    const moneyProgressFill = document.getElementById('money-progress-fill');
    const moneyProgressPercentElement = document.getElementById('money-progress-percent');
    
    if (moneyRaisedElement) {
        moneyRaisedElement.textContent = '£' + amountRaised.toLocaleString();
    }
    if (moneyProgressFill) {
        moneyProgressFill.style.width = barPercent + '%';
    }
    if (moneyProgressPercentElement) {
        moneyProgressPercentElement.textContent = progressPercent;
    }
}

// Calendar Initialization
function initializeCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return;
    
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Wiltshire and Bath parkruns (to be re-ordered when planning the schedule)
    const parkruns = [
        'Southwick Country Park parkrun',
        'Melksham parkrun',
        'Brickfields Park parkrun',
        'Tidworth parkrun',
        'Marlborough Common parkrun',
        'Thoulstone parkrun',
        'Bath Skyline parkrun',
        'Seven Fields parkrun',
        'Chippenham parkrun',
        'Quaker\'s Walk parkrun',
        'Lydiard parkrun',
        'Salisbury parkrun'
    ];
    
    // Image paths for each parkrun (images should be placed in images/parkruns/)
    const parkrunImages = [
        'images/parkruns/southwick-country-park.jpg',
        'images/parkruns/melksham.jpg',
        'images/parkruns/brickfields-park.jpg',
        'images/parkruns/tidworth.jpg',
        'images/parkruns/marlborough-common.jpg',
        'images/parkruns/thoulstone.jpg',
        'images/parkruns/bath-skyline.jpg',
        'images/parkruns/seven-fields.jpg',
        'images/parkruns/chippenham.jpg',
        'images/parkruns/quakers-walk.jpg',
        'images/parkruns/lydiard.jpg',
        'images/parkruns/salisbury.jpg'
    ];
    
    // Specific run dates (format: Date object or null to use first Saturday)
    // If null, will use first Saturday of the month and add 'tbc'
    // If a Date is provided, that specific date will be used
    const runDates = {
        0: new Date(2026, 0, 17),  // January
        1: new Date(2026, 1, 14),  // February
        2: new Date(2026, 2, 7),  // March
        3: new Date(2026, 3, 4),  // April
        4: new Date(2026, 4, 2),  // May
        5: new Date(2026, 5, 13),  // June
        6: new Date(2026, 6, 4),  // July
        7: new Date(2026, 7, 1),  // August
        8: new Date(2026, 8, 5),  // September
        9: new Date(2026, 9, 10),  // October
        10: new Date(2026, 10, 14), // November
        11: new Date(2026, 11, 5)  // December
        // Example: 0: new Date(2026, 0, 10) for January 10th, 2026
    };
    
    // Function to get the first Saturday of a month
    function getFirstSaturday(year, month) {
        const firstDay = new Date(year, month, 1);
        const dayOfWeek = firstDay.getDay(); // 0 = Sunday, 6 = Saturday
        // Calculate days until Saturday (6)
        // If dayOfWeek is 6 (Saturday), daysUntilSaturday = 0
        // Otherwise: (6 - dayOfWeek + 7) % 7
        const daysUntilSaturday = dayOfWeek === 6 ? 0 : (6 - dayOfWeek + 7) % 7;
        const firstSaturday = new Date(year, month, 1 + daysUntilSaturday);
        return firstSaturday;
    }
    
    // Function to format date as "d.m.yy" (e.g., "4.1.26")
    function formatDate(date, isEstimated = false) {
        const day = date.getDate();
        const month = date.getMonth() + 1; // Months are 0-indexed, so add 1
        const year = date.getFullYear().toString().slice(-2); // Get last 2 digits of year
        
        const formatted = `${day}.${month}.${year}`;
        return isEstimated ? `${formatted} tbc` : formatted;
    }
    
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDate = now.getDate();
    
    months.forEach((monthName, index) => {
        const monthElement = document.createElement('div');
        monthElement.className = 'calendar-month';
        
        // Get the run date - use specific date if provided, otherwise use first Saturday
        const specificDate = runDates[index];
        let runDate;
        let isEstimated = false;
        
        if (specificDate) {
            runDate = specificDate;
        } else {
            runDate = getFirstSaturday(2026, index);
            isEstimated = true;
        }
        
        const formattedDate = formatDate(runDate, isEstimated);
        
        // Check if the run date has passed
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const runDateCopy = new Date(runDate);
        runDateCopy.setHours(0, 0, 0, 0);
        
        const isPast = today > runDateCopy;
        const isToday = today.getTime() === runDateCopy.getTime();
        const isCurrentMonth = today.getFullYear() === 2026 && today.getMonth() === index;
        const isFuture = today < runDateCopy;
        
        let statusClass = 'pending';
        let statusText = 'Upcoming';
        const runTime = runTimes[index];
        const isCompleted = isPast && runTime !== null;
        
        if (isPast && runTime !== null) {
            statusClass = 'completed';
            statusText = 'Completed';
        } else if (isToday || (isCurrentMonth && !isPast)) {
            statusClass = 'upcoming';
            statusText = 'This Month';
        } else if (isFuture) {
            statusClass = 'pending';
            statusText = 'Upcoming';
        } else if (isPast && runTime === null) {
            statusClass = 'completed';
            statusText = 'Completed';
        }
        
        // Get the parkrun name for this month (index-based for now, will be re-ordered later)
        const parkrunName = parkruns[index] || 'TBD';
        const parkrunImage = parkrunImages[index] || '';
        
        // Set background image if available
        if (parkrunImage) {
            monthElement.style.backgroundImage = `url('${parkrunImage}')`;
            monthElement.style.backgroundSize = 'cover';
            monthElement.style.backgroundPosition = 'center';
        }
        
        // Build the content HTML
        let contentHTML = `
            <div class="calendar-month-overlay"></div>
            <div class="calendar-month-content">
                <div class="calendar-month-name">${monthName}</div>
                <div class="calendar-parkrun-name">${parkrunName}</div>
                <div class="calendar-month-date">${formattedDate}</div>
        `;
        
        // Display run time or status
        // If runTime exists, show it (as link if resultLink exists, otherwise plain text)
        // Otherwise show the status text ("Upcoming" or "This Month")
        const resultLink = resultLinks[index];
        let statusDisplay = '';
        
        if (runTime !== null) {
            // Show runTime - make it a link if resultLink exists
            if (resultLink) {
                statusDisplay = `<div class="calendar-month-status ${statusClass}"><a href="${resultLink}" target="_blank" rel="noopener noreferrer" class="calendar-status-link">${runTime}</a></div>`;
            } else {
                statusDisplay = `<div class="calendar-month-status ${statusClass}">${runTime}</div>`;
            }
        } else {
            // Show status text ("Upcoming" or "This Month")
            statusDisplay = `<div class="calendar-month-status ${statusClass}">${statusText}</div>`;
        }
        
        contentHTML += statusDisplay + `
            </div>
        `;
        
        monthElement.innerHTML = contentHTML;
        
        calendarGrid.appendChild(monthElement);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Scroll Spy - Highlight active navigation item based on scroll position
function initializeScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    // Options for Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px', // Trigger when section is in upper portion of viewport
        threshold: 0
    };
    
    // Callback for Intersection Observer
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remove active class from all nav links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.nav-menu a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };
    
    // Create Intersection Observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Handle initial scroll position (if already scrolled on page load)
    const handleInitialScroll = () => {
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                const activeLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };
    
    // Check initial scroll position
    handleInitialScroll();
    
    // Also check on scroll (as backup)
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleInitialScroll, 100);
    });
}

