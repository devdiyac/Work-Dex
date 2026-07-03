const User = require('../models/User');

// @desc    Update user settings
// @route   PUT /api/user/settings
// @access  Private
const updateUserSettings = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.settings = {
      ...user.settings.toObject(),
      ...req.body
    };

    await user.save();

    res.json({ success: true, settings: user.settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user stats
// @route   PUT /api/user/stats
// @access  Private
const updateUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.stats = {
      ...user.stats.toObject(),
      ...req.body
    };

    await user.save();

    res.json({ success: true, stats: user.stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  updateUserSettings,
  updateUserStats
};
