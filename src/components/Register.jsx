// // Register.jsx
// import React, { useState } from "react";
// import api from "../api/axios";
// import { saveAuthData } from "../auth/auth";
// const roles = [
//   { label: "Admin", value: "admin" },
//   { label: "Manager", value: "manager" },
//   { label: "Employer", value: "employer" },
// ];

// export default function Register({ onRegister }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     password_confirmation: "",
//     role: roles[0].value,
//   });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {
//       const res = await api.post("/register", formData);
//       if (res.data.success) {
//         saveAuthData(res.data.user, res.data.token);
//         setMessage("Inscription réussie !");
//         onRegister(res.data.user);
//       } else {
//         setMessage(res.data.message || "Erreur inscription");
//       }
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Erreur serveur");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
//       <h3>Inscription</h3>
//       <input
//         type="text"
//         name="name"
//         placeholder="Nom"
//         value={formData.name}
//         onChange={handleChange}
//         required
//         style={{ width: "100%", marginBottom: 10 }}
//       />
//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         required
//         style={{ width: "100%", marginBottom: 10 }}
//       />
//       <input
//         type="password"
//         name="password"
//         placeholder="Mot de passe"
//         value={formData.password}
//         onChange={handleChange}
//         required
//         style={{ width: "100%", marginBottom: 10 }}
//       />
//       <input
//         type="password"
//         name="password_confirmation"
//         placeholder="Confirmer mot de passe"
//         value={formData.password_confirmation}
//         onChange={handleChange}
//         required
//         style={{ width: "100%", marginBottom: 10 }}
//       />
//       <select
//         name="role"
//         value={formData.role}
//         onChange={handleChange}
//         required
//         style={{ width: "100%", marginBottom: 10 }}
//       >
//         {roles.map((r) => (
//           <option key={r.value} value={r.value}>
//             {r.label}
//           </option>
//         ))}
//       </select>
//       <button type="submit" style={{ width: "100%" }}>
//         S’inscrire
//       </button>
//       {message && (
//         <p
//           style={{
//             marginTop: 10,
//             padding: 10,
//             backgroundColor: "#eee",
//             borderRadius: 5,
//           }}
//         >
//           {message}
//         </p>
//       )}
//     </form>
//   );
// }










// Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Assurez-vous d'avoir react-router-dom
import api from "../api/axios";
import { saveAuthData } from "../auth/auth";

const roles = [
  { label: "Admin", value: "admin" },
  { label: "Manager", value: "manager" },
  { label: "Employé", value: "employee" },
];

export default function Register({ onRegister }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: roles[0].value,
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Fonction pour rediriger selon le rôle
  const redirectByRole = (role) => {
    switch (role) {
      case 'admin':
        navigate('/admin');
        break;
      case 'manager':
        navigate('/manager');
        break;
      case 'employee':
        navigate('/employee');
        break;
      default:
        navigate('/dashboard'); // Route par défaut
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/register", formData);
      if (res.data.success) {
        saveAuthData(res.data.user, res.data.token);
        setMessage("Inscription réussie !");
        
        // Redirection basée sur l'URL fournie par le backend ou le rôle
        if (res.data.redirect_url) {
          navigate(res.data.redirect_url);
        } else {
          redirectByRole(res.data.user.role);
        }
        
        // Optionnel : appeler onRegister si nécessaire
        onRegister(res.data.user);
      } else {
        setMessage(res.data.message || "Erreur inscription");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur serveur");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
      <h3>Inscription</h3>
      <input
        type="text"
        name="name"
        placeholder="Nom"
        value={formData.name}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: 10 }}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: 10 }}
      />
      <input
        type="password"
        name="password"
        placeholder="Mot de passe"
        value={formData.password}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: 10 }}
      />
      <input
        type="password"
        name="password_confirmation"
        placeholder="Confirmer mot de passe"
        value={formData.password_confirmation}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: 10 }}
      />
      <select
        name="role"
        value={formData.role}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: 10 }}
      >
        {roles.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </select>
      <button type="submit" style={{ width: "100%" }}>
        S'inscrire
      </button>
      {message && (
        <p
          style={{
            marginTop: 10,
            padding: 10,
            backgroundColor: "#eee",
            borderRadius: 5,
          }}
        >
          {message}
        </p>
      )}
    </form>
  );
}