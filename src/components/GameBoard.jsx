import React, { useState } from 'react'

const icons = ["🪨", "📄", "✂️"]
const names = ["Rock", "Paper", "Scissors"]

export default function GameBoard({ contract }) {
  const [loading, setLoading] = useState(false)
  const [lastResult, setLastResult] = useState(null)

  async function play(move) {
    if (!contract) return alert('Connect wallet first')
    try {
      setLoading(true)
      const tx = await contract["play"](move)
      await tx.wait()
      setLastResult('Played: ' + names[move])
    } catch (e) {
      console.error(e)
      alert('Tx failed: ' + (e?.message || e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="gameboard">
      <h2>Play</h2>
      <div className="moves">
        {icons.map((ic, i) => (
          <button key={i} onClick={() => play(i)} disabled={loading} className="move-btn">
            <div className="icon">{ic}</div>
            <div className="label">{names[i]}</div>
          </button>
        ))}
      </div>

      <div className="status">
        {loading ? <em>Waiting for transaction...</em> : <span>{lastResult}</span>}
      </div>
    </section>
  )
}
