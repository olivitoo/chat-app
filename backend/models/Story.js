const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  text: String,
  image: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  expiresAt: {
    type: Date,
    default: Date.now,
    expires: '24h'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Story', storySchema);

