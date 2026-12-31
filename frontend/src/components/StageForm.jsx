
import { useState } from 'react'

function StageForm({ initialData, onSubmit, onCancel }) {

  // 1. Initialiser les champs du formulaire
  const [form, setForm] = useState({
    titre: initialData?.titre || '',
    entreprise: initialData?.entreprise || '',
    ville: initialData?.ville || '',
    domaine: initialData?.domaine || '',
    duree: initialData?.duree || '',
    description: initialData?.description || '',
    competences: initialData?.competences || ''
  })

  // 2. Modifier un champ
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // 3. Envoyer le formulaire
  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <h2 className="text-2xl font-bold text-pink-600 mb-4">
        {initialData ? 'Modifier une offre' : 'Ajouter une offre'}
      </h2>

      {/* Titre */}
      <div>
        <label className="block mb-1 font-medium">
          Titre
        </label>
        <input
          type="text"
          name="titre"
          value={form.titre}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Entreprise */}
      <div>
        <label className="block mb-1 font-medium">
          Entreprise
        </label>
        <input
          type="text"
          name="entreprise"
          value={form.entreprise}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Ville */}
      <div>
        <label className="block mb-1 font-medium">
          Ville
        </label>
        <input
          type="text"
          name="ville"
          value={form.ville}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Domaine */}
      <div>
        <label className="block mb-1 font-medium">
          Domaine
        </label>
        <input
          type="text"
          name="domaine"
          value={form.domaine}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Durée */}
      <div>
        <label className="block mb-1 font-medium">
          Durée
        </label>
        <input
          type="text"
          name="duree"
          value={form.duree}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block mb-1 font-medium">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          rows="4"
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Compétences */}
      <div>
        <label className="block mb-1 font-medium">
          Compétences
        </label>

        <input
          type="text"
          name="competences"
          value={form.competences}
          onChange={handleChange}
          placeholder="Séparées par des virgules : React, SQL"
          className="w-full border rounded-lg px-3 py-2"
        />

        <p className="text-sm text-gray-500 mt-1">
          Séparées par des virgules : React, SQL
        </p>
      </div>

      {/* Boutons */}
      <div className="flex gap-3 pt-2">

        <button
          type="submit"
          className="bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700"
        >
          Enregistrer
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600"
        >
          Annuler
        </button>

      </div>

    </form>
  )
}

export default StageForm
