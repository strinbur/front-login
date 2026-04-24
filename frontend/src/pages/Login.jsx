import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================
  // SUCCESS HANDLER
  // =========================
  const handleAuthSuccess = (data) => {
    if (!data || !data.username) {
      alert("Respuesta inválida del servidor");
      return;
    }

    if (data.token) {
      localStorage.setItem("token", data.token);
    }

    // 🔥 FIX IMPORTANTE
    login(data, data.token || null);

    navigate("/perfil");
  };

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async () => {
    if (!user || !pass) {
      alert("Completa los campos");
      return;
    }

    setLoading(true);

    try {
      const data = await api.post("/login/auth", {
        username: user,
        password: pass
      });

      handleAuthSuccess(data);

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REGISTER
  // =========================
  const handleRegister = async () => {
    if (!user || !pass) {
      alert("Completa los campos");
      return;
    }

    setLoading(true);

    try {
      const data = await api.post("/login/register", {
        username: user,
        password: pass
      });

      handleAuthSuccess(data);

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Usuario"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        <button onClick={handleRegister} disabled={loading}>
          {loading ? "Procesando..." : "Registrarse"}
        </button>
      </div>
    </div>
  );
}

export default Login;