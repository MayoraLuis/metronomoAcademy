import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function Payment() {
  const { reservaId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    monto: 25,
    metodo_pago: "Tarjeta"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/pagos", {
        reserva_id: Number(reservaId),
        monto: Number(form.monto),
        metodo_pago: form.metodo_pago
      });

      setMessage(response.data.message || "Pago realizado correctamente");

      setTimeout(() => {
        navigate(`/confirmacion/${reservaId}`);
      }, 1200);
    } catch (error) {
      console.error("Error al procesar pago:", error);
      setMessage(
        error.response?.data?.message || "Error al realizar el pago"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "500px" }}>
        <div className="card">
          <h2>Realizar Pago</h2>

          <p style={{ marginTop: "10px" }}>
            <strong>Reserva:</strong> #{reservaId}
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              name="monto"
              placeholder="Monto"
              value={form.monto}
              onChange={handleChange}
              min="1"
              required
            />

            <select
              name="metodo_pago"
              value={form.metodo_pago}
              onChange={handleChange}
            >
              <option value="Tarjeta">Tarjeta</option>
              <option value="Transferencia">Transferencia</option>
              <option value="Efectivo">Efectivo</option>
            </select>

            <button type="submit" disabled={loading}>
              {loading ? "Procesando..." : "Pagar ahora"}
            </button>
          </form>

          {message && (
            <p style={{ marginTop: "15px", color: "#38bdf8" }}>
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Payment;