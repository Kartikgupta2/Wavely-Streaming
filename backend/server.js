require('dns').setServers(['8.8.8.8', '1.1.1.1']); // fixes SRV lookup failures on some networks
require('dotenv').config();
const app = require('./app'), connectDB = require('./config/db');
for (const k of ['MONGO_URI', 'JWT_SECRET']) if (!process.env[k]) { console.error(`Missing env var ${k}`); process.exit(1); }
connectDB().then(() => app.listen(process.env.PORT || 5000, () => console.log(`API on :${process.env.PORT || 5000}`)))
  .catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
