import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        const res = await api.get(`/reservas/usuario/${user.id}`);
        setReservas(res.data.data);
      } catch (error) {
        console.error("Error al cargar reservas:", error);
      }
    };

    fetchReservas();
  }, []);

  return (
    <div className="page">
      <div className="container">
        <h2 style={{ marginBottom: "20px" }}>
          Mis Reservas
        </h2>

        {reservas.length === 0 ? (
          <p>No tienes reservas aún</p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {reservas.map((r) => (
              <div className="card" key={r.id}>
                <h3>{r.clase}</h3>

                <p>
                  <strong>Fecha:</strong> {r.fecha?.split("T")[0]}
                </p>

                <p>
                  <strong>Hora:</strong> {r.hora}
                </p>

                <p>
                  <strong>Estado:</strong>{" "}
                  <span style={{
                    color:
                      r.estado === "confirmada"
                        ? "#22c55e"
                        : "#facc15"
                  }}>
                    {r.estado}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;