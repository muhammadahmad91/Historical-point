import Link from "next/link"

export default function Header() {
  return (
    <header style={{
      padding: "15px 30px",
      background: "#020617",
      borderBottom: "1px solid rgba(212,175,55,0.3)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      
      <h2 style={{ color: "#d4af37" }}>
        Sultan Mehmet Khan
      </h2>

      <nav style={{ display: "flex", gap: "20px" }}>
        <Link href="/" style={{ color: "#e5e7eb" }}>Home</Link>
        <Link href="/seasons" style={{ color: "#e5e7eb" }}>Seasons</Link>
        <Link href="/download" style={{ color: "#e5e7eb" }}>Download</Link>
      </nav>

    </header>
  )
}