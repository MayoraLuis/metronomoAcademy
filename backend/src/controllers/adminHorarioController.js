const pool = require("../config/db");

const getAdminHorarios = async (req, res) => {
  try {
    const [horarios] = await pool.query(`
      SELECT 
        h.id,
        h.clase_id,
        h.fecha,
        h.hora,
        h.cupos_disponibles,
        h.estado,
        c.nombre AS clase
      FROM horarios h
      INNER JOIN clases c ON h.clase_id = c.id
      ORDER BY h.fecha DESC, h.hora DESC
    `);

    res.json({ ok: true, data: horarios });
  } catch (error) {
    console.error("Error al obtener horarios:", error);
    res.status(500).json({ ok: false, message: "Error al obtener horarios" });
  }
};

const createAdminHorario = async (req, res) => {
  try {
    const { clase_id, fecha, hora, cupos_disponibles } = req.body;

    if (!clase_id || !fecha || !hora) {
      return res.status(400).json({
        ok: false,
        message: "Clase, fecha y hora son obligatorios"
      });
    }

    const [result] = await pool.query(
      `INSERT INTO horarios (clase_id, fecha, hora, cupos_disponibles, estado)
       VALUES (?, ?, ?, ?, 'disponible')`,
      [clase_id, fecha, hora, cupos_disponibles || 10]
    );

    res.status(201).json({
      ok: true,
      message: "Horario creado correctamente",
      horarioId: result.insertId
    });
  } catch (error) {
    console.error("Error al crear horario:", error);
    res.status(500).json({ ok: false, message: "Error al crear horario" });
  }
};

const updateAdminHorario = async (req, res) => {
  try {
    const { id } = req.params;
    const { clase_id, fecha, hora, cupos_disponibles, estado } = req.body;

    await pool.query(
      `UPDATE horarios
       SET clase_id = ?, fecha = ?, hora = ?, cupos_disponibles = ?, estado = ?
       WHERE id = ?`,
      [
        clase_id,
        fecha,
        hora,
        cupos_disponibles || 10,
        estado || "disponible",
        id
      ]
    );

    res.json({
      ok: true,
      message: "Horario actualizado correctamente"
    });
  } catch (error) {
    console.error("Error al actualizar horario:", error);
    res.status(500).json({ ok: false, message: "Error al actualizar horario" });
  }
};

const deleteAdminHorario = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE horarios SET estado = 'no_disponible' WHERE id = ?",
      [id]
    );

    res.json({
      ok: true,
      message: "Horario desactivado correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar horario:", error);
    res.status(500).json({ ok: false, message: "Error al eliminar horario" });
  }
};

module.exports = {
  getAdminHorarios,
  createAdminHorario,
  updateAdminHorario,
  deleteAdminHorario
};