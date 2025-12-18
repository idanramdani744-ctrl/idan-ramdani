import "./globals.css";

export const metadata = {
  title: "Game Online Marketplace",
  description: "Jual beli item game online terpercaya",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {/* Navbar */}
        <nav style={navStyle}>
          <h2>🎮 Game Market Terbaik</h2>
          <div style={navMenuStyle}>
            <a href="/">Home</a>
            <a href="/market">Market</a>
            <a href="/login">Login</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section style={heroStyle}>
          <div style={heroOverlay}>
            <h1>Jual & Beli Item Game Online</h1>
            <p>Aman • Cepat • Terpercaya</p>
          </div>
        </section>

        {/* Page Content */}
        <main style={{ minHeight: "70vh" }}>{children}</main>

        {/* Footer */}
        <footer style={footerStyle}>
          <p>© 2025 GameMarket. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

/* ===== Styles ===== */

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1rem 2rem",
  backgroundColor: "#0f172a",
  color: "white",
};

const navMenuStyle = {
  display: "flex",
  gap: "1rem",
};

const heroStyle = {
  height: "300px",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1542751371-adc38448a05e')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const heroOverlay = {
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.6)",
  color: "white",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center" as const,
};

const footerStyle = {
  textAlign: "center" as const,
  padding: "1rem",
  backgroundColor: "#0f172a",
  color: "white",
};
