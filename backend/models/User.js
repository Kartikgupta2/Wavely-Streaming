const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const ref = (m) => [{ type: mongoose.Schema.Types.ObjectId, ref: m }];
const schema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8, select: false },
  avatar: { type: String, default: '' },
  likedSongs: ref('Song'), savedAlbums: ref('Album'), followedArtists: ref('Artist'), savedPlaylists: ref('Playlist'),
  searchHistory: { type: [String], default: [] },
}, { timestamps: true });
schema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});
schema.methods.comparePassword = function (plain) { return bcrypt.compare(plain, this.password); };
schema.set('toJSON', { transform: (d, r) => { delete r.password; delete r.__v; return r; } });
module.exports = mongoose.model('User', schema);
