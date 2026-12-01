import { useState, useRef } from 'react'
import axios from 'axios'
import type { Pet } from '../types/pet'

interface PhotoUploaderProps {
  onPetCollected: (pet: Pet) => void
}

export default function PhotoUploader({ onPetCollected }: PhotoUploaderProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await axios.post('http://localhost:8000/pets/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onPetCollected(response.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Could not identify this species!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <section className="scan">
        <div className="scan-copy">
          <h2>A new creature?</h2>
          <p>Snap a photo and we’ll write the entry.</p>
        </div>
        <div className="actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => cameraInputRef.current?.click()}
            disabled={loading}
          >
            {loading ? 'Scanning…' : 'Scan pet'}
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
          >
            Upload
          </button>
        </div>
      </section>

      {loading && (
        <div className="notice notice-scan">
          Identifying the species and writing a dex entry…
        </div>
      )}

      {error && (
        <div className="notice notice-error">{error}</div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  )
}
