// Global variables for data types practice
let studentsData = []; // Array
let filteredStudents = []; // Array
let totalStudentCount = 0; // Number
let isFirstVisit = true; // Boolean
let searchQuery = ""; // String
let lastFetchTime = null; // Object (Date)

// DOM Elements
const studentsGrid = document.getElementById('studentsGrid');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const loadingSpinner = document.getElementById('loadingSpinner');
const noResultsDiv = document.getElementById('noResults');

// Stats elements
const totalStudentsEl = document.getElementById('totalStudents');
const displayedStudentsEl = document.getElementById('displayedStudents');
const lastSearchTimeEl = document.getElementById('lastSearchTime');
const visitStatusEl = document.getElementById('visitStatus');
const currentSizeEl = document.getElementById('currentSize');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    checkFirstVisit();
    loadThemePreference();
    updateWindowSize();
    setupEventListeners();
    await fetchStudents();
}

// Fetch API with Async/Await
async function fetchStudents() {
    try {
        showLoading(true);
        
        // Simulate API delay for demonstration
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const response = await fetch('./MOCK_DATA.json');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Transform data to student format
        studentsData = data.map((item, index) => ({
            id: item.id || index + 1,
            name: item.first_name && item.last_name ? `${item.first_name} ${item.last_name}` : `Student ${index + 1}`,
            email: item.email || `student${index + 1}@university.edu`,
            course: item.about || 'General Studies',
            gender: item.gender || 'Not specified',
            university: item.university || 'Default University',
            graduation_year: item.graduation_year || new Date().getFullYear() + Math.floor(Math.random() * 4)
        }));

        totalStudentCount = studentsData.length;
        filteredStudents = [...studentsData];
        lastFetchTime = new Date();
        
        // Update session storage
        sessionStorage.setItem('lastFetchTime', lastFetchTime.toLocaleTimeString());
        sessionStorage.setItem('studentsData', JSON.stringify(studentsData));
        
        displayStudents(filteredStudents);
        updateStats();
        
    } catch (error) {
        console.error('Error fetching students:', error);
        showErrorMessage('Failed to load student data. Please try again.');
    } finally {
        showLoading(false);
    }
}

// DOM Manipulation - Create Bootstrap Cards
function displayStudents(students) {
    studentsGrid.innerHTML = '';
    noResultsDiv.classList.add('d-none');
    
    if (students.length === 0) {
        noResultsDiv.classList.remove('d-none');
        return;
    }

    students.forEach((student, index) => {
        const studentCard = createStudentCard(student, index);
        studentsGrid.appendChild(studentCard);
    });

    displayedStudentsEl.textContent = students.length;
}

function createStudentCard(student, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 fade-in';
    
    col.innerHTML = `
        <div class="card student-card h-100" data-student-id="${student.id}">
            <div class="card-header bg-primary text-white">
                <h6 class="card-title mb-0">
                    <i class="bi bi-person-circle me-2"></i>
                    ${student.name}
                </h6>
            </div>
            <div class="card-body">
                <p class="card-text">
                    <small class="text-muted">
                        <i class="bi bi-envelope me-1"></i>
                        ${student.email}
                    </small>
                </p>
                <p class="card-text">
                    <strong>Course:</strong><br>
                    <small>${student.course.substring(0, 50)}${student.course.length > 50 ? '...' : ''}</small>
                </p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">ID: ${student.id}</small>
                    <small class="badge bg-secondary">${student.graduation_year}</small>
                </div>
            </div>
        </div>
    `;

    // Mouse events
    const card = col.querySelector('.student-card');
    
    // Mousedown event
    card.addEventListener('mousedown', function(e) {
        this.style.transform = 'scale(0.98)';
        console.log(`Mouse down on student: ${student.name}`);
    });

    // Mouseup event
    card.addEventListener('mouseup', function(e) {
        this.style.transform = '';
        console.log(`Mouse up on student: ${student.name}`);
    });

    // Click event to show details
    card.addEventListener('click', function() {
        showStudentDetails(student);
    });

    return col;
}

function showStudentDetails(student) {
    const modal = new bootstrap.Modal(document.getElementById('studentModal'));
    const modalTitle = document.getElementById('modalStudentName');
    const modalBody = document.getElementById('modalStudentDetails');
    
    modalTitle.textContent = student.name;
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <h6><i class="bi bi-person-fill me-2"></i>Personal Information</h6>
                <p><strong>Student ID:</strong> ${student.id}</p>
                <p><strong>Name:</strong> ${student.name}</p>
                <p><strong>Email:</strong> ${student.email}</p>
                <p><strong>Gender:</strong> ${student.gender}</p>
            </div>
            <div class="col-md-6">
                <h6><i class="bi bi-mortarboard-fill me-2"></i>Academic Information</h6>
                <p><strong>University:</strong> ${student.university}</p>
                <p><strong>Graduation Year:</strong> ${student.graduation_year}</p>
                <p><strong>Course:</strong></p>
                <p class="text-muted">${student.course}</p>
            </div>
        </div>
    `;
    
    modal.show();
}

// Search functionality
function setupEventListeners() {
    // Keyup event for search
    searchInput.addEventListener('keyup', function(e) {
        searchQuery = this.value.toLowerCase().trim();
        console.log(`Search query: "${searchQuery}"`);
        
        // Update session storage with last search
        const searchTime = new Date().toLocaleTimeString();
        sessionStorage.setItem('lastSearch', searchQuery);
        sessionStorage.setItem('lastSearchTime', searchTime);
        lastSearchTimeEl.textContent = searchTime;
        
        performSearch();
    });

    // Clear search button
    clearSearchBtn.addEventListener('click', function() {
        searchInput.value = '';
        searchQuery = '';
        filteredStudents = [...studentsData];
        displayStudents(filteredStudents);
        updateStats();
    });

    // Theme toggle
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Window resize event
    window.addEventListener('resize', function() {
        updateWindowSize();
        console.log(`Window resized to: ${window.innerWidth}x${window.innerHeight}`);
    });
}

function performSearch() {
    if (searchQuery === '') {
        filteredStudents = [...studentsData];
    } else {
        filteredStudents = studentsData.filter(student => 
            student.name.toLowerCase().includes(searchQuery) ||
            student.email.toLowerCase().includes(searchQuery) ||
            student.course.toLowerCase().includes(searchQuery) ||
            student.university.toLowerCase().includes(searchQuery)
        );
    }
    
    displayStudents(filteredStudents);
    updateStats();
}

// localStorage - Theme preference
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    const theme = isDark ? 'dark' : 'light';
    
    // Save theme preference
    localStorage.setItem('theme', theme);
    
    // Update icon
    themeIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    
    console.log(`Theme changed to: ${theme}`);
}

function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'bi bi-sun-fill';
    }
}

// Cookies - First visit tracking
function checkFirstVisit() {
    const hasVisited = getCookie('hasVisited');
    
    if (!hasVisited) {
        isFirstVisit = true;
        setCookie('hasVisited', 'true', 30); // 30 days
        visitStatusEl.textContent = 'First';
        visitStatusEl.parentElement.className = 'card bg-warning text-dark text-center';
        console.log('Welcome! This is your first visit.');
    } else {
        isFirstVisit = false;
        visitStatusEl.textContent = 'Returning';
        visitStatusEl.parentElement.className = 'card bg-success text-white text-center';
        console.log('Welcome back!');
    }
}

function setCookie(name, value, days) {
    const expires = new Date();
    expires.setDate(expires.getDate() + days);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// Utility functions
function updateStats() {
    totalStudentsEl.textContent = totalStudentCount;
    displayedStudentsEl.textContent = filteredStudents.length;
    
    const lastSearch = sessionStorage.getItem('lastSearchTime');
    if (lastSearch) {
        lastSearchTimeEl.textContent = lastSearch;
    }
}

function updateWindowSize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    currentSizeEl.textContent = `${width}x${height}`;
}

function showLoading(show) {
    if (show) {
        loadingSpinner.style.display = 'block';
        studentsGrid.style.display = 'none';
    } else {
        loadingSpinner.style.display = 'none';
        studentsGrid.style.display = 'flex';
    }
}

function showErrorMessage(message) {
    studentsGrid.innerHTML = `
        <div class="col-12">
            <div class="alert alert-danger text-center" role="alert">
                <i class="bi bi-exclamation-triangle-fill me-2"></i>
                ${message}
            </div>
        </div>
    `;
}

// Data types demonstration in console
console.log('=== DATA TYPES DEMONSTRATION ===');
console.log('String:', typeof searchQuery, searchQuery);
console.log('Number:', typeof totalStudentCount, totalStudentCount);
console.log('Boolean:', typeof isFirstVisit, isFirstVisit);
console.log('Array:', Array.isArray(studentsData), studentsData);
console.log('Object:', typeof lastFetchTime, lastFetchTime);
