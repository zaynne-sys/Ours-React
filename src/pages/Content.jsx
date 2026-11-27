import { useNavigate } from 'react-router-dom'

const MEMORIES = [
  {
    id: 1,
    icon: '🎮',
    title: 'Late Night Gaming',
    desc: 'The nights we stayed up way too late just to play one more round.',
  },
  {
    id: 2,
    icon: '📞',
    title: 'Our Calls',
    desc: 'Screenshots and moments from the calls that made the distance feel smaller.',
  },
  {
    id: 3,
    icon: '✨',
    title: 'UZ',
    desc: 'Our archive.',
  },
]

export default function Content() {
  const navigate = useNavigate()

  return (
    <main className="content-hub">
      <h1 className="hub-title">Our Memories</h1>
      <p className="hub-subtitle">Every moment we&apos;ve kept.</p>

      <div className="memory-grid">
        {MEMORIES.map(mem => (
          <div
            key={mem.id}
            className="memory-card"
            onClick={() => navigate(`/memory?id=${mem.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && navigate(`/memory?id=${mem.id}`)}
          >
            <span className="card-icon">{mem.icon}</span>
            <h2>{mem.title}</h2>
            <p>{mem.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
