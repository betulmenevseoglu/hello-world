import { useState, useCallback } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

export default function App() {
  const [clicked, setClicked] = useState(false)

  const handleClick = useCallback(() => {
    setClicked(true)

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'],
    })

    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors: ['#ff6b6b', '#feca57', '#48dbfb'],
    })

    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors: ['#ff9ff3', '#54a0ff', '#5f27cd'],
    })

    setTimeout(() => setClicked(false), 600)
  }, [])

  return (
    <div className="container">
      <h1 className="title">Hello World</h1>
      <p className="subtitle">Butona bas ve kutla!</p>
      <button
        className={`confetti-btn ${clicked ? 'clicked' : ''}`}
        onClick={handleClick}
      >
        🎉 Hello World!
      </button>
    </div>
  )
}
