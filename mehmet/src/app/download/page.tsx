"use client"

import { useState } from "react"

export default function DownloadPage() {
  const [link, setLink] = useState("")
  const [quality, setQuality] = useState("")

  return (
    <div className="container">
      <h1 style={{ color: "#d4af37" }}>Download Episode</h1>

      <input
        placeholder="Paste episode link..."
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />

      <select onChange={(e) => setQuality(e.target.value)}>
        <option value="">Select Quality</option>
        <option>360p</option>
        <option>480p</option>
        <option>720p</option>
        <option>1080p</option>
      </select>

      <br /><br />

      <button onClick={() => alert(`Downloading ${quality}`)}>
        Download
      </button>
    </div>
  )
}