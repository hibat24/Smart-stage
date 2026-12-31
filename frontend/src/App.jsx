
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

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg border font-medium transition-all duration-200 ${
      isActive
        ? 'bg-pink-600 text-white border-pink-600 shadow-md'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-500 hover:text-blue-600'
    }`;

  return (
    <>
      <Header />

      {isAuthenticated && (
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap gap-3 items-center">

            {user.role === 'ETUDIANT' && (
              <NavLink to="/etudiant" className={linkStyle}>
                Espace étudiant
              </NavLink>
            )}

            {user.role === 'ADMIN' && (
              <>
                <NavLink to="/admin" end className={linkStyle}>
                  Admin : offres
                </NavLink>

                <NavLink to="/admin/candidatures" className={linkStyle}>
                  Admin : candidatures
                </NavLink>
              </>
            )}

            <div className="flex-1" />

            <span className="px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-700 font-medium">
              Bonjour, {user.nom}
            </span>

            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-red-500 bg-white text-red-600 font-semibold hover:bg-red-600 hover:text-white transition-all duration-200"
            >
              Déconnexion
            </button>

          </div>
        </nav>
      )}

      <Routes>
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

        <Route element={<ProtectedRoute allowedRoles={['ETUDIANT']} />}>
          <Route path="/etudiant" element={<EspaceEtudiant />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<EspaceAdmin />} />
          <Route
            path="/admin/candidatures"
            element={<CandidaturesAdmin />}
          />
        </Route>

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
