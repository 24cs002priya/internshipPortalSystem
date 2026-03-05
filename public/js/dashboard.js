// public/js/dashboard.js

// Function to fetch and display dashboard data
const fetchDashboardData = () => {
    // API call to the Node.js backend route
    fetch('/api/student/dashboard')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Failed to fetch dashboard data. Status: ${response.status}`);
        }
        return response.json(); // Convert response to JSON
    })
    .then(data => {
        // --- Data Fetch Success ---
        console.log("Dashboard data received:", data);

        // Populate summary statistics
        populateStats(data.summary);

        // Populate recent activity list
        populateActivities(data.activities);
    })
    .catch(error => {
        // --- Data Fetch Failure ---
        console.error("Error fetching dashboard data:", error);
        // You could handle the error by displaying a message on the UI
    });
};

// --- Helper Functions to Render Data to HTML ---

// Populate the statistics grid with fetched numbers
const populateStats = (summaryData) => {
    const statsGrid = document.getElementById('statsGrid');
    if (!statsGrid || !summaryData) return;

    // Clear existing placeholder content
    statsGrid.innerHTML = '';

    // Array of objects representing each stat card to reduce repetitive code
    const statsToRender = [
        { label: "Companies Viewed", value: summaryData.companiesViewed, type: "viewed" },
        { label: "Applications Sent", value: summaryData.applicationsSent, type: "applied" },
        { label: "Offers Received", value: summaryData.offersReceived, type: "offer" },
        { label: "Profile Completion", value: `${summaryData.profileCompletion}%`, type: "profile" }
    ];

    // Build the HTML for each stat card
    statsToRender.forEach(stat => {
        const statCard = `
            <div class="stat-card">
                <h3>${stat.label}</h3>
                <p class="stat-number">${stat.value}</p>
                </div>
        `;
        // Insert the card HTML into the grid
        statsGrid.innerHTML += statCard;
    });
};

// Populate the recent activities list
const populateActivities = (activitiesArray) => {
    const activityList = document.getElementById('activityList');
    if (!activityList || !activitiesArray) return;

    // Clear existing content
    activityList.innerHTML = '';

    // Handle case where there are no activities
    if (activitiesArray.length === 0) {
        activityList.innerHTML = '<li>No recent activity to show.</li>';
        return;
    }

    // Build the HTML for each activity item
    activitiesArray.forEach(activity => {
        // Map action text to the correct dot color class (defined in CSS)
        const dotColor = getDotColorClass(activity.action);

        const activityItem = `
            <li class="activity-item">
                <div class="activity-dot ${dotColor}"></div>
                <div class="activity-details">
                    <span class="activity-action">${activity.action}</span>
                    <span class="activity-time">${activity.formattedTime}</span>
                </div>
            </li>
        `;
        activityList.innerHTML += activityItem;
    });
};

// Small function to map activity text to a specific color class
const getDotColorClass = (actionText) => {
    const lowerAction = actionText.toLowerCase();
    if (lowerAction.includes('applied')) return 'dot-applied'; // Yellow
    if (lowerAction.includes('viewed')) return 'dot-viewed'; // Blue
    if (lowerAction.includes('uploaded')) return 'dot-uploaded'; // Green
    if (lowerAction.includes('updated')) return 'dot-updated'; // Green
    return 'dot-generic'; // Default, grey
};

// Start fetching data when the page finishes loading
document.addEventListener('DOMContentLoaded', fetchDashboardData);