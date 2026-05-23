import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function TeacherDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [data, setData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get(`/profesor/dashboard/${user.id}`);
        setData(res.data.data);
      } catch (error) {
        console.error("Error al cargar dashboard profesor:", error);
        setErrorMessage("No se pudieron cargar los datos del profesor");
      }
    };

    if (user?.id) {
      fetchDashboard();
    } else {
      setErrorMessage("No se encontró el usuario en la sesión");
    }
  }, [user?.id]);

  if (errorMessage) {
    return (
      <div className="page">
        <div className="container">
          <div className="card">
            <h1>Dashboard Profesor</h1>
            <p style={{ marginTop: "20px", color: "#ef4444" }}>
              {errorMessage}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="page">
        <div className="container">
          <div className="card">
            <h1>Dashboard Profesor</h1>
            <p style={{ marginTop: "20px" }}>Cargando datos...</p>
          </div>
        </div>
      </div>
    );
  }

  const chartData = (data.reservasPorClase || []).map((item) => ({
    name: item.clase,
    total: Number(item.total)
  }));

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "10px" }}>Dashboard Profesor</h1>

        <p style={{ marginBottom: "25px" }}>
          Bienvenido, <strong>{data.profesor?.nombre}</strong>
        </p>

        <div className="grid-cards" style={{ marginBottom: "30px" }}>
          <div className="card">
            <h3>Mis Clases</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalClases}
            </p>
          </div>

          <div className="card">
            <h3>Total Reservas</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalReservas}
            </p>
          </div>

          <div className="card">
            <h3>Alumnos Únicos</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalAlumnos}
            </p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "30px" }}>
          <h3 style={{ marginBottom: "15px" }}>Reservas por Clase</h3>

          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="total" fill="#d4a017" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "15px" }}>Mis Clases Asignadas</h3>

          {(data.misClases || []).length === 0 ? (
            <p>No tienes clases asignadas aún.</p>
          ) : (
            <div className="grid-cards">
              {data.misClases.map((clase) => (
                <div
                  key={clase.id}
                  style={{
                    background: "var(--secondary)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    padding: "16px",
                    borderRadius: "12px"
                  }}
                >
                  <h4>{clase.nombre}</h4>

                  <p style={{ marginTop: "10px" }}>
                    {clase.descripcion || "Sin descripción"}
                  </p>

                  <p style={{ marginTop: "10px" }}>
                    <strong>Nivel:</strong> {clase.nivel}
                  </p>

                  <p>
                    <strong>Duración:</strong> {clase.duracion_minutos} min
                  </p>

                  <p>
                    <strong>Cupo máximo:</strong> {clase.cupo_maximo}
                  </p>

                  <p>
                    <strong>Estado:</strong>{" "}
                    <span
                      style={{
                        color:
                          clase.estado === "activa" ? "#22c55e" : "#ef4444",
                        fontWeight: "bold"
                      }}
                    >
                      {clase.estado}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: "30px" }}>
          <h3 style={{ marginBottom: "15px" }}>
            Alumnos Inscritos por Clase
          </h3>

          {(data.alumnosPorClase || []).length === 0 ? (
            <p>No hay alumnos inscritos en tus clases.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Clase</th>
                    <th>Alumno</th>
                    <th>Correo</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {data.alumnosPorClase.map((item, index) => (
                    <tr key={index}>
                      <td>{item.clase}</td>
                      <td>{item.alumno}</td>
                      <td>{item.email}</td>
                      <td>{item.fecha?.split("T")[0]}</td>
                      <td>{item.hora}</td>
                      <td>
                        <span
                          style={{
                            color:
                              item.estado_reserva === "confirmada"
                                ? "#22c55e"
                                : "#facc15",
                            fontWeight: "bold"
                          }}
                        >
                          {item.estado_reserva}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;