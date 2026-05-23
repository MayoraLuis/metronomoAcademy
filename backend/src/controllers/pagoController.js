const pool = require("../config/db");

const createPago = async (req, res) => {
  try {
    const { reserva_id, monto, metodo_pago } = req.body;

    if (!reserva_id || !monto || !metodo_pago) {
      return res.status(400).json({
        ok: false,
        message: "reserva_id, monto y metodo_pago son obligatorios"
      });
    }

    // Verificar que la reserva exista
    const [reservas] = await pool.query(
      "SELECT * FROM reservas WHERE id = ?",
      [reserva_id]
    );

    if (reservas.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Reserva no encontrada"
      });
    }

    // Crear pago
    const [result] = await pool.query(
      `INSERT INTO pagos (reserva_id, monto, metodo_pago, estado, fecha_pago)
       VALUES (?, ?, ?, 'pagado', NOW())`,
      [reserva_id, monto, metodo_pago]
    );

    // Actualizar estado de la reserva
    await pool.query(
      `UPDATE reservas
       SET estado = 'confirmada'
       WHERE id = ?`,
      [reserva_id]
    );

    res.status(201).json({
      ok: true,
      message: "Pago realizado correctamente",
      pagoId: result.insertId
    });

  } catch (error) {
    console.error("Error en pago:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno del servidor"
    });
  }
};

module.exports = {
  createPago
};