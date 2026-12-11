const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  image: String, bio: String, genres: [String], monthlyListeners: { type: Number, default: 0 },
}, { timestamps: true });
schema.index({ name: 'text', genres: 'text' });
module.exports = mongoose.model('Artist', schema);
