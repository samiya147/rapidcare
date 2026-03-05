// RapidCare Logic

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Screen Navigation
function navigateTo(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(el => {
        el.classList.remove('active');
    });

    // Show target screen
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
        window.scrollTo(0, 0);
    }

    // Trigger specific animations or logs when entering a screen
    if (screenId === 'driver') {
        setTimeout(showDriverAlert, 2000);
    }
}

// Role-Based Auth
let selectedRole = '';

function showLoginForm(role) {
    selectedRole = role;
    const titles = {
        'patient': 'Login as Patient',
        'hospital': 'Hospital Staff Portal',
        'driver': 'Ambulance Driver Login',
        'admin': 'Admin Restricted Access'
    };

    document.getElementById('login-role-title').innerText = titles[role];
    document.querySelector('.role-grid').style.display = 'none';
    document.getElementById('login-form-container').style.display = 'block';
}

function loginToRole() {
    alert(`Authenticating ${selectedRole} via Spring Boot API ...\nJWT Token Generated successfully!`);

    // Reset login form for next time
    document.querySelector('.role-grid').style.display = 'flex';
    document.getElementById('login-form-container').style.display = 'none';

    // Route based on role
    if (selectedRole === 'patient') navigateTo('dashboard');
    else if (selectedRole === 'hospital') navigateTo('hospital-dashboard');
    else if (selectedRole === 'driver') navigateTo('driver');
    else if (selectedRole === 'admin') navigateTo('admin');
}

// Booking Flow
function simulateBooking(type) {
    navigateTo('tracking');

    // Reset tracker UI
    document.getElementById('tracking-status').innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Emitting Event to API over WebSocket...';
    document.getElementById('eta-timer').innerText = '--:--';
    document.getElementById('eta-progress').style.width = '10%';

    // Simulate finding ambulance
    setTimeout(() => {
        document.getElementById('tracking-status').innerHTML = '<i class="fa-solid fa-check-circle"></i> Ambulance Assigned via Backend Algorithm';
        document.getElementById('tracking-status').style.color = 'var(--success-green)';
        document.getElementById('tracking-status').style.background = 'rgba(16, 185, 129, 0.1)';

        startTimer(type === 'emergency' ? 180 : 900); // 3 mins or 15 mins
        animateMapMarker();
    }, 2500);
}

// Timer Simulation
let timerInterval;
function startTimer(durationInSeconds) {
    clearInterval(timerInterval);
    let timer = durationInSeconds;
    const display = document.getElementById('eta-timer');
    const progressBar = document.getElementById('eta-progress');
    const initialDuration = timer;

    timerInterval = setInterval(() => {
        let minutes = parseInt(timer / 60, 10);
        let seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        // Update progress bar
        const progressPercentage = ((initialDuration - timer) / initialDuration) * 100;
        progressBar.style.width = Math.max(10, progressPercentage) + '%';

        if (--timer < 0) {
            clearInterval(timerInterval);
            display.textContent = "Arrived";
            progressBar.style.width = '100%';
            document.getElementById('tracking-status').innerHTML = '<i class="fa-solid fa-location-dot"></i> Arrived at Location';
        }
    }, 1000);
}

function animateMapMarker() {
    const marker = document.getElementById('ambulance-marker');
    marker.style.transition = 'top 10s linear, left 10s linear';
    setTimeout(() => {
        marker.style.top = '90%';
        marker.style.left = '70%';
    }, 100);
}

function proceedToRouting() {
    alert("Hospital Confirmed via POST Request! Live routing details sent to ambulance driver. Proceeding to Tracking view...");
    navigateTo('tracking');
}

// Driver Interface Logic
function showDriverAlert() {
    const alertBox = document.getElementById('driver-alert');
    if (alertBox) {
        alertBox.style.display = 'block';
    }
}

function hideAlert() {
    document.getElementById('driver-alert').style.display = 'none';
}

function acceptEmergency() {
    hideAlert();
    alert("Emergency Accepted! WebSocket Payload sent back to Patient. GPS Route to patient activated.");
    const marker = document.querySelector('#driver .map-marker');
    if (marker) {
        marker.style.transition = 'top 5s ease, left 5s ease';
        setTimeout(() => {
            marker.style.top = '20%';
            marker.style.left = '80%';
        }, 500);
    }
}
