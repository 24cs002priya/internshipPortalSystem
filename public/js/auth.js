// Function for Registration
async function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const userId = document.getElementById('userId').value;
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, userId, email, role, password })
        });

        const data = await response.json(); // Read response body

        if (response.ok) {
            showAlert("Account created successfully!", "success");
            setTimeout(() => {
                window.location.href = '/pages/login.html';
            }, 1500);
        } else {
            triggerShake();
            showAlert("Registration failed: " + (data.message || data.error), "error");
        }
    } catch (err) {
        triggerShake();
        console.error("Error:", err);
        showAlert("An error occurred during registration.", "error");
    }
}

// Function for Login
async function loginUser(event) {
    event.preventDefault();
    const userId = document.getElementById('userId').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, password })
        });

        const data = await response.json(); 

        if (response.ok) {
            // Store user data for the dashboard to use
            localStorage.setItem('userId', data.userId); 
            localStorage.setItem('userName', data.name);
            localStorage.setItem('userRole', data.role);
            localStorage.setItem('token', data.token); // Store token for authenticated requests
            
            showAlert("Welcome, " + data.name, "success");

            // Redirect based on role
          if (data.role === 'mentor' || data.role === 'coordinator' || data.role === 'faculty') {
        window.location.href = '/pages/coordash.html';
            } else if (data.role === 'student') {
                window.location.href = '/pages/student-dash.html';
            } else {
                window.location.href = '/pages/student-dash.html'; // Default
            }
        } else {
            triggerShake();
            showAlert(data.message || "Login failed", "error");
        }
    } catch (err) {
        triggerShake();
        console.error("Login Error:", err);
        showAlert("Server connection failed.", "error");
    }
}

// --- UI HELPER FUNCTIONS ---

function showAlert(message, type) {
    // Simple alert. You can replace this with a custom Toast notification later.
    alert(message);
}

function triggerShake() {
    const container = document.querySelector('.auth-container') || document.querySelector('form');
    if (container) {
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 400);
    }
}