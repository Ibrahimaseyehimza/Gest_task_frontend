// Login.jsx
import React, { useState } from "react";
import api from "../api/axios";
import { saveAuthData } from "../auth/auth";

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/login", formData);
      if (res.data.success) {
        saveAuthData(res.data.user, res.data.token);
        setMessage("Connexion réussie !");
        onLogin(res.data.user);
      } else {
        setMessage(res.data.message || "Erreur connexion");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur serveur");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Connexion</h3>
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
      <button type="submit" style={{ width: "100%" }}>
        Se connecter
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
