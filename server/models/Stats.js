const mongoose = require("mongoose");

const StatsSchema = new mongoose.Schema({
  username: { type: String, required: true },
  killerKills: Number,
  survivorEscapes: Number,
  hoursPlayed: Number,
  rank: Number,
}, { timestamps: true });

module.exports = mongoose.model("Stats", StatsSchema);