const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: { type: String, required: [true, 'Playlist name is required'], trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 300, default: '' },
  cover: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }, // null = editorial playlist
  isPublic: { type: Boolean, default: false }, featured: { type: Boolean, default: false },
  songs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Song' }], // array order = playlist order
}, { timestamps: true });
schema.index({ name: 'text' });
module.exports = mongoose.model('Playlist', schema);
