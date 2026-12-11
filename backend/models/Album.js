const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true, index: true },
  cover: String, releaseDate: { type: Date, required: true },
  type: { type: String, enum: ['album', 'single'], default: 'album' }, genre: String,
}, { timestamps: true });
schema.index({ title: 'text' });
schema.index({ releaseDate: -1 });
module.exports = mongoose.model('Album', schema);
