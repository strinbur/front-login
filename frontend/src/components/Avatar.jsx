function Avatar({ username }) {
  const letra = (username || "")
    .toString()
    .trim()
    .charAt(0)
    .toUpperCase() || "?";

  return (
    <div
      style={{
        width: 45,
        height: 45,
        borderRadius: "50%",
        background: "#2563eb",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "18px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
      }}
    >
      {letra}
    </div>
  );
}

export default Avatar;