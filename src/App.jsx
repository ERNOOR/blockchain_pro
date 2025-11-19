import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import abi from './abi.json'
import { CONTRACT_ADDRESS } from './constants'
import GameBoard from './components/GameBoard'
import History from './components/History'

function App() {
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [contract, setContract] = useState(null)
  const [account, setAccount] = useState(null)

  useEffect(() => {
    if (window.ethereum) {
      const p = new ethers.providers.Web3Provider(window.ethereum)
      setProvider(p)
    }
  }, [])

  async function connectWallet() {
    if (!provider) return alert('No ethereum provider (MetaMask)')
    await provider.send('eth_requestAccounts', [])
    const s = provider.getSigner()
    setSigner(s)
    const addr = await s.getAddress()
    setAccount(addr)
    const c = new ethers.Contract("0x5f2e9e55aa2ea75ec82a3a2408d40e62c3176b43", abi, s)
    setContract(c)
  }

  return (
    <div className="app">
      <header>
        <h1>Rock - Paper - Scissors (DApp)</h1>
        <div>
          {account ? (
            <span>Connected: {account}</span>
          ) : (
            <button onClick={connectWallet}>Connect Wallet</button>
          )}
        </div>
      </header>

      <main>
        <GameBoard contract={contract} />
        <History contract={contract} account={account} />
      </main>

      <footer>
        <small>Use MetaMask on a testnet. Replace CONTRACT_ADDRESS in src/constants.js</small>
      </footer>
    </div>
  )
}

export default App
