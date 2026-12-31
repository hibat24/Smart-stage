import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import Header from './components/Header'
import EspaceEtudiant from './pages/EspaceEtudiant'
import EspaceAdmin from './pages/EspaceAdmin'
import CandidaturesAdmin from './pages/CandidaturesAdmin'
export default function App() {
  return (
    <>
      <Header />

      <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4">
        <NavLink
          to="/etudiant"
          className={({ isActive }) =>
            isActive ? 'font-bold underline' : ''
          }
        >
          Espace étudiant
        </NavLink>

        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            isActive ? 'font-bold underline' : ''
          }
        >
          Admin : offres
        </NavLink>
        <NavLink
            to="/admin/candidatures"
            className={({ isActive }) =>
              isActive ? 'font-bold underline' : ''
            }
          >
            Admin : candidatures
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/etudiant" replace />} />
        <Route path="/etudiant" element={<EspaceEtudiant />} />
        <Route path="/admin" element={<EspaceAdmin />} />
        <Route path="/admin/candidatures" element={<CandidaturesAdmin />} />
      </Routes>
    </>
  )
}