import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function ClassesByLevel() {
  const { nivelId } = useParams();
  const navigate = useNavigate();
  const [clases, setClases] = useState([]);

  useEffect(() => {
    const fetchClases = async () => {
      try {
        const response = await api.get(`/clases/nivel/${nivelId}`);
        setClases(response.data.data);
      } catch (error) {
        console.error("Error al cargar clases:", error);
      }
    };

    fetchClases();
  }, [nivelId]);

  const getImagenClase = (imagen) => {
    if (!imagen) {
      return "https://images.unsplash.com/photo-1511379938547-c1f69419868d";
    }

    if (imagen.startsWith("http")) {
      return imagen;
    }

    return `http://localhost:4000/uploads/clases/${imagen}`;
  };

  return (
    <div className="page">
      <div className="container">
        <h2 style={{ marginBottom: "20px" }}>Clases por nivel</h2>

        <div className="grid-cards">
          {clases.map((clase) => (
            <div
              className="card"
              key={clase.id}
              style={{ padding: 0, overflow: "hidden" }}
            >
              <img
                src={getImagenClase(clase.imagen)}
                alt={clase.nombre}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover"
                }}
              />

              <div style={{ padding: "20px" }}>
                <h3>{clase.nombre}</h3>

                <p style={{ marginTop: "10px", color: "#cbd5e1" }}>
                  {clase.descripcion}
                </p>

                <p style={{ marginTop: "10px" }}>
                  <strong>Profesor:</strong> {clase.profesor}
                </p>

                <p>
                  <strong>Nivel:</strong> {clase.nivel}
                </p>

                <p>
                  <strong>Duración:</strong> {clase.duracion_minutos} min
                </p>

                <button
                  style={{ marginTop: "15px" }}
                  onClick={() => navigate(`/horarios/${clase.id}`)}
                >
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>

        {clases.length === 0 && (
          <p>No hay clases disponibles para este nivel.</p>
        )}
      </div>
    </div>
  );
}

export default ClassesByLevel;