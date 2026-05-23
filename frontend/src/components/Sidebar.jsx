import { Link, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaUsers,
  FaMusic,
  FaClock,
  FaBook,
  FaBullhorn,
  FaWhatsapp,
  FaHome,
  FaSignOutAlt,
  FaMoon,
  FaSun
} from "react-icons/fa";
import useTheme from "../hooks/useTheme";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getInicioRuta = () => {
  if (!user) return "/";

  switch (user.rol) {
    case "admin":
      return "/admin/dashboard";
    case "profesor":
      return "/profesor/dashboard";
    case "alumno":
      return "/niveles";
    default:
      return "/";
  }
};

  return (
    <div className="sidebar">
      <h2 style={{ color: "var(--gold-light)", marginBottom: "20px" }}>
        🎵 Metronomo
      </h2>

      <div className="sidebar-links">
       <button
  type="button"
  onClick={() => navigate(getInicioRuta())}
>
  <FaHome /> Inicio
</button>

        {user?.rol === "admin" && (
          <>
            <Link to="/admin/dashboard">
              <FaChartLine /> Dashboard
            </Link>

            <Link to="/admin/usuarios">
              <FaUsers /> Usuarios
            </Link>

            <Link to="/admin/clases">
              <FaMusic /> Clases
            </Link>

            <Link to="/admin/horarios">
              <FaClock /> Horarios
            </Link>

            <Link to="/admin/materiales">
              <FaBook /> Materiales
            </Link>

            <Link to="/admin/avisos">
              <FaBullhorn /> Avisos
            </Link>

            <Link to="/admin/recordatorios">
              <FaWhatsapp /> Recordatorios
            </Link>
          </>
        )}

        {user?.rol === "profesor" && (
          <>
            <Link to="/profesor/dashboard">
              <FaChartLine /> Dashboard
            </Link>

            <Link to="/profesor/materiales">
              <FaBook /> Materiales
            </Link>
          </>
        )}

        <button onClick={toggleTheme}>
          {theme === "dark" ? <FaSun /> : <FaMoon />}
          {theme === "dark" ? "Modo claro" : "Modo oscuro"}
        </button>

        <button className="btn-danger" onClick={logout}>
          <FaSignOutAlt /> Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Sidebar;