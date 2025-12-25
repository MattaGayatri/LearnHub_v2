const mongoose = require('mongoose');
const VideoSchema = new mongoose.Schema({
  language: { type: String, required: true, unique: true },
  videos: { type: [String], default: [] }
});
module.exports = mongoose.model('Video', VideoSchema);
