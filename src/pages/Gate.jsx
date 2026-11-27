import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CORRECT_NAME = 'urie'
const CORRECT_CODE = '031825'

const PAD_KEYS = ['1','2','3','4','5','6','7','8','9','','0','⌫']

export default function Gate() {
  const navigate = useNavigate()
  const [name, setName]   = useState('')
  const [code, setCode]   = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  function pressKey(key) {
    if (key === '⌫') {
      setCode(prev => prev.slice(0, -1))
      setError('')
      return
    }
    if (code.length >= 6) return
    setCode(prev => prev + key)
  }

  function attempt(n, c) {
    if (
      n.trim().toLowerCase() === CORRECT_NAME &&
      c === CORRECT_CODE
    ) {
      sessionStorage.setItem('unlocked', 'true')
      navigate('/home')
    } else {
      setShake(true)
      setError('Try again.')
      setCode('')
      setTimeout(() => setShake(false), 500)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    attempt(name, code)
  }

  // Render code as dots
  const dots = Array.from({ length: 6 }, (_, i) => (
    <span
      key={i}
      className={`code-dot${i < code.length ? ' filled' : ''}`}
    />
  ))

  return (
    <div className="gate-wrapper">
      <div className={`gate-box${shake ? ' gate-shake' : ''}`}>
        <h1>Our little place</h1>
        <p className="gate-subtitle">Just for us.</p>

        <form onSubmit={handleSubmit}>
          {/* Name field */}
          <div className="gate-field">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              placeholder="********"
              value={name}
              onChange={e => { setName(e.target.value); setError('') }}
              autoComplete="off"
              autoCapitalize="none"
            />
          </div>

          {/* Code dots display */}
          <div className="gate-field">
            <label>The number</label>
            <div className="code-dots">{dots}</div>
          </div>

          {/* Number pad */}
          <div className="numpad">
            {PAD_KEYS.map((key, i) => (
              key === '' ? (
                <div key={i} className="numpad-spacer" />
              ) : (
                <button
                  key={i}
                  type="button"
                  className={`numpad-key${key === '⌫' ? ' numpad-del' : ''}`}
                  onClick={() => pressKey(key)}
                  aria-label={key === '⌫' ? 'Delete' : key}
                >
                  {key}
                </button>
              )
            ))}
          </div>

          {/* Hidden submit so Enter key works */}
          <button type="submit" style={{ display: 'none' }} />

          {/* Visible Enter button */}
          <button type="submit" className="gate-btn">Enter →</button>
        </form>

        {error && <p className="gate-error">{error}</p>}
      </div>
    </div>
  )
}
