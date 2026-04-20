const router = require("express").Router();
const {
  createStats,
  getStats,
  updateStats,
  deleteStats
} = require("../controllers/statsController");

const auth = require("../middleware/auth");

router.post("/", auth, createStats);
router.get("/:username", getStats);
router.put("/:id", auth, updateStats);
router.delete("/:id", auth, deleteStats);

module.exports = router;