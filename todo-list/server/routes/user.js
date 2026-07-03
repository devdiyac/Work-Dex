const express = require('express');
const { updateUserSettings, updateUserStats } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.put('/settings', updateUserSettings);
router.put('/stats', updateUserStats);

module.exports = router;
