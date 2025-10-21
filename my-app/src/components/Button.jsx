function Button({ label, type = "button", onClick }) {
  const style = {
    padding: "10px 20px",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  return (
    <button type={type} onClick={onClick} style={style}>
      {label}
    </button>
  );
}

export default Button;