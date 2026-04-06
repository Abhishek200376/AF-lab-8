function Banner({ message, backgroundColor = "#f4a261", color = "#fff" }) {
  return (
    <div style={{
      backgroundColor,
      color,
      padding: "50px",
      textAlign: "center",
      borderRadius: "8px",
      margin: "20px 0"
    }}>
      <h2>{message}</h2>
    </div>
  );
}

export default Banner;