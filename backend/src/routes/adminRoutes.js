const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getUsuariosGestion,
  resetUserPassword,
  cambiarEstadoUsuario,
  exportKpisExcel
} = require("../controllers/adminController");

router.get("/dashboard", getDashboard);
router.get("/usuarios", getUsuariosGestion);
router.put("/usuarios/:id/reset-password", resetUserPassword);
router.get("/kpis/excel", exportKpisExcel);
router.put("/usuarios/:id/estado", cambiarEstadoUsuario);
    
module.exports = router;