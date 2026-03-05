const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

// Route to get dashboard counts (Total Students, Applied, Offers)
router.get('/stats', facultyController.getCoordinatorStats);

// Route to get filtered student lists
router.get('/list', facultyController.getStudentsByCategory);

// Optional: Route for faculty to add a new internship
// router.post('/add-internship', facultyController.addInternship);

module.exports = router;