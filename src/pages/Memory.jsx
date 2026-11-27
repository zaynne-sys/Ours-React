import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

// ── Data ──────────────────────────────────────────────────────────────────────

const MEMORIES = {
  1: {
    title: 'Late Night Gaming',
    date: '2025',
    desc: 'The nights we stayed up way too late just to play one more round.',
    photos: [], // placeholder — add real images here when ready
  },
  2: {
    title: 'Our Calls',
    date: '2025',
    desc: 'Screenshots and moments from the calls that made the distance feel smaller.',
    photos: [], // placeholder
  },
}

const UZ_SECTIONS = [
  {
    key: 'firstMeet',
    label: 'First Meet',
    cover: '/images/First meet/IMG_20260819_184535.jpg',
    title: 'First Meet',
    date: 'August 19, 2026',
    desc: 'The very first time we met.',
    photos: [
      '/images/First meet/IMG_20260819_184535.jpg',
      '/images/First meet/IMG_20260819_184506.jpg',
      '/images/First meet/IMG_20260819_184517.jpg',
      '/images/First meet/IMG_20260819_184532.jpg',
    ],
  },
  {
    key: 'light',
    label: 'Light',
    cover: '/images/Light/IMG_20260820_210514.jpg',
    title: 'Light',
    date: 'August 20, 2026',
    desc: 'Little moments of light between us.',
    photos: [
      '/images/Light/IMG_20260820_210514.jpg',
      '/images/Light/IMG_20260820_111334.jpg',
      '/images/Light/IMG_20260820_111349.jpg',
      '/images/Light/IMG_20260820_111351.jpg',
      '/images/Light/IMG_20260820_195256.jpg',
      '/images/Light/IMG_20260820_195258.jpg',
      '/images/Light/Messenger_creation_6732F1A6-1C2E-4F94-8CFA-E0AB7680A206.jpeg',
      '/images/Light/Messenger_creation_B821AF80-0F55-44F1-8D1D-F8EA52E72BB4.jpeg',
    ],
  },
  {
    key: 'intramuros',
    label: 'Intramuros',
    cover: '/images/Intramuros/IMG_20260820_171046.jpg',
    title: 'Intramuros',
    date: 'August 20, 2026',
    desc: 'Walking the old walls together.',
    photos: [
      '/images/Intramuros/IMG_20260820_171046.jpg',
      '/images/Intramuros/IMG_20260820_171048.jpg',
      '/images/Intramuros/20260820_162956_667.jpg',
    ],
  },
  {
    key: 'urieInMyView',
    label: 'Urie in My View',
    cover: '/images/Urie/IMG_20260820_164719.jpg',
    title: 'Urie in My View',
    date: '2026',
    desc: 'How I see you.',
    photos: [
      '/images/Urie/IMG_20260820_164719.jpg',
      '/images/Urie/IMG_20260820_164724.jpg',
      '/images/Urie/IMG_20260820_164729.jpg',
      '/images/Urie/IMG_20260820_164733.jpg',
      '/images/Urie/IMG_20260820_164832.jpg',
      '/images/Urie/IMG_20260820_165005.jpg',
      '/images/Urie/IMG_20260820_165006.jpg',
      '/images/Urie/IMG_20260820_165041.jpg',
      '/images/Urie/IMG_20260820_165042.jpg',
      '/images/Urie/IMG_20260820_165138.jpg',
    ],
  },
  {
    key: 'moa',
    label: 'MOA',
    cover: '/images/MOA/IMG_20260821_131127.jpg',
    title: 'MOA',
    date: 'August 21, 2026',
    desc: 'A day at Mall of Asia.',
    photos: [
      '/images/MOA/IMG_20260821_131127.jpg',
      '/images/MOA/IMG_20260821_142202.jpg',
      '/images/MOA/IMG_20260821_142214.jpg',
      '/images/MOA/Messenger_creation_8E06B85B-31EF-4019-B923-C2928BEAC548.png',
      '/images/MOA/Messenger_creation_63F3874C-48E3-4618-8A98-6C3050CC21B6.jpeg',
      '/images/MOA/Messenger_creation_D4BA2261-7296-449A-8068-6ED66572F7D2.jpeg',
    ],
  },
]

// ── Carousel component ────────────────────────────────────────────────────────

function Carousel({ photos }) {
  const [current, setCurrent] = useState(0)
  const total = photos.length

  function slide(dir) {
    setCurrent(prev => (prev + dir + total) % total)
  }

  if (total === 0) {
    return (
      <div className="carousel-wrapper">
        <div className="carousel">
          <div className="photo-placeholder">Coming soon</div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="carousel-wrapper">
        <button className="carousel-btn prev" onClick={() => slide(-1)} aria-label="Previous">
          &#8592;
        </button>

        <div className="carousel">
          {photos.map((src, i) => (
            <div key={src} className={`fade-slide${i === current ? ' active' : ''}`}>
              <img src={src} alt="" className="slide-img" />
            </div>
          ))}
        </div>

        <button className="carousel-btn next" onClick={() => slide(1)} aria-label="Next">
          &#8594;
        </button>
      </div>

      <div className="carousel-dots">
        {photos.map((_, i) => (
          <button
            key={i}
            className={`dot${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to photo ${i + 1}`}
          />
        ))}
      </div>
    </>
  )
}

// ── UZ Grid view ─────────────────────────────────────────────────────────────

function UZGrid({ onSelect }) {
  // Dynamic date range label
  const now = new Date()
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const todayLabel = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`

  return (
    <div>
      <div className="memory-header">
        <h1 className="memory-title">UZ</h1>
        <p className="memory-date">March 18, 2025 — {todayLabel}</p>
        <p className="memory-desc">Our archive</p>
      </div>

      <div className="uz-grid">
        {UZ_SECTIONS.map(sec => (
          <div
            key={sec.key}
            className="uz-card uz-card--photo"
            style={{ backgroundImage: `url('${sec.cover}')` }}
            onClick={() => onSelect(sec)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onSelect(sec)}
          >
            <span>{sec.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Memory page ──────────────────────────────────────────────────────────

export default function Memory() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const id = searchParams.get('id') || '1'

  // For UZ (id=3): which sub-section is open, null = show grid
  const [activeSection, setActiveSection] = useState(null)

  // Reset sub-section when id changes
  useEffect(() => {
    setActiveSection(null)
  }, [id])

  // ── id = 3 → UZ ──
  if (id === '3') {
    return (
      <main className="memory-page">
        {activeSection ? (
          <>
            <button className="back-to-grid" onClick={() => setActiveSection(null)}>
              ← Back to UZ
            </button>
            <div className="memory-header">
              <h1 className="memory-title">{activeSection.title}</h1>
              <p className="memory-date">{activeSection.date}</p>
              <p className="memory-desc">{activeSection.desc}</p>
            </div>
            <Carousel photos={activeSection.photos} />
          </>
        ) : (
          <>
            <button className="back-link" onClick={() => navigate('/content')}>
              ← Back to Memories
            </button>
            <UZGrid onSelect={setActiveSection} />
          </>
        )}
      </main>
    )
  }

  // ── id = 1 or 2 → regular memory ──
  const mem = MEMORIES[Number(id)]
  if (!mem) return null

  return (
    <main className="memory-page">
      <button className="back-link" onClick={() => navigate('/content')}>
        ← Back to Memories
      </button>
      <div className="memory-header">
        <h1 className="memory-title">{mem.title}</h1>
        <p className="memory-date">{mem.date}</p>
        <p className="memory-desc">{mem.desc}</p>
      </div>
      <Carousel photos={mem.photos} />
    </main>
  )
}
