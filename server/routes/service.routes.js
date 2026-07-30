const express = require("express");
const router = express.Router();
const { getAllServices, getServiceById } = require("../controllers/service.controller");

router.get("/", getAllServices);
router.get("/:id", getServiceById);

module.exports = router;
