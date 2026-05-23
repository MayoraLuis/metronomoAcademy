import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function Schedule() {
  const { claseId } = useParams();
  const navigate = useNavigate();

  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchHorarios = async () => {
      try {
        const response = await api.get(`/horarios/clase/${claseId}`);
        setHorarios(response.data.data || []);
      } catch (error) {
        console.error("Error al cargar horarios:", error);
        setMessage("No se pudieron cargar los horarios");
      } finally {
        setLoading(false);
      }
    };

    fetchHorarios();
  }, [claseId]);

  const reservarHorario = async (horario) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setMessage("Debes iniciar sesión para reservar");
        navigate("/login");
        return;
      }

      const response = await api.post("/reservas", {
        usuario_id: user.id,
        clase_id: Number(claseId),
        horario_id: horario.id
      });
     setMessage(response.data.message || "Reserva creada correctamente");

setTimeout(() => {
  navigate(`/pago/${response.data.reservaId}`);
      
      }, 1200);
    } catch (error) {
      console.error("Error al reservar:", error);
      setMessage(
        error.response?.data?.message || "Error al crear la reserva"
      );
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h2 style={{ marginBottom: "20px" }}>Horarios disponibles</h2>

        {message && (
          <p style={{ marginBottom: "20px", color: "#38bdf8" }}>
            {message}
          </p>
        )}

        {loading ? (
          <p>Cargando horarios...</p>
        ) : horarios.length === 0 ? (
          <p>No hay horarios disponibles para esta clase.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px"
            }}
          >
            {horarios.map((horario) => (
              <div className="card" key={horario.id}>
                <h3>{horario.clase}</h3>

                <p style={{ marginTop: "10px" }}>
                  <strong>Fecha:</strong> {horario.fecha?.split("T")[0]}
                </p>

                <p>
                  <strong>Hora:</strong> {horario.hora}
                </p>

                <p>
                  <strong>Cupos disponibles:</strong> {horario.cupos_disponibles}
                </p>

                <button
                  style={{ marginTop: "15px" }}
                  onClick={() => reservarHorario(horario)}
                >
                  Reservar este horario
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Schedule;