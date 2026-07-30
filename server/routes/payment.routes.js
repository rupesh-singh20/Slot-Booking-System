const express = require("express");
const router = express.Router();
const { createPayment, verifyUserPayment } = require("../controllers/payment.controller");
const { protect } = require("../middleware/auth.middleware");

router.use(protect);

router.post("/create", createPayment);
router.post("/verify", verifyUserPayment);

module.exports = router;
