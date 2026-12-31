import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateSkills } from '../services/authService'

export default function MonProfil() {
  const { user, refreshUser } = useAuth()
  const [skills, setSkills] = useState(user.skills || '')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    try {
      await updateSkills(skills)
      await refreshUser()
      setMessage('Compétences enregistrées.')
    } catch (err) {
      setMessage('Erreur : ' + err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 mb-6">
      <h2 className="text-xl font-bold mb-2">Mon profil : Skills</h2>
      <input
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        placeholder="React, SQL, Python"
        maxLength={500}
        className="w-full border rounded-lg px-3 py-2 mb-3"
      />
      <button className="bg-pink-600 text-white px-4 py-2 rounded-lg">Enregistrer</button>
      {message && <p className="mt-2">{message}</p>}
    </form>
  )
}