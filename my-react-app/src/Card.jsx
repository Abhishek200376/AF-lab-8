function Card({ image, title, description }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "15px",
      width: "250px",
      textAlign: "center",
      margin: "10px"
    }}>
      <img src={image} alt={title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;