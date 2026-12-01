interface AppHeaderProps {
  caught?: number
}

export default function AppHeader({ caught }: AppHeaderProps) {
  return (
    <header className="topbar">
      <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id="petdex-ball">
            <circle cx="32" cy="32" r="26" />
          </clipPath>
        </defs>
        <g clipPath="url(#petdex-ball)">
          <rect x="0" y="0" width="64" height="32" fill="#E25B4A" />
          <rect x="0" y="32" width="64" height="32" fill="#fff" />
          <rect x="0" y="29" width="64" height="6" fill="#3A2E28" />
        </g>
        <circle cx="32" cy="32" r="11" fill="#fff" />
        <g fill="#E25B4A">
          <ellipse cx="32" cy="35.7" rx="4.1" ry="3.1" />
          <ellipse cx="25.9" cy="29.7" rx="1.55" ry="2.05" transform="rotate(-22 25.9 29.7)" />
          <ellipse cx="29.8" cy="28.2" rx="1.55" ry="2.05" transform="rotate(-7 29.8 28.2)" />
          <ellipse cx="34.2" cy="28.2" rx="1.55" ry="2.05" transform="rotate(7 34.2 28.2)" />
          <ellipse cx="38.1" cy="29.7" rx="1.55" ry="2.05" transform="rotate(22 38.1 29.7)" />
        </g>
        <circle cx="32" cy="32" r="26" fill="none" stroke="#3A2E28" strokeWidth="3" />
        <circle cx="32" cy="32" r="11" fill="none" stroke="#3A2E28" strokeWidth="3" />
      </svg>
      <div>
        <div className="wordmark">PetDex</div>
        <div className="tagline">Gotta snap 'em all</div>
      </div>
      {typeof caught === 'number' && (
        <div className="caught"><strong>{caught}</strong> caught</div>
      )}
    </header>
  )
}
