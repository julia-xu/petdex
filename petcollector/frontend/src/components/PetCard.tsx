import type { Pet } from '../types/pet'

interface PetCardProps {
  pet: Pet
  onClick?: () => void
  onDeleteRequest?: () => void
}

const rarityMarks: Record<string, string> = {
  Common: '●',
  Uncommon: '◆',
  Rare: '★',
  Legendary: '✦',
}

export function dexNumber(id: string) {
  return `#${id.slice(-4).toUpperCase()}`
}

export default function PetCard({ pet, onClick, onDeleteRequest }: PetCardProps) {
  const mark = rarityMarks[pet.rarity] || rarityMarks.Common
  const rarityClass = `sticker sticker-${pet.rarity.toLowerCase()}`

  return (
    <article className="pet-card" onClick={onClick}>
      <div className="photo-wrap">
        {pet.photo_url ? (
          <img src={pet.photo_url} alt={pet.name} />
        ) : (
          <div className="photo-fallback">No photo</div>
        )}
        {onDeleteRequest && (
          <button
            type="button"
            className="delete-dot"
            aria-label={`Delete ${pet.name}`}
            onClick={e => {
              e.stopPropagation()
              onDeleteRequest()
            }}
          >
            ×
          </button>
        )}
        <span className={rarityClass}>{mark} {pet.rarity}</span>
      </div>
      <div className="meta">
        <div className="dex">{dexNumber(pet.id)}</div>
        <h3>{pet.name}</h3>
        <div className="species">{pet.species}</div>
      </div>
    </article>
  )
}
