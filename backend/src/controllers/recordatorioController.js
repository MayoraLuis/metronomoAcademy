const pool = require("../config/db");

const getRecordatorios = async (req, res) => {
  try {
    const [recordatorios] = await pool.query(`
      SELECT 
        r.id AS reserva_id,
        u.nombre AS alumno,
        u.telefono,
        c.nombre AS clase,
        h.fecha,
        h.hora,
        p.nombre AS profesor,
        r.estado
      FROM reservas r
      INNER JOIN usuarios u ON r.usuario_id = u.id
      INNER JOIN clases c ON r.clase_id = c.id
      INNER JOIN horarios h ON r.horario_id = h.id
      INNER JOIN usuarios p ON c.profesor_id = p.id
      WHERE r.estado = 'confirmada'
      ORDER BY h.fecha ASC, h.hora ASC
    `);

    res.json({
      ok: true,
      data: recordatorios
    });
  } catch (error) {
    console.error("Error al obtener recordatorios:", error);
    res.status(500).json({
      ok: false,
      message: "Error al obtener recordatorios"
    });
  }
};

module.exports = {
  getRecordatorios
};