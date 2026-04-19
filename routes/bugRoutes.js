const express = require("express");
const router = express.Router();
const { analyzeBug, getAllBugs } = require("../controllers/bugController");

router.post("/analyze", analyzeBug);
router.get("/bugs", getAllBugs);

module.exports = router;