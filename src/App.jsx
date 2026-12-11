import { useEffect, useState } from 'react'
import './App.css'
import { createUnsealedEnvelopeTexture } from './envelopeTextures'

const invitation = {
  greeting: 'TOGETHER WITH THEIR FAMILIES',
  nameOne: 'ALEXANDRA',
  nameTwo: 'MATTHEW',
  message: 'INVITE YOU TO CELEBRATE\nTHEIR WEDDING',
  day: 'SATURDAY',
  date: '24 | 08 | 27',
  time: 'AT FIVE O\u2019CLOCK\nIN THE EVENING',
  venue: 'Villa Savina',
  location: 'TUSCANY, ITALY',
}

function App() {
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)
  const [unsealedUrl, setUnsealedUrl] = useState('/open.jpg')

  useEffect(() => {
    let active = true
    createUnsealedEnvelopeTexture('/open.jpg').then((url) => {
      if (active) setUnsealedUrl(url)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!opening) return
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 4400
    const timer = window.setTimeout(() => setOpened(true), duration)
    return () => window.clearTimeout(timer)
  }, [opening])

  const openInvitation = () => {
    if (!opening) setOpening(true)
  }

  return (
    <main className={`invitation ${opening ? 'is-opening' : ''} ${opened ? 'is-open' : ''}`}>
      <section className="invite-page" aria-label="Wedding invitation">
        <div className="invitation-card">
          <div className="card-line card-line-top" />
          <div className="sprig">❧</div>
          <p className="greeting">{invitation.greeting}</p>
          <h1 className="name-one">{invitation.nameOne}</h1>
          <p className="and">&amp;</p>
          <h1 className="name-two">{invitation.nameTwo}</h1>
          <p className="message">{invitation.message}</p>
          <div className="floral-divider">❧ ─ ❧</div>
          <p className="day">{invitation.day}</p>
          <p className="date">{invitation.date}</p>
          <p className="time">{invitation.time}</p>
          <div className="card-rule" />
          <p className="venue">{invitation.venue}</p>
          <p className="location">{invitation.location}</p>
          <div className="card-line card-line-bottom" />
        </div>
      </section>

      {!opened && (
        <button
          className={`envelope ${opening ? 'is-opening' : ''}`}
          style={{ '--unsealed-bg': `url("${unsealedUrl}")` }}
          type="button"
          onClick={openInvitation}
          aria-label="Open wedding invitation"
          disabled={opening}
        >
          <span className="flap flap-bottom">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-top">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-right">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-left">
            <span className="flap-surface" />
          </span>
          {!opening && (
            <span className="open-hint">
              <span>Open Invitation</span>
            </span>
          )}
        </button>
      )}
    </main>
  )
}

export default App
