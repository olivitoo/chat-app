const express = require('express');
const auth = require('../middleware/auth');
const { createStory, getStories } = require('../controllers/storyController');

const router = express.Router();

router.post('/', auth, createStory);
router.get('/', getStories);

module.exports = router;

