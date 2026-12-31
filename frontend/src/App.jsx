
import {
  Routes,
  Route,
  Navigate,
  NavLink,
} from 'react-router-dom';

import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import EspaceEtudiant from './pages/EspaceEtudiant';
import EspaceAdmin from './pages/EspaceAdmin';
import CandidaturesAdmin from './pages/CandidaturesAdmin';

import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, token, logout } = useAuth();

  const isAuthenticated = Boolean(user && token);

  return (
    <>
      <Header />

      {isAuthenticated && (
        <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4 items-center">
          {user.role === 'ETUDIANT' && (
            <NavLink
              to="/etudiant"
              className={({ isActive }) =>
                isActive ? 'font-bold underline' : ''
              }
            >
              Espace étudiant
            </NavLink>
          )}

          {user.role === 'ADMIN' && (
            <>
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
            </>
          )}

          <span className="text-gray-600">
            Bonjour, {user.nom}
          </span>

          <button
            onClick={logout}
            className="text-red-600 font-semibold"
          >
            Déconnexion
          </button>
        </nav>
      )}

      <Routes>
        {/* Routes publiques */}
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to={user.role === 'ADMIN' ? '/admin' : '/etudiant'} replace />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated
              ? <Navigate to={user.role === 'ADMIN' ? '/admin' : '/etudiant'} replace />
              : <Register />
          }
        />

        {/* Routes réservées aux étudiants */}
        <Route element={<ProtectedRoute allowedRoles={['ETUDIANT']} />}>
          <Route path="/etudiant" element={<EspaceEtudiant />} />
        </Route>

        {/* Routes réservées aux administrateurs */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<EspaceAdmin />} />
          <Route
            path="/admin/candidatures"
            element={<CandidaturesAdmin />}
          />
        </Route>

        {/* Page d'accueil */}
        <Route
          path="/"
          element={
            <Navigate
              to={
                !isAuthenticated
                  ? '/login'
                  : user.role === 'ADMIN'
                    ? '/admin'
                    : '/etudiant'
              }
              replace
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
