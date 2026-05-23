const express = require("express");
const router = express.Router();

const {
  getRecordatorios
} = require("../controllers/recordatorioController");

router.get("/", getRecordatorios);

module.exports = router;