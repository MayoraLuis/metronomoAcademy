const express = require("express");
const router = express.Router();
const { createPago } = require("../controllers/pagoController");

router.post("/", createPago);

module.exports = router;