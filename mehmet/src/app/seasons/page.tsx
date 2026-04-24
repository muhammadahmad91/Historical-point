"use client"

import { useState } from "react"
import { seasons } from "@/data/series"

export default function SeasonsPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="container">
      <h1 style={{ color: "#d4af37" }}>Seasons</h1>

      {seasons.map((s) => (
        <div key={s.id} className="card">
          
          <div style={{
            display: "flex",
            justifyContent: "space-between"
          }}>
            <h2>{s.name}</h2>

            <button onClick={() => setOpen(open === s.id ? null : s.id)}>
              {open === s.id ? "Hide" : "View"}
            </button>
          </div>

          {open === s.id && (
            <div style={{ marginTop: 10 }}>
              {s.episodes.map((ep) => (
                <div key={ep.id} style={{
                  marginTop: 10,
                  padding: 10,
                  background: "#020617",
                  borderRadius: 6
                }}>
                  <h4 style={{ color: "#d4af37" }}>{ep.title}</h4>
                  <p style={{ color: "#9ca3af" }}>{ep.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}