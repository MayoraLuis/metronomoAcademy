const pool = require("../config/db");

const getProfesorDashboard = async (req, res) => {
  try {
    const { id } = req.params;

    const [[profesor]] = await pool.query(
      "SELECT id, nombre, email FROM usuarios WHERE id = ? AND rol = 'profesor'",
      [id]
    );

    if (!profesor) {
      return res.status(404).json({
        ok: false,
        message: "Profesor no encontrado"
      });
    }

    const [[totalClases]] = await pool.query(
      "SELECT COUNT(*) AS total FROM clases WHERE profesor_id = ?",
      [id]
    );

    const [[totalReservas]] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM reservas r
       INNER JOIN clases c ON r.clase_id = c.id
       WHERE c.profesor_id = ?`,
      [id]
    );

    const [[totalAlumnos]] = await pool.query(
      `SELECT COUNT(DISTINCT r.usuario_id) AS total
       FROM reservas r
       INNER JOIN clases c ON r.clase_id = c.id
       WHERE c.profesor_id = ?`,
      [id]
    );

    const [reservasPorClase] = await pool.query(
      `SELECT c.nombre AS clase, COUNT(r.id) AS total
       FROM clases c
       LEFT JOIN reservas r ON r.clase_id = c.id
       WHERE c.profesor_id = ?
       GROUP BY c.id, c.nombre
       ORDER BY c.nombre ASC`,
      [id]
    );

    const [misClases] = await pool.query(
      `SELECT
          c.id,
          c.nombre,
          c.descripcion,
          c.duracion_minutos,
          c.cupo_maximo,
          c.estado,
          n.nombre AS nivel
       FROM clases c
       INNER JOIN niveles n ON c.nivel_id = n.id
       WHERE c.profesor_id = ?
       ORDER BY c.nombre ASC`,
      [id]
    );

    const [alumnosPorClase] = await pool.query(
  `SELECT
      c.id AS clase_id,
      c.nombre AS clase,
      u.id AS alumno_id,
      u.nombre AS alumno,
      u.email,
      r.estado AS estado_reserva,
      h.fecha,
      h.hora
   FROM clases c
   INNER JOIN reservas r ON r.clase_id = c.id
   INNER JOIN usuarios u ON r.usuario_id = u.id
   INNER JOIN horarios h ON r.horario_id = h.id
   WHERE c.profesor_id = ?
   ORDER BY c.nombre ASC, h.fecha ASC, h.hora ASC`,
  [id]
);

    res.json({
      ok: true,
      data: {
        profesor,
        totalClases: totalClases.total,
        totalReservas: totalReservas.total,
        totalAlumnos: totalAlumnos.total,
        reservasPorClase,
        misClases,
        alumnosPorClase
      }
    });
  } catch (error) {
    console.error("Error dashboard profesor:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  getProfesorDashboard
};