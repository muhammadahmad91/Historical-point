export default function Home() {
  return (
    <div style={{
      height: "85vh",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      textAlign: "center"
    }}>

      {/* BACKGROUND IMAGE */}
      <img
        src="/team.jfif"
        alt="Sultan Mehmet Khan"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "fill",
          zIndex: 0
        }}
      />

      {/* DARK OVERLAY */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
        zIndex: 1
      }} />

      {/* CONTENT */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "800px" }}>
        
        <h1 style={{
          fontSize: "60px",
          color: "#d4af37",
          letterSpacing: "2px",
          marginBottom: "15px"
        }}>
          Sultan Mehmet Khan
        </h1>

        {/* DESCRIPTION (BILINGUAL) */}
        <p style={{
          color: "#e5e7eb",
          fontSize: "18px",
          lineHeight: "1.8"
        }}>
          <b>English:</b>  
          The rise of Sultan Mehmet Khan, a legendary ruler who changed the course of history through courage, strategy, and vision.
          <br /><br />

          <b>اردو:</b>  
          سلطان محمد خان کی شاندار داستان، ایک عظیم حکمران جس نے اپنی بہادری، حکمت اور وژن سے تاریخ کا رخ بدل دیا۔
        </p>

      </div>

    </div>
  )
}