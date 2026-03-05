const db = require('../db');

exports.getCoordinatorStats = (req, res) => {
    const sql = `
        SELECT 
            (SELECT COUNT(*) FROM users WHERE role = 'student') as total_students,
            (SELECT COUNT(*) FROM applications) as total_apps,
            (SELECT COUNT(*) FROM applications WHERE status = 'Accepted') as total_offers
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results[0]);
    });
};

exports.getStudentsByCategory = (req, res) => {
    const category = req.query.type; // 'Has Offer', 'Applied', 'Yet to Apply'
    const sql = "SELECT * FROM student_status_view WHERE category = ?";
    
    db.query(sql, [category], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

// Function to add a new internship opportunity
exports.addInternship = (req, res) => {
    const { company_name, role, description, eligibility, stipend, deadline } = req.body;
    const sql = "INSERT INTO internships (company_name, role, description, eligibility, stipend, deadline) VALUES (?,?,?,?,?,?)";
    
    db.query(sql, [company_name, role, description, eligibility, stipend, deadline], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Internship added successfully!" });
    });
};