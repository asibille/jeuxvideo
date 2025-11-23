import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function GameCard({ game, onDeleted }) {
  const navigate = useNavigate()

  async function handleDelete() {
    if (!confirm(`Supprimer "${game.titre}" ?`)) return

    try {
      await api.request(`/api/games/${game._id || game.id}`, {
        method: 'DELETE'
      })
      onDeleted && onDeleted()
    } catch (err) {
      alert('Erreur: ' + (err.message || JSON.stringify(err)))
    }
  }

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>
          {game.titre || '—'}
        </div>

        {game.genre?.length > 0 && (
          <div className="small">
            <strong>Genres:</strong> {game.genre.join(', ')}
          </div>
        )}

        {game.plateforme?.length > 0 && (
          <div className="small">
            <strong>Plateformes:</strong> {game.plateforme.join(', ')}
          </div>
        )}

        {game.editeur && (
          <div className="small">
            <strong>Éditeur:</strong> {game.editeur}
          </div>
        )}

        {game.developpeur && (
          <div className="small">
            <strong>Développeur:</strong> {game.developpeur}
          </div>
        )}

        {game.annee_sortie && (
          <div className="small">
            <strong>Année:</strong> {game.annee_sortie}
          </div>
        )}

        {typeof game.metacritic_score === 'number' && (
          <div className="small">
            <strong>Metacritic:</strong> {game.metacritic_score}/100
          </div>
        )}

        {typeof game.temps_jeu_heures === 'number' && (
          <div className="small">
            <strong>Temps de jeu:</strong> {game.temps_jeu_heures}h
          </div>
        )}

        <div className="small">
          <strong>Terminé:</strong> {game.termine ? 'Oui' : 'Non'}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          onClick={() => navigate(`/games/${game._id || game.id}/edit`)}
          className="btn"
          style={{ background: '#e2e8f0', color: '#0f172a' }}
        >
          Éditer
        </button>

        <button
          onClick={handleDelete}
          className="btn"
          style={{ background: '#ef4444' }}
        >
          Supprimer
        </button>
      </div>
    </div>
  )
}
