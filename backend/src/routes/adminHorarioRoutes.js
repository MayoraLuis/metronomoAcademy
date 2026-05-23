const express = require("express");
const router = express.Router();

const {
  getAdminHorarios,
  createAdminHorario,
  updateAdminHorario,
  deleteAdminHorario
} = require("../controllers/adminHorarioController");

router.get("/", getAdminHorarios);
router.post("/", createAdminHorario);
router.put("/:id", updateAdminHorario);
router.delete("/:id", deleteAdminHorario);

module.exports = router;