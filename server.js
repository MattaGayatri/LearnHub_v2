const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const db = require('./config/db');
const authRoutes = require('./routes/auth');
const videoRoutes = require('./routes/videos');

const app = express();
const PORT = process.env.PORT || 1400;

// connect to MongoDB
db.connect()
  .then(() => console.log('DB connected'))
  .catch(err => { console.error(err); process.exit(1); });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'replace_this_with_a_secure_secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: db.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

app.use('/api', authRoutes);
app.use('/api', videoRoutes);

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () =>
   console.log(`Server running at http://localhost:${PORT}`));
