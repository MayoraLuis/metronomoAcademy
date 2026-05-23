const pool = require("../config/db");

const getHorariosByClase = async (req, res) => {
  try {
    const { claseId } = req.params;

    const [horarios] = await pool.query(
      `SELECT 
          h.id,
          h.fecha,
          h.hora,
          h.cupos_disponibles,
          h.estado,
          c.nombre AS clase
       FROM horarios h
       INNER JOIN clases c ON h.clase_id = c.id
       WHERE h.clase_id = ? AND h.estado = 'disponible'
       ORDER BY h.fecha ASC, h.hora ASC`,
      [claseId]
    );

    res.json({
      ok: true,
      data: horarios
    });
  } catch (error) {
    console.error("Error al obtener horarios:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  getHorariosByClase
};