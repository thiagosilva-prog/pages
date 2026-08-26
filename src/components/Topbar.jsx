import { Link } from 'react-router-dom'

export default function Topbar({ logoIcon, logo, ctaHref, ctaText }) {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="logo">
          <div className="logo-mark">{logoIcon}</div>
          <span>{logo}</span>
        </Link>
        {ctaHref && ctaText && <a href={ctaHref} className="btn btn-lime">{ctaText}</a>}
      </div>
    </div>
  )
}
