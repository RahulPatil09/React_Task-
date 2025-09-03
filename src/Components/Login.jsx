// src/Components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    // demo-only: simply navigate to Account
    const saved = JSON.parse(localStorage.getItem("popxUser")) || {};
    localStorage.setItem(
      "popxUser",
      JSON.stringify({ ...saved, email: email || saved.email })
    );
    navigate("/account");
  };

  const disabled = !email || !pw;

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Signin to your PopX account</h1>
        <p className="muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <form className="form mt-24" onSubmit={onSubmit}>
          <label className="label" htmlFor="email">Email Address</label>
          <input
            id="email"
            className="input"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label mt-16" htmlFor="password">Password</label>
          <input
            id="password"
            className="input"
            type="password"
            placeholder="Enter password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />

          <button className="btn btn-primary mt-24" disabled={disabled}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
