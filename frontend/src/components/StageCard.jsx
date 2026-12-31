
function StageCard({ stage, onVoirDetails }) {
  return (
    <div
      onClick={() => onVoirDetails(stage.id)}
      className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition cursor-pointer"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {stage.titre}
      </h2>

      <p className="text-gray-600 mb-2">
        Entreprise : {stage.entreprise}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="text-sm bg-gray-100 rounded px-2 py-1">
          {stage.ville}
        </span>

        <span className="text-sm bg-gray-100 rounded px-2 py-1">
          {stage.domaine}
        </span>

        <span className="text-sm bg-gray-100 rounded px-2 py-1">
          {stage.duree}
        </span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation()
          onVoirDetails(stage.id)
        }}
        className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700"
      >
        Voir détails
      </button>
    </div>
  )
}

export default StageCard
