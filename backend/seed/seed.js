// Run: npm run seed   (wipes catalog collections, keeps users)
require('dns').setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const mongoose = require('mongoose');
const Artist = require('../models/Artist'), Album = require('../models/Album'), Song = require('../models/Song'), Playlist = require('../models/Playlist'), History = require('../models/ListeningHistory');
// Demo audio: SoundHelix royalty-free samples (all songs/artists below are fictional). Artwork: picsum.photos placeholders.
const audio = (i) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(i % 16) + 1}.mp3`;
const art = (seed) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/600`;
const artists = [ // [name, genre, listeners]
  ['Aarav Kapoor', 'Bollywood', 9200000], ['Meera Sethi', 'Bollywood', 8100000], ['Jaspreet Brar', 'Punjabi', 7400000], ['Harman Gill', 'Punjabi', 5200000],
  ['Ira Narang', 'Indian Indie', 3100000], ['Dev Mehra', 'Lo-fi', 2800000], ['Luna Harper', 'English Pop', 12500000], ['The Tidewalkers', 'English Pop', 6700000],
  ['Voltage Kids', 'Rock', 4300000], ['Kairo Beats', 'Hip-Hop', 5900000], ['Neon Arcade', 'Electronic', 3600000], ['Mira Solis', 'Lo-fi', 1900000],
  ['Riya Malhotra', 'Bollywood', 6800000], ['Sunny Dhillon', 'Punjabi', 4600000], ['Zoya Mirza', 'Indian Indie', 2400000], ['Aria Vale', 'English Pop', 8800000],
];
const albums = [ // [title, artistIdx, songs[]]
  ['Dil Ki Baatein', 0, ['Dil Ki Baatein', 'Tere Bina Raat', 'Ishq Ka Rang', 'Chandni Raat']],
  ['Baarish Wali Shaam', 1, ['Baarish Wali Shaam', 'Yaadon Ki Gali', 'Rangrez Dil', 'Mohabbat Mubarak']],
  ['Chakk De Dhol', 2, ['Chakk De Dhol', 'Gaddi Te Nach', 'Jatt Da Swag']],
  ['Ludhiana Nights', 3, ['Sunset on Ludhiana', 'Yaar Mera Superstar', 'Bhangra Boom']],
  ['Safarnama', 4, ['Safarnama', 'Chai aur Chandni', 'Mere Shehar Ki Wavely']],
  ['Chai & Lofi', 5, ['Masala Morning', 'Window Seat', 'Slow Tea', 'Monsoon Mood']],
  ['Midnight Skyline', 6, ['Midnight Skyline', 'Golden Hour', 'Hearts on Fire', 'Afterglow']],
  ['Coral', 7, ['Tidepool', 'Summer Static', 'Seashell Radio']],
  ['Fast Lane', 8, ['Redline', 'Thunder Road', 'Run Wild']],
  ['Concrete Poems', 9, ['Block Party', 'Midnight Verse', 'City Kings']],
  ['Neon City', 10, ['Neon Rain', 'Overdrive', 'Orbit']],
  ['Stillwater', 11, ['Still Water', 'Deep Breath', 'Drift']],
  ['Tum Hi Se', 12, ['Tum Hi Se', 'Dhadkan', 'Raat Ki Rani', 'Pehli Baarish']],
  ['Desi Swag', 13, ['Desi Swag', 'Lassi Lover', 'Pind Di Shaan', 'Dhol Wale']],
  ['Dhoop Chhaon', 14, ['Dhoop Chhaon', 'Neend Ki Gali', 'Subah Ka Raag']],
  ['Moonlight Drive', 15, ['Moonlight Drive', 'Paper Hearts', 'Velvet Skies', 'Last Dance']],
  ['Wild Engines', 8, ['Wild Engines', 'Iron Heart', 'Skyfall Riot']],
  ['Pulse Garden', 10, ['Pulse Garden', 'Night Circuit', 'Laser Bloom']],
];
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Artist, Album, Song, Playlist, History].map((m) => m.deleteMany({})));
  const A = await Artist.insertMany(artists.map(([name, g, l]) => ({ name, genres: [g], image: art('artist-' + name), bio: `${name} is a ${g} artist with a loyal following.`, monthlyListeners: l })));
  const B = await Album.insertMany(albums.map(([title, a], i) => ({ title, artist: A[a]._id, type: 'album', genre: artists[a][1], cover: art('album-' + title), releaseDate: new Date(2026, 11 - (i % 12), 3 + i) })));
  let n = 0; const rows = [];
  albums.forEach(([, a, songs], bi) => songs.forEach((title, k) => {
    rows.push({ title, artist: A[a]._id, album: B[bi]._id, genre: artists[a][1], duration: 280 + ((n * 41) % 160), audioUrl: audio(n), cover: B[bi].cover, plays: Math.floor(artists[a][2] / 40 / (k + 1) + Math.random() * 20000) });
    n++;
  }));
  const S = await Song.insertMany(rows);
  const by = (...g) => S.filter((s) => g.includes(s.genre)).map((s) => s._id);
  const top = (ids, c = 8) => ids.slice(0, c);
  await Playlist.insertMany([
    ['Bollywood Blockbusters', 'Dil se desi: the biggest Hindi tracks', by('Bollywood'), 'bolly'],
    ['English Chart Toppers', 'Hollywood-style pop, rock and hip-hop hits', by('English Pop', 'Rock', 'Hip-Hop'), 'english'],
    ['Punjabi Beats', 'Bhangra and Punjabi swag', by('Punjabi'), 'punjabi'],
    ['Desi Indie', 'Fresh independent Indian sound', by('Indian Indie', 'Lo-fi'), 'indie'],
    ['Lo-fi Chai Time', 'Slow it down with warm lo-fi', by('Lo-fi'), 'lofi'],
    ['Workout Mix', 'High energy, no breaks', by('Rock', 'Hip-Hop', 'Electronic', 'Punjabi'), 'gym'],
    ['Romantic Evenings', 'Love songs for late nights', by('Bollywood', 'English Pop'), 'love'],
    ['Road Trip', 'Windows down, volume up', by('Electronic', 'Rock', 'English Pop', 'Punjabi'), 'road'],
    ['Party Anthems', 'Dance floor fillers', by('Punjabi', 'Electronic', 'English Pop', 'Bollywood'), 'party'],
    ['Late Night Chill', 'Slow down and unwind', by('Lo-fi', 'Indian Indie', 'English Pop'), 'chill'],
  ].map(([name, description, ids, k]) => ({ name, description, songs: top(ids, 10), cover: art('pl-' + k), isPublic: true, featured: true, owner: null })));
  console.log(`Seeded ${A.length} artists, ${B.length} albums, ${S.length} songs, 10 playlists`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
