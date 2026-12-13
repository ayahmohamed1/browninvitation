import { useEffect, useRef, useState } from 'react'
import './App.css'
import { createUnsealedEnvelopeTexture } from './envelopeTextures'

const invitation = {
  nameOne: 'علي',
  nameTwo: 'ريم',
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  verse:
    '﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾',
  decree: 'وبمشِيئة الله تعالي',
  day: 'يوم السبت',
  date: '16/1/2027',
  time: '1 مساءً',
  venue: 'مسجد الشرطة',
  location: 'بالتجمع الخامس',
}

function App() {
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)
  const [unsealedUrl, setUnsealedUrl] = useState('/open.jpg')
  const soundRef = useRef(null)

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

  useEffect(() => {
    if (!opened || !soundRef.current) return

    soundRef.current.currentTime = 0
    soundRef.current.play().catch((error) => {
      console.warn('Could not play invitation sound:', error)
    })
  }, [opened])

  const openInvitation = () => {
    if (!opening) {
      soundRef.current = new Audio('/sound.mp3')
      soundRef.current.preload = 'auto'
      soundRef.current.load()
      setOpening(true)
    }
  }

  return (
    <main className={`invitation ${opening ? 'is-opening' : ''} ${opened ? 'is-open' : ''}`}>
      <section className="invite-page" aria-label="Wedding invitation">
        <div className="invitation-card">
          <div className="card-line card-line-top" />
          <header className="ceremony-header">
            <img className={`letters-mark ${opening || opened ? 'is-visible' : ''}`} src="/letters.png" alt="" />
          </header>
          <div className="quran-section" dir="rtl">
            <p className="bismillah reveal-item" style={{ '--delay': '4500ms' }}>{invitation.bismillah}</p>
            {[
              '﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ',
              'أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
              'إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾',
            ].map((line, index) => (
              <p
                className={`quran-line reveal-item ${index === 1 ? 'quran-line-combined' : ''}`}
                style={{ '--delay': `${5000 + index * 850}ms` }}
                key={line}
              >
                {line}
              </p>
            ))}
          </div>
          <section className="names-section" dir="rtl">
            <div className="couple-names" dir="rtl">
              <h1 className="couple-name name-one reveal-item" style={{ '--delay': '9000ms' }}>{invitation.nameOne}</h1>
              <span className="name-ring" aria-label="دبلة الخطوبة">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="23" cy="33" r="12" />
                  <circle cx="41" cy="31" r="12" />
                </svg>
              </span>
              <h1 className="couple-name name-two reveal-item" style={{ '--delay': '9800ms' }}>{invitation.nameTwo}</h1>
            </div>
            <p className="decree reveal-item" style={{ '--delay': '10200ms' }}>{invitation.decree}</p>
          </section>
          <div className="event-details" dir="rtl">
            <div className="event-detail">
              <span className="event-sticker location-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M32 5C20.4 5 11 14.4 11 26c0 15.5 21 33 21 33s21-17.5 21-33C53 14.4 43.6 5 32 5Z" />
                  <circle cx="32" cy="26" r="8" />
                </svg>
              </span>
              <p className="venue reveal-item" style={{ '--delay': '10700ms' }}>{invitation.venue}</p>
              <p className="location reveal-item" style={{ '--delay': '11200ms' }}>{invitation.location}</p>
            </div>
            <div className="event-detail">
              <span className="event-sticker clock-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="24" />
                  <circle cx="32" cy="32" r="3" />
                  <path d="M32 32V16M32 32l13 8" />
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                    <line
                      key={angle}
                      x1="32"
                      y1="10"
                      x2="32"
                      y2="14"
                      transform={`rotate(${angle} 32 32)`}
                    />
                  ))}
                </svg>
              </span>
              <p className="time reveal-item" style={{ '--delay': '11000ms' }}>{invitation.time}</p>
            </div>
            <div className="event-detail">
              <span className="event-sticker calendar-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <rect x="9" y="13" width="46" height="42" rx="4" />
                  <path d="M9 24h46M18 8v10M46 8v10" />
                  {[21, 32, 43].flatMap((y) =>
                    [16, 27, 38, 49].map((x) => (
                      <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" />
                    ))
                  )}
                </svg>
              </span>
              <p className="day reveal-item" style={{ '--delay': '10900ms' }}>{invitation.day}</p>
              <p className="date reveal-item" style={{ '--delay': '11400ms' }}>{invitation.date}</p>
            </div>
          </div>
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
