const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authcontroller');

// Route for registering a new user
router.post('/register', registerUser);

// Route for logging in
router.post('/login', loginUser);

module.exports = router;