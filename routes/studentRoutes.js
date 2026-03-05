const express = require('express');
const router = express.Router();
const User = require('../models/user'); // Assuming your model file is here
// Note: We don't need 'db' if we use Mongoose models

router.get('/dashboard', async (req, res) => {
    try {
        // In a Mongoose setup, we use the Model to find data
        // For a simple dashboard, we can count documents
        const totalStudents = await User.countDocuments({ role: 'student' });
        
        // Since you are using Mongoose, you likely don't have an 
        // 'internships' or 'applications' model yet. 
        // I will provide mock numbers for now so your dashboard doesn't crash.
        
        res.json({
            summary: {
                companiesViewed: 12,      // Mock data
                applicationsSent: 4,      // Mock data
                offersReceived: 1,        // Mock data
                profileCompletion: 85     // Mock data
            },
            activities: [
                { action: "Logged in successfully", formattedTime: "Just now" },
                { action: "Viewed Google Internship", formattedTime: "1 hour ago" }
            ]
        });
    } catch (err) {
        console.error("Dashboard Error:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;

// const sql = `
//         SELECT 
//             (SELECT COUNT(*) FROM internships) as companiesViewed,
//             (SELECT COUNT(*) FROM applications) as applicationsSent,
//             (SELECT COUNT(*) FROM applications WHERE status = 'Accepted') as offersReceived,
//             85 as profileCompletion
//     `;