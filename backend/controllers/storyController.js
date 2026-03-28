const Story = require('../models/Story');
const auth = require('../middleware/auth');

// Create story
exports.createStory = async (req, res) => {
  try {
    const story = new Story({
      ...req.body,
      user: req.user.id,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
    });
    await story.save();
    await story.populate('user', 'name profileImg');
    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get stories
exports.getStories = async (req, res) => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() }
    }).populate('user', 'name profileImg').sort({ createdAt: -1 });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

