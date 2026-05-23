const express = require("express");
const router = express.Router();
const { getProfesorDashboard } = require("../controllers/profesorController");

router.get("/dashboard/:id", getProfesorDashboard);

module.exports = router;