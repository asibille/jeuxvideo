import React, { useState, useEffect } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function GameForm({ initial = null, onSaved }) {
  const [titre, setTitre] = useState(initial?.titre || '')
  const [genre, setGenre] = useState(initial?.genre?.join(', ') || '')
  const [plateforme, setPlateforme] = useState(initial?.plateforme?.join(', ') || '')
  const [editeur, setEditeur] = useState(initial?.editeur || '')
  const [developpeur, setDeveloppeur] = useState(initial?.developpeur || '')
  const [annee, setAnnee] = useState(initial?.annee_sortie || '')
  const [score, setScore] = useState(initial?.metacritic_score || '')
  const [tempsJeu, setTempsJeu] = useState(initial?.temps_jeu_heures || '')
  const [termine, setTermine] = useState(initial?.termine || false)

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setTitre(initial?.titre || '')
    setGenre(initial?.genre?.join(', ') || '')
    setPlateforme(initial?.plateforme?.join(', ') || '')
    setEditeur(initial?.editeur || '')
    setDeveloppeur(initial?.developpeur || '')
    setAnnee(initial?.annee_sortie || '')
    setScore(initial?.metacritic_score || '')
    setTempsJeu(initial?.temps_jeu_heures || '')
    setTermine(initial?.termine || false)
  }, [initial])

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const payload = {
      titre,
      genre: genre.split(',').map(g => g.trim()).filter(Boolean),
      plateforme: plateforme.split(',').map(p => p.trim()).filter(Boolean),
      editeur,
      developpeur,
      annee_sortie: annee,
      metacritic_score: score,
      temps_jeu_heures: tempsJeu,
      termine
    }

    try {
      if (initial && (initial._id || initial.id)) {
        await api.patch(`/games/${initial._id || initial.id}`, payload)
      } else {
        await api.post('/games', payload)
      }

      onSaved && onSaved()
      navigate('/games')
    } catch (err) {
      alert('Erreur: ' + (err.response?.data?.error || err.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div style={{ display: 'grid', gap: 8 }}>

        <label>
          Titre du jeu
          <input
            className="input"
            value={titre}
            onChange={e => setTitre(e.target.value)}
            required
          />
        </label>

        <label>
          Genres (séparés par des virgules)
          <input
            className="input"
            value={genre}
            onChange={e => setGenre(e.target.value)}
          />
        </label>

        <label>
          Plateformes (séparées par des virgules)
          <input
            className="input"
            value={plateforme}
            onChange={e => setPlateforme(e.target.value)}
          />
        </label>

        <label>
          Éditeur
          <input
            className="input"
            value={editeur}
            onChange={e => setEditeur(e.target.value)}
          />
        </label>

        <label>
          Développeur
          <input
            className="input"
            value={developpeur}
            onChange={e => setDeveloppeur(e.target.value)}
          />
        </label>

        <label>
          Année de sortie
          <input
            className="input"
            type="number"
            value={annee}
            onChange={e => setAnnee(e.target.value)}
          />
        </label>

        <label>
          Score Metacritic
          <input
            className="input"
            type="number"
            value={score}
            onChange={e => setScore(e.target.value)}
          />
        </label>

        <label>
          Temps de jeu (heures)
          <input
            className="input"
            type="number"
            value={tempsJeu}
            onChange={e => setTempsJeu(e.target.value)}
          />
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            type="checkbox"
            checked={termine}
            onChange={e => setTermine(e.target.checked)}
          />
          Jeu terminé ?
        </label>

        <div>
          <button className="btn" disabled={loading}>
            {loading ? '...' : 'Enregistrer'}
          </button>
        </div>

      </div>
    </form>
  )
}
