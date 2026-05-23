const express = require("express");
const router = express.Router();
const {
  createReserva,
  getReservasByUsuario
} = require("../controllers/reservaController");

router.post("/", createReserva);
router.get("/usuario/:usuarioId", getReservasByUsuario);

module.exports = router;