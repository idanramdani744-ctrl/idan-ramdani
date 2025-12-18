export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>🎮 Game Online Terbaik</h1>
      <p>Tempat jual beli item game favoritmu</p>

      <section style={{ marginTop: "2rem" }}>
        <h2>🔥 Item Populer</h2>

        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          {/* Item 1 */}
          <div style={cardStyle}>
            <h3>Diamond ML</h3>
            <p>500 Diamond</p>
            <p><strong>Rp 75.000</strong></p>
            <button style={buttonStyle}>Beli</button>
          </div>

          {/* Item 2 */}
          <div style={cardStyle}>
            <h3>UC PUBG</h3>
            <p>600 UC</p>
            <p><strong>Rp 120.000</strong></p>
            <button style={buttonStyle}>Beli</button>
          </div>

          {/* Item 3 */}
          <div style={cardStyle}>
            <h3>Skin Valorant</h3>
            <p>Rare Edition</p>
            <p><strong>Rp 350.000</strong></p>
            <button style={buttonStyle}>Beli</button>
          </div>
        </div>
      </section>
    </main>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "1rem",
  width: "200px",
};

const buttonStyle = {
  marginTop: "0.5rem",
  padding: "0.5rem",
  width: "100%",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};
