import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";

function Perfil() {
  const { user, updateUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [nuevoUser, setNuevoUser] = useState(user?.username || "");
  const [loading, setLoading] = useState(false);

  // =========================
  // GUARDAR CAMBIOS (REAL)
  // =========================
  const handleGuardar = async () => {
    if (!nuevoUser) {
      alert("El username no puede estar vacío");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:8080/api/login/update/${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: nuevoUser
          })
        }
      );

      const text = await response.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (!response.ok) {
        alert(typeof data === "string" ? data : data.message);
        return;
      }

      // 🔥 actualizar contexto global
      updateUser({
        username: data.username
      });

      setNuevoUser(data.username);

      alert("Usuario actualizado correctamente");

    } catch (error) {
      console.error(error);
      alert("Error de conexión con el servidor");

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="container">

      {/* AVATAR */}
      <div style={{ position: "fixed", top: 15, right: 15 }}>
        <Avatar username={user.username} />
      </div>

      <div className="card">
        <h2>Perfil</h2>

        <input
          value={nuevoUser}
          onChange={(e) => setNuevoUser(e.target.value)}
        />

        <button onClick={handleGuardar} disabled={loading}>
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>

        <button className="secondary-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Perfil;