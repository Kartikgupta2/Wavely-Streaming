const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true, index: true },
  album: { type: mongoose.Schema.Types.ObjectId, ref: 'Album', index: true },
  genre: { type: String, index: true }, duration: { type: Number, required: true, min: 1 },
  audioUrl: { type: String, required: true }, cover: String, plays: { type: Number, default: 0 },
}, { timestamps: true });
schema.index({ title: 'text', genre: 'text' });
schema.index({ plays: -1 });
module.exports = mongoose.model('Song', schema);
