import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Levels() {
  const [niveles, setNiveles] = useState([]);

  useEffect(() => {
    const fetchNiveles = async () => {
      try {
        const response = await api.get("/niveles");
        setNiveles(response.data.data);
      } catch (error) {
        console.error("Error al cargar niveles:", error);
      }
    };

    fetchNiveles();
  }, []);

  return (
    <div className="page">
      <div className="container">
        <h2 style={{ marginBottom: "20px" }}>Niveles Disponibles</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {niveles.map((nivel) => (
            <div className="card" key={nivel.id}>
              <h3>{nivel.nombre}</h3>
              <p style={{ marginTop: "10px" }}>{nivel.descripcion}</p>
              <Link to={`/clases/${nivel.id}`}>
                <button style={{ marginTop: "15px" }}>Ver clases</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Levels;