import snapshot from '../instagram-data.json'

/* Line icons drawn to match the Instagram iOS app's weight (1.8px strokes). */
const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = {
  back: <svg viewBox="0 0 24 24" {...s}><path d="M15 5l-7 7 7 7" /></svg>,
  bell: <svg viewBox="0 0 24 24" {...s}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" /></svg>,
  more: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></svg>,
  verified: <svg viewBox="0 0 40 40"><path fill="#0095f6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Z" /><path fill="#fff" d="m17.2 27.6-6.5-6.5 2.2-2.2 4.3 4.3 9-9 2.2 2.2z" /></svg>,
  link: <svg viewBox="0 0 24 24" {...s} strokeWidth="2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>,
  addUser: <svg viewBox="0 0 24 24" {...s}><circle cx="10" cy="8" r="3.5" /><path d="M3.5 19.5c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5M19 8v6M16 11h6" /></svg>,
  grid: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></svg>,
  reels: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M3 8.5h18M8 3l3 5.5M13.5 3l3 5.5" /><path d="M10 11.5v6l5-3z" fill="currentColor" stroke="none" /></svg>,
  tagged: <svg viewBox="0 0 24 24" {...s}><path d="M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4l-3-2z" /><circle cx="12" cy="11" r="3" /><path d="M7 21c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" /></svg>,
  home: <svg viewBox="0 0 24 24" {...s} strokeWidth="2"><path d="M4 10.5 12 4l8 6.5V20h-5v-5.5H9V20H4z" /></svg>,
  search: <svg viewBox="0 0 24 24" {...s} strokeWidth="2"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></svg>,
  plus: <svg viewBox="0 0 24 24" {...s} strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><path d="M12 8v8M8 12h8" /></svg>,
  reelsNav: <svg viewBox="0 0 24 24" {...s} strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><path d="M3.5 8.5h17M8.5 3.5l3 5M14 3.5l3 5" /><path d="M10 12v5l4.3-2.5z" fill="currentColor" stroke="none" /></svg>,
  reelBadge: <svg viewBox="0 0 24 24" fill="#fff"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 5v11h14V8zM6.6 5l2 3h2.6l-2-3zm5.4 0 2 3h2.6l-2-3zM10 10.5v6.5l5.5-3.25z" /></svg>,
  carousel: <svg viewBox="0 0 24 24" fill="#fff"><path d="M8 2h11a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm-6 6v11a3 3 0 0 0 3 3h11v-2H5a1 1 0 0 1-1-1V8z" /></svg>,
  pin: <svg viewBox="0 0 24 24" fill="#fff"><path d="M15 2l7 7-2 2-1.5-1.5-4 4 .5 4.5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 4.5.5 4-4L13 4z" /></svg>,
}

/** Instagram's count style: 4,832 · 30.7K · 1.2M */
export function igCount(n) {
  if (n == null) return '–'
  if (typeof n === 'string') return n
  if (n < 10000) return n.toLocaleString('en-US')
  if (n < 1e6) return `${(n / 1e3).toFixed(n < 1e5 ? 1 : 0).replace(/\.0$/, '')}K`
  return `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M`
}

function EmptyGrid() {
  return (
    <div className="ig-grid" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="ig-tile ig-tile-skel" />
      ))}
    </div>
  )
}

export default function IGProfile({ item, active }) {
  const d = snapshot[item.handle]
  const url = `https://www.instagram.com/${item.handle}/`
  const name = d?.fullName || item.name
  const tab = active ? 0 : -1

  return (
    <div className="ig-app">
      <div className="ig-top">
        <span className="ig-ico">{I.back}</span>
        <span className="ig-top-user">
          {item.handle}
          {d?.verified && <span className="ig-verified">{I.verified}</span>}
        </span>
        <span className="ig-top-right">
          <span className="ig-ico">{I.bell}</span>
          <span className="ig-ico">{I.more}</span>
        </span>
      </div>

      <div className="ig-scroll" data-lenis-prevent={active ? '' : undefined}>
        <div className="ig-head">
          <div className="ig-avatar">
            {d?.avatar ? <img src={d.avatar} alt="" loading="lazy" /> : <span>{name[0]}</span>}
          </div>
          <div className="ig-head-right">
            <div className="ig-name">{name}</div>
            {d && <div className="ig-stats">
              <div><b>{igCount(d?.posts)}</b><span>posts</span></div>
              <div><b>{igCount(d?.followers)}</b><span>followers</span></div>
              <div><b>{igCount(d?.following)}</b><span>following</span></div>
            </div>}
          </div>
        </div>

        <div className="ig-bio">
          {(d?.category || item.tag) && <div className="ig-category">{d?.category || item.tag}</div>}
          {d?.bio && <div className="ig-bio-text">{d.bio}</div>}
          {d?.link && (
            <a className="ig-link" href={d.link.url} target="_blank" rel="noreferrer" tabIndex={tab}>
              <span className="ig-link-ico">{I.link}</span>
              {d.link.label}
            </a>
          )}
        </div>

        <div className="ig-actions">
          <a className="ig-btn ig-btn-primary" href={url} target="_blank" rel="noreferrer" tabIndex={tab}>Follow</a>
          <a className="ig-btn" href={`https://ig.me/m/${item.handle}`} target="_blank" rel="noreferrer" tabIndex={tab}>Message</a>
          <span className="ig-btn ig-btn-icon">{I.addUser}</span>
        </div>

        {d?.highlights?.length > 0 && (
          <div className="ig-highlights">
            {d.highlights.map((h) => (
              <div className="ig-hl" key={h.title}>
                <span className="ig-hl-ring"><img src={h.cover} alt="" loading="lazy" /></span>
                <small>{h.title}</small>
              </div>
            ))}
          </div>
        )}

        <div className="ig-tabs">
          <span className="is-active">{I.grid}</span>
          <span>{I.reels}</span>
          <span>{I.tagged}</span>
        </div>

        {d?.items?.length ? (
          <div className="ig-grid">
            {d.items.map((p) => (
              <a key={p.url} className="ig-tile" href={p.url} target="_blank" rel="noreferrer" tabIndex={tab}>
                <img src={p.img} alt="" loading="lazy" />
                <span className="ig-tile-badges">
                  {p.pinned && I.pin}
                  {p.type === 'reel' && I.reelBadge}
                  {p.type === 'carousel' && I.carousel}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <EmptyGrid />
        )}

        <a className="ig-more" href={url} target="_blank" rel="noreferrer" tabIndex={tab}>
          View all {d?.posts ? `${igCount(d.posts)} ` : ''}posts on Instagram
        </a>
      </div>

      <nav className="ig-nav" aria-hidden="true">
        <span>{I.home}</span>
        <span>{I.search}</span>
        <span>{I.plus}</span>
        <span>{I.reelsNav}</span>
        <span className="ig-nav-me">
          {d?.avatar ? <img src={d.avatar} alt="" /> : <i>{name[0]}</i>}
        </span>
      </nav>
    </div>
  )
}
