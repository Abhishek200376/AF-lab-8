function Testimonial({ quote, name, photo }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "20px",
      display: "flex",
      alignItems: "center",
      gap: "15px",
      margin: "10px 0"
    }}>
      <img src={photo} alt={name} style={{ width: "60px", height: "60px", borderRadius: "50%" }} />
      <div>
        <p>"{quote}"</p>
        <p style={{ fontWeight: "bold", marginTop: "5px" }}>- {name}</p>
      </div>
    </div>
  );
}

export default Testimonial;