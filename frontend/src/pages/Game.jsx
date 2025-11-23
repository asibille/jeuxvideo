import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Games() {
  const { user, logout } = useAuth();
  const [games, setGames] = useState([]);
  const [formData, setFormData] = useState({
    titre: '',
    genre: '',
    plateforme: '',
    editeur: '',
    developpeur: '',
    annee_sortie: '',
    metacritic_score: '',
    temps_jeu_heures: '',
    termine: false
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  // Charger les jeux
  useEffect(() => {
    fetchGames();
  }, []);

  async function fetchGames() {
    try {
      const res = await api.get('/games');
      setGames(res.data);
    } catch (err) {
      console.error("Erreur fetchGames:", err);
      if (err.response?.status === 401) logout();
      else setError("Impossible de charger les jeux.");
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!formData.titre.trim()) {
      setError('Le titre est obligatoire.');
      return;
    }

    const payload = {
      ...formData,
      genre: formData.genre.split(',').map(g => g.trim()).filter(Boolean),
      plateforme: formData.plateforme.split(',').map(p => p.trim()).filter(Boolean),
      annee_sortie: formData.annee_sortie ? Number(formData.annee_sortie) : undefined,
      metacritic_score: formData.metacritic_score ? Number(formData.metacritic_score) : undefined,
      temps_jeu_heures: formData.temps_jeu_heures ? Number(formData.temps_jeu_heures) : undefined
    };

    try {
      if (editingId) {
        const res = await api.patch(`/games/${editingId}`, payload);
        setGames(games.map(g => (g._id === editingId ? res.data : g)));
      } else {
        const res = await api.post('/games', payload);
        setGames([...games, res.data]);
      }
      setEditingId(null);
      setFormData({
        titre: '',
        genre: '',
        plateforme: '',
        editeur: '',
        developpeur: '',
        annee_sortie: '',
        metacritic_score: '',
        temps_jeu_heures: '',
        termine: false
      });
    } catch (err) {
      console.error("Erreur handleSubmit:", err);
      setError("Erreur lors de l’opération.");
    }
  }

  function startEdit(game) {
    setEditingId(game._id);
    setFormData({
      titre: game.titre || '',
      genre: game.genre?.join(', ') || '',
      plateforme: game.plateforme?.join(', ') || '',
      editeur: game.editeur || '',
      developpeur: game.developpeur || '',
      annee_sortie: game.annee_sortie || '',
      metacritic_score: game.metacritic_score || '',
      temps_jeu_heures: game.temps_jeu_heures || '',
      termine: game.termine || false
    });
    setError('');
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/games/${id}`);
      setGames(games.filter(g => g._id !== id));
    } catch (err) {
      console.error("Erreur handleDelete:", err);
      setError("Impossible de supprimer le jeu.");
    }
  }

  return (
    <div className="container">
      <h2>Ma collection de jeux</h2>
      <p>Connecté en tant que <strong>{user?.email}</strong></p>
      <button className="logout-btn" onClick={logout}>Déconnexion</button>

      <form onSubmit={handleSubmit}>
        <input name="titre" placeholder="Titre" value={formData.titre} onChange={handleChange} required />
        <input name="genre" placeholder="Genres (séparés par des virgules)" value={formData.genre} onChange={handleChange} />
        <input name="plateforme" placeholder="Plateformes" value={formData.plateforme} onChange={handleChange} />
        <input name="editeur" placeholder="Éditeur" value={formData.editeur} onChange={handleChange} />
        <input name="developpeur" placeholder="Développeur" value={formData.developpeur} onChange={handleChange} />
        <input name="annee_sortie" type="number" placeholder="Année de sortie" value={formData.annee_sortie} onChange={handleChange} />
        <input name="metacritic_score" type="number" placeholder="Score Metacritic" value={formData.metacritic_score} onChange={handleChange} />
        <input name="temps_jeu_heures" type="number" placeholder="Temps de jeu (h)" value={formData.temps_jeu_heures} onChange={handleChange} />
        <label>
          <input type="checkbox" name="termine" checked={formData.termine} onChange={handleChange} />
          Terminé ?
        </label>

        {error && <div style={{ color: 'red' }}>{error}</div>}

        <div className="contact-form-buttons">
          <button type="submit" className="contact-form-btn">{editingId ? 'Mettre à jour' : 'Ajouter'}</button>
          {editingId && (
            <button type="button" className="contact-form-btn cancel-btn" onClick={() => {
              setEditingId(null);
              setFormData({ titre:'', genre:'', plateforme:'', editeur:'', developpeur:'', annee_sortie:'', metacritic_score:'', temps_jeu_heures:'', termine:false });
              setError('');
            }}>
              Annuler
            </button>
          )}
        </div>
      </form>

      <ul className="contacts-container">
        {games.map(g => (
          <li key={g._id} className="contact-card">
            <div className="contact-card-info">
              <strong>{g.titre}</strong> — {g.genre?.join(', ')} — {g.plateforme?.join(', ')} — {g.editeur} — {g.developpeur} — {g.annee_sortie} — Metacritic: {g.metacritic_score} — {g.temps_jeu_heures}h — Terminé: {g.termine ? 'Oui' : 'Non'}
            </div>
            <div className="contact-card-buttons">
              <button className="edit-btn" onClick={() => startEdit(g)}>Modifier</button>
              <button className="delete-btn" onClick={() => handleDelete(g._id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
