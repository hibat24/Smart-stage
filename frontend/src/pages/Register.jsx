
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [skills, setSkills] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      await register({ nom, email, password, skills });

      navigate('/login', {
        replace: true,
        state: { message: 'Inscription réussie. Connectez-vous.' },
      });
    } catch (err) {
      setError(err.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Créer un compte
        </h1>

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </p>
        )}

        <label className="block mb-2 font-medium">Nom complet</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
          className="w-full border rounded-lg p-3 mb-4"
        />

        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border rounded-lg p-3 mb-4"
        />

        <label className="block mb-2 font-medium">Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
          className="w-full border rounded-lg p-3 mb-4"
        />

        <label className="block mb-2 font-medium">Compétences</label>
        <textarea
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
          placeholder="Ex : React, JavaScript, Python"
          rows={3}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pink-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Inscription...' : "S'inscrire"}
        </button>

        <p className="text-center mt-5">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-purple-600 font-semibold">
            Se connecter
          </Link>
        </p>
      </form>
    </div>
  );
}
