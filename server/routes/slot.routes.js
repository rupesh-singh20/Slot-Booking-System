const express = require("express");
const router = express.Router();
const { getSlots } = require("../controllers/slot.controller");

// Public route — no authentication needed to check available slots
router.get("/available", getSlots);

module.exports = router;
