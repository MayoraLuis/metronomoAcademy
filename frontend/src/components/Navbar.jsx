import { Link, useNavigate } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import logo from "../assets/logo.jpg";
import useTheme from "../hooks/useTheme";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}
      >
        <img
          src={logo}
          alt="Metronomo Academy"
          style={{
            width: "46px",
            height: "46px",
            objectFit: "contain",
            background: "white",
            borderRadius: "50%",
            padding: "4px"
          }}
        />
        <span>Metronomo Academy</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Inicio</Link>

        {user && <Link to="/niveles">Clases</Link>}

        {user?.rol === "alumno" && (
          <>
            <Link to="/mis-reservas">Mis reservas</Link>
            <Link to="/materiales">Materiales</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/registro">Registro</Link>
          </>
        ) : (
          <>
            <span className="navbar-user">{user.nombre}</span>

            <button onClick={toggleTheme}>
              {theme === "dark" ? <FaSun /> : <FaMoon />}
              {theme === "dark" ? "Modo claro" : "Modo oscuro"}
            </button>

            <button className="btn-danger" onClick={handleLogout}>
              Salir
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;