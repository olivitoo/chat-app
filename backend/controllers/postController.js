const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Create post
exports.createPost = async (req, res) => {
  try {
    const post = new Post({
      ...req.body,
      user: req.user.id
    });
    await post.save();
    await post.populate('user', 'name profileImg');
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('user', 'name profileImg').sort({ createdAt: -1 }).limit(20);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

