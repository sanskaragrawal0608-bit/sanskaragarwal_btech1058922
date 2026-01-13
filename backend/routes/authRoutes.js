const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  getMe, 
  updateUserProfile, 
  deleteUserProfile 
} = require('../controllers/authcontroller');

const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateUserProfile);   // <--- New Route
router.delete('/profile', protect, deleteUserProfile); // <--- New Route

module.exports = router;