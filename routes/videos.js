const express = require('express');
const router = express.Router();
const Video = require('../models/Video');

router.get('/videos/:lang', async (req, res) => {
  try {
    const lang = (req.params.lang || '').toLowerCase();
    const doc = await Video.findOne({ language: lang });
    if (!doc) return res.status(404).json({ error: 'Language not supported' });
    res.json({ videos: doc.videos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Admin helper (not secured) to add/update videos per language - for demo only
router.post('/videos/:lang', async (req, res) => {
  try {
    const lang = (req.params.lang || '').toLowerCase();
    const { videos } = req.body;
    if (!Array.isArray(videos)) return res.status(400).json({ error: 'videos must be an array' });
    const doc = await Video.findOneAndUpdate({ language: lang }, { videos }, { upsert: true, new: true });
    res.json({ success: true, videos: doc.videos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
