const Stats = require("../models/Stats");

exports.createStats = async (req, res) => {
  try {
    const stats = new Stats(req.body);
    await stats.save();
    res.json(stats);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getStats = async (req, res) => {
  const stats = await Stats.findOne({ username: req.params.username });
  res.json(stats);
};

exports.updateStats = async (req, res) => {
  const stats = await Stats.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(stats);
};

exports.deleteStats = async (req, res) => {
  await Stats.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};