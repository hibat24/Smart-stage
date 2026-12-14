
import { useState } from 'react'

function StageForm({ initialData, onSubmit, onCancel }) {

  // Initialiser les champs du formulaire
  const [form, setForm] = useState({
    titre: initialData?.titre || '',
    entreprise: initialData?.entreprise || '',
    ville: initialData?.ville || '',
    domaine: initialData?.domaine || '',
    duree: initialData?.duree || '',
    description: initialData?.description || '',
  })

  // Modifier un champ
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Envoyer le formulaire
  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        {initialData ? 'Modifier une offre' : 'Ajouter une offre'}
      </h2>

      <div>
        <label className="block mb-1 font-medium">Titre</label>
        <input
          type="text"
          name="titre"
          value={form.titre}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Entreprise</label>
        <input
          type="text"
          name="entreprise"
          value={form.entreprise}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Ville</label>
        <input
          type="text"
          name="ville"
          value={form.ville}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Domaine</label>
        <input
          type="text"
          name="domaine"
          value={form.domaine}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Durée</label>
        <input
          type="text"
          name="duree"
          value={form.duree}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          rows="4"
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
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
