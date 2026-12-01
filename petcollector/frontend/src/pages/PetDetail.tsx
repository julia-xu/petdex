import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { Pet } from '../types/pet'
import AppHeader from '../components/AppHeader'
import { dexNumber } from '../components/PetCard'

const rarityMarks: Record<string, string> = {
  Common: '●',
  Uncommon: '◆',
  Rare: '★',
  Legendary: '✦',
}

const chipClasses = ['', 'chip-sky', 'chip-leaf', 'chip-lilac']

export default function PetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pet, setPet] = useState<Pet | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPet()
  }, [id])

  const fetchPet = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/pets/${id}`)
      setPet(response.data)
    } catch (err) {
      setError('Pet not found')
    } finally {
      setLoading(false)
    }
  }

  const caughtOn = pet
    ? new Date(pet.collected_at).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      })
    : ''

  return (
    <div className="app">
      <AppHeader />

      {loading ? (
        <p className="empty">Opening this entry…</p>
      ) : error || !pet ? (
        <div className="empty">
          <p>{error || 'Pet not found'}</p>
          <button type="button" className="btn btn-quiet" onClick={() => navigate('/')}>
            Back to the book
          </button>
        </div>
      ) : (
        <>
          <button type="button" className="back" onClick={() => navigate('/')}>
            ← Back to the book
          </button>

          <div className="hero">
            {pet.photo_url ? (
              <img src={pet.photo_url} alt={pet.name} />
            ) : (
              <div className="photo-fallback">No photo</div>
            )}
            <div className="plate">
              <div className="dex">
                {dexNumber(pet.id)} · {rarityMarks[pet.rarity] || '●'} {pet.rarity}
              </div>
              <h1>{pet.name}</h1>
              <div className="who">{pet.species}</div>
            </div>
          </div>

          <div className="blocks">
            <article className="panel">
              <h2>Dex entry</h2>
              <p>{pet.personality}</p>
            </article>
            <div className="side">
              {pet.fun_fact && (
                <article className="note">
                  <h2>Fun fact</h2>
                  <p>{pet.fun_fact}</p>
                </article>
              )}
              <article className="panel">
                <h2>Traits</h2>
                {pet.tags.length > 0 ? (
                  <div className="chips">
                    {pet.tags.map((tag, index) => (
                      <span key={tag} className={`chip ${chipClasses[index % chipClasses.length]}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="species">No traits yet</p>
                )}
                <p className="species" style={{ marginTop: '12px' }}>Caught {caughtOn}</p>
              </article>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
