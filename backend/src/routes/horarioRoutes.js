const express = require("express");
const router = express.Router();
const { getHorariosByClase } = require("../controllers/horarioController");

router.get("/clase/:claseId", getHorariosByClase);

module.exports = router;