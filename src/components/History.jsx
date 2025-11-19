import React, { useEffect, useState } from 'react'

const names = ["Rock", "Paper", "Scissors"]

export default function History({ contract, account }) {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(false)

  async function load() {
    if (!contract || !account) return
    try {
      setLoading(true)
      const res = await contract.getHistory(account)
      // res = [userMoves[], compMoves[], userWons[]]
      const userMoves = res[0].map(x => Number(x))
      const compMoves = res[1].map(x => Number(x))
      const userWons = res[2]

      const arr = userMoves.map((um, i) => ({
        userMove: um,
        compMove: Number(compMoves[i]),
        userWon: userWons[i]
      }))

      setGames(arr.reverse()) // newest first
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    if (!contract) return
    const filter = contract.filters.GamePlayed(account, null, null, null)
    contract.on(filter, () => load())
    return () => {
      try { contract.removeAllListeners(filter) } catch (e) {}
    }
  }, [contract, account])

  return (
    <section className="history">
      <h2>History</h2>
      {loading && <div>Loading...</div>}
      {!loading && games.length === 0 && <div>No games played yet.</div>}
      <ul>
        {games.map((g, i) => (
          <li key={i} className={g.userWon ? 'win' : 'lose'}>
            You: {names[g.userMove]} — Comp: {names[g.compMove]} — {g.userWon ? 'You won' : (g.userMove === g.compMove ? 'Draw' : 'You lost')}
          </li>
        ))}
      </ul>
    </section>
  )
}
