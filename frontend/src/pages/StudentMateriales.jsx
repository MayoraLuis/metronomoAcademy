import { useEffect, useState } from "react";
import api from "../services/api";

function StudentMateriales() {
  const [materiales, setMateriales] = useState([]);

  useEffect(() => {
    const cargarMateriales = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        const res = await api.get(`/materiales/alumno/${user.id}`);
        setMateriales(res.data.data);
      } catch (error) {
        console.error("Error al cargar materiales:", error);
      }
    };

    cargarMateriales();
  }, []);

  const abrirMaterial = (m) => {
    if (m.archivo) {
      const archivo = encodeURIComponent(m.archivo);

      window.open(
        `http://localhost:4000/uploads/materiales/${archivo}`,
        "_blank"
      );
    } else if (m.enlace) {
      window.open(m.enlace, "_blank");
    } else {
      alert("Este material no tiene archivo o enlace disponible");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "20px" }}>
          Material de Estudio
        </h1>

        <div className="card">
          {materiales.length === 0 ? (
            <p>
              No tienes materiales disponibles. Primero debes inscribirte y confirmar una clase.
            </p>
          ) : (
            materiales.map((m) => (
              <div
                key={m.id}
                className="material-card"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                  padding: "15px",
                  borderRadius: "10px",
                  marginTop: "15px",
                  color: "var(--text)"
                }}
              >
                <h3>{m.titulo}</h3>

                <p style={{ color: "var(--muted)" }}>
                  {m.descripcion}
                </p>

                <p>
                  <strong>Clase:</strong> {m.clase}
                </p>

                <p>
                  <strong>Tipo:</strong> {m.tipo}
                </p>

                <p>
                  <strong>Profesor:</strong>{" "}
                  {m.profesor || "Academia"}
                </p>

                <button
                  style={{ marginTop: "10px" }}
                  onClick={() => abrirMaterial(m)}
                >
                  Abrir material
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentMateriales;