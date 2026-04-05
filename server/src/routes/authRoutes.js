const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, updateProfile, getUsers } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/me').get(protect, getMe).put(protect, updateProfile);
router.route('/users').get(protect, authorize('Admin'), getUsers);

module.exports = router;
