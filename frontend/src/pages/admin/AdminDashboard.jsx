import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function AdminDashboard() {
  const [data, setData] = useState(null);

  const descargarExcel = async () => {
    try {
      const response = await api.get("/admin/kpis/excel", {
        responseType: "blob"
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", "kpis_metronomo_academy.xlsx");
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al descargar Excel:", error);
      alert("No se pudo descargar el Excel");
    }
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        setData(res.data.data);
      } catch (error) {
        console.error("Error al cargar dashboard:", error);
      }
    };

    fetchDashboard();
  }, []);

  if (!data) {
    return (
      <div className="page">
        <div className="container">
          <h1>Dashboard Administrador</h1>
          <p style={{ marginTop: "20px" }}>Cargando datos...</p>
        </div>
      </div>
    );
  }

  const roleChartData = data.usuariosPorRol.map((item) => ({
    name: item.rol,
    total: Number(item.total)
  }));

  const bookingChartData = data.reservasPorEstado.map((item) => ({
    name: item.estado,
    total: Number(item.total)
  }));

  const paymentChartData = data.pagosPorMetodo.map((item) => ({
    name: item.metodo_pago,
    total: Number(item.total)
  }));

  const pieColors = ["#7c3aed", "#38bdf8", "#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "15px" }}>Dashboard Administrador</h1>

        <button
          onClick={descargarExcel}
          style={{
            maxWidth: "260px",
            marginBottom: "25px",
            background: "#22c55e"
          }}
        >
          Descargar Excel KPIs
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "30px"
          }}
        >
          <div className="card">
            <h3>Total Usuarios</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalUsuarios}
            </p>
          </div>

          <div className="card">
            <h3>Profesores</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalProfesores}
            </p>
          </div>

          <div className="card">
            <h3>Alumnos</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalAlumnos}
            </p>
          </div>

          <div className="card">
            <h3>Administradores</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalAdmins}
            </p>
          </div>

          <div className="card">
            <h3>Clases</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalClases}
            </p>
          </div>

          <div className="card">
            <h3>Reservas</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              {data.totalReservas}
            </p>
          </div>

          <div className="card">
            <h3>Ingresos</h3>
            <p style={{ fontSize: "28px", marginTop: "10px" }}>
              ${data.totalIngresos}
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px"
          }}
        >
          <div className="card">
            <h3 style={{ marginBottom: "15px" }}>Usuarios por Rol</h3>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={roleChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#7c3aed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: "15px" }}>Reservas por Estado</h3>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={bookingChartData}
                    dataKey="total"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {bookingChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: "15px" }}>Pagos por Método</h3>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={paymentChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#38bdf8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;