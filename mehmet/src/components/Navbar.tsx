import Link from "next/link"

export default function Navbar() {
  return (
    <nav style={{
      padding: "15px 30px",
      background: "#020617",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid rgba(212,175,55,0.3)"
    }}>
      
      {/* Logo */}
      <h2 style={{
        color: "#d4af37",
        letterSpacing: "1px"
      }}>
        Sultan Mehmet Khan
      </h2>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        
        <Link href="/" style={{ color: "#e5e7eb", textDecoration: "none" }}>
          Home
        </Link>

        <Link href="/seasons" style={{ color: "#e5e7eb", textDecoration: "none" }}>
          Seasons
        </Link>

        <Link href="/download" style={{ color: "#e5e7eb", textDecoration: "none" }}>
          Download
        </Link>

      </div>
    </nav>
  )
}