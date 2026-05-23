import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", form);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setMessage("Inicio de sesión exitoso");

      if (user.rol === "admin") {
        navigate("/admin/dashboard");
      } else if (user.rol === "profesor") {
        navigate("/profesor/dashboard");
      } else {
        navigate("/niveles");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Error al iniciar sesión"
      );
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "500px" }}>
        <div className="card">
          <h2>Iniciar Sesión</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Ingresar</button>
          </form>

          {message && (
            <p style={{ marginTop: "15px", color: "#38bdf8" }}>{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;