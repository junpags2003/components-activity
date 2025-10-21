function Card({ title, children }) {
  const style = {
    border: "1px solid #ccc",
    padding: "1rem",
    borderRadius: "8px",
    marginBottom: "1rem",
  };

  return (
    <div style={style}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export default Card;
