// import React, { useState, useEffect } from "react";
// import Register from "./components/Register";
// import Login from "./components/Login";
// import { clearAuthData } from "./auth/auth";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [message, setMessage] = useState("");

//   // Au chargement, récupère user en localStorage si existant
//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   const handleLogout = () => {
//     clearAuthData();
//     setUser(null);
//     setMessage("Déconnecté");
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
//       <h2>Authentification React + Laravel</h2>

//       {!user ? (
//         <>
//           <Register onRegister={setUser} />
//           <Login onLogin={setUser} />
//         </>
//       ) : (
//         <div>
//           <h3>Bienvenue, {user.name} !</h3>
//           <p>Rôle : {user.role}</p>
//           <button onClick={handleLogout}>Se déconnecter</button>
//         </div>
//       )}

//       {message && (
//         <p
//           style={{
//             marginTop: 20,
//             padding: 10,
//             backgroundColor: "#eee",
//             borderRadius: 5,
//           }}
//         >
//           {message}
//         </p>
//       )}
//     </div>
//   );
// }







import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import { clearAuthData, getToken, getUser } from "./auth/auth";

// Composants pour chaque rôle (créez-les si ils n'existent pas encore)
const AdminDashboard = () => (
  <div>
    <h1>Dashboard Admin</h1>
    <p>Bienvenue dans l'interface administrateur</p>
  </div>
);

const ManagerDashboard = () => (
  <div>
    <h1>Dashboard Manager</h1>
    <p>Bienvenue dans l'interface manager</p>
  </div>
);

const EmployeDashboard = () => (
  <div>
    <h1>Dashboard Employé</h1>
    <p>Bienvenue dans l'interface employé</p>
  </div>
);

// Composant pour protéger les routes
const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = getUser();
  const token = getToken();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Rediriger vers la bonne route selon le rôle
    switch (user.role) {
      case 'admin':
        return <Navigate to="/admin" replace />;
      case 'manager':
        return <Navigate to="/manager" replace />;
      case 'employee':
        return <Navigate to="/employee" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  return children;
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const token = getToken();
    const savedUser = getUser();
    
    if (token && savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleRegister = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    clearAuthData();
    setUser(null);
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="App">
      <Routes>
        {/* Routes publiques */}
        <Route 
          path="/login" 
          element={
            user ? (
              // Si déjà connecté, rediriger selon le rôle
              user.role === 'admin' ? <Navigate to="/admin" replace /> :
              user.role === 'manager' ? <Navigate to="/manager" replace /> :
              user.role === 'employee' ? <Navigate to="/employee" replace /> :
              <Navigate to="/login" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          } 
        />
        <Route 
          path="/register" 
          element={
            user ? (
              // Si déjà connecté, rediriger selon le rôle
              user.role === 'admin' ? <Navigate to="/admin" replace /> :
              user.role === 'manager' ? <Navigate to="/manager" replace /> :
              user.role === 'employee' ? <Navigate to="/employee" replace /> :
              <Navigate to="/register" replace />
            ) : (
              <Register onRegister={handleRegister} />
            )
          } 
        />

        {/* Routes protégées */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
              <button onClick={handleLogout} style={{ marginTop: 20 }}>
                Se déconnecter
              </button>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/manager" 
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <ManagerDashboard />
              <button onClick={handleLogout} style={{ marginTop: 20 }}>
                Se déconnecter
              </button>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/employee" 
          element={
            <ProtectedRoute allowedRoles={['employee']}>
              <EmployeDashboard />
              <button onClick={handleLogout} style={{ marginTop: 20 }}>
                Se déconnecter
              </button>
            </ProtectedRoute>
          } 
        />

        {/* Route par défaut */}
        <Route 
          path="/" 
          element={
            user ? (
              // Rediriger selon le rôle si connecté
              user.role === 'admin' ? <Navigate to="/admin" replace /> :
              user.role === 'manager' ? <Navigate to="/manager" replace /> :
              user.role === 'employee' ? <Navigate to="/employee" replace /> :
              <Navigate to="/login" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        {/* Route 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;