import { useState, useEffect } from 'react'
import axios from 'axios'
import PhotoUploader from '../components/PhotoUploader'
import PetCard from '../components/PetCard'
import AppHeader from '../components/AppHeader'
import type { Pet } from '../types/pet'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(true)
  const [petToDelete, setPetToDelete] = useState<Pet | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPets()
  }, [])

  useEffect(() => {
    if (!petToDelete) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !deleting) {
        setPetToDelete(null)
        setDeleteError(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [petToDelete, deleting])

  const fetchPets = async () => {
    try {
      const response = await axios.get('http://localhost:8000/pets/')
      const sorted = response.data.sort((a: Pet, b: Pet) =>
        new Date(b.collected_at).getTime() - new Date(a.collected_at).getTime()
      )
      setPets(sorted)
    } catch (err) {
      console.error('Failed to fetch pets', err)
    } finally {
      setLoading(false)
    }
  }

  const handlePetCollected = (newPet: Pet) => {
    setPets(prev => [newPet, ...prev])
  }

  const requestDelete = (pet: Pet) => {
    setDeleteError(null)
    setPetToDelete(pet)
  }

  const cancelDelete = () => {
    if (deleting) return
    setPetToDelete(null)
    setDeleteError(null)
  }

  const confirmDelete = async () => {
    if (!petToDelete) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await axios.delete(`http://localhost:8000/pets/${petToDelete.id}`)
      setPets(prev => prev.filter(pet => pet.id !== petToDelete.id))
      setPetToDelete(null)
    } catch (err) {
      console.error('Failed to delete pet', err)
      setDeleteError('Could not delete this pet. Try again.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="app">
      <AppHeader caught={loading ? undefined : pets.length} />

      <PhotoUploader onPetCollected={handlePetCollected} />

      <div className="section-label">
        <h2>Your collection</h2>
        {!loading && pets.length > 0 && <span>LATEST FIRST</span>}
      </div>

      {loading ? (
        <p className="empty">Opening your book…</p>
      ) : pets.length === 0 ? (
        <p className="empty">No pets yet. Snap the first one.</p>
      ) : (
        <div className="grid">
          {pets.map(pet => (
            <PetCard
              key={pet.id}
              pet={pet}
              onClick={() => navigate(`/pets/${pet.id}`)}
              onDeleteRequest={() => requestDelete(pet)}
            />
          ))}
        </div>
      )}

      {petToDelete && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={cancelDelete}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-pet-title"
            onClick={e => e.stopPropagation()}
          >
            <h2 id="delete-pet-title">Delete {petToDelete.name}?</h2>
            <p>
              This removes {petToDelete.name} from your PetDex. This cannot be undone.
            </p>
            {deleteError && (
              <div className="notice notice-error">{deleteError}</div>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-quiet"
                onClick={cancelDelete}
                disabled={deleting}
                autoFocus
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
