import { Star } from './Reveal.jsx'

const words = [
  'Brand Identity',
  'Social Media',
  'Menu Design',
  'Event Creatives',
  'Campaigns',
  'Pitch Decks',
  'Art Direction',
  'F&B Branding',
]

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="marquee-item">
            {w}
            <Star />
          </span>
        ))}
      </div>
    </div>
  )
}
