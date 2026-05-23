const pool = require("../config/db");

const createReserva = async (req, res) => {
  try {
    const { usuario_id, clase_id, horario_id } = req.body;

    if (!usuario_id || !clase_id || !horario_id) {
      return res.status(400).json({
        ok: false,
        message: "usuario_id, clase_id y horario_id son obligatorios"
      });
    }

    // Verificar que el horario exista
    const [horarios] = await pool.query(
      "SELECT * FROM horarios WHERE id = ? AND estado = 'disponible'",
      [horario_id]
    );

    if (horarios.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Horario no encontrado o no disponible"
      });
    }

    const horario = horarios[0];

    // Validar cupos disponibles
    if (horario.cupos_disponibles <= 0) {
      return res.status(400).json({
        ok: false,
        message: "No hay cupos disponibles para este horario"
      });
    }

    // Validar si el usuario ya tiene reserva en ese horario
    const [existingReserva] = await pool.query(
      `SELECT id FROM reservas 
       WHERE usuario_id = ? AND horario_id = ? AND estado IN ('pendiente', 'confirmada')`,
      [usuario_id, horario_id]
    );

    if (existingReserva.length > 0) {
      return res.status(409).json({
        ok: false,
        message: "El usuario ya tiene una reserva para este horario"
      });
    }

    // Crear la reserva
    const [result] = await pool.query(
      `INSERT INTO reservas (usuario_id, clase_id, horario_id, estado)
       VALUES (?, ?, ?, 'pendiente')`,
      [usuario_id, clase_id, horario_id]
    );

    // Restar un cupo al horario
    await pool.query(
      `UPDATE horarios
       SET cupos_disponibles = cupos_disponibles - 1
       WHERE id = ?`,
      [horario_id]
    );

    // Si ya no quedan cupos, marcar como no disponible
    await pool.query(
      `UPDATE horarios
       SET estado = 'no_disponible'
       WHERE id = ? AND cupos_disponibles <= 0`,
      [horario_id]
    );

    res.status(201).json({
      ok: true,
      message: "Reserva creada correctamente",
      reservaId: result.insertId
    });
  } catch (error) {
    console.error("Error al crear reserva:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

const getReservasByUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;

    const [reservas] = await pool.query(
      `SELECT
          r.id,
          r.estado,
          r.fecha_reserva,
          c.nombre AS clase,
          h.fecha,
          h.hora,
          u.nombre AS alumno
       FROM reservas r
       INNER JOIN clases c ON r.clase_id = c.id
       INNER JOIN horarios h ON r.horario_id = h.id
       INNER JOIN usuarios u ON r.usuario_id = u.id
       WHERE r.usuario_id = ?
       ORDER BY r.fecha_reserva DESC`,
      [usuarioId]
    );

    res.json({
      ok: true,
      data: reservas
    });
  } catch (error) {
    console.error("Error al obtener reservas del usuario:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  createReserva,
  getReservasByUsuario
};