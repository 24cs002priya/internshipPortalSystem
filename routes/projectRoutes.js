const express = require('express');
const router = express.Router();

// GET all projects
router.get('/', (req, res) => {
    res.send('Get all projects route working!');
});

// POST a new project
router.post('/', (req, res) => {
    res.send('Create project route working!');
});

module.exports = router;