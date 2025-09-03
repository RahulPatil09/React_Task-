// src/Components/Welcome.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Welcome to PopX</h1>
        <p className="muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div className="stack mt-24">
          <Link to="/signup">
            <button className="btn btn-primary">Create Account</button>
          </Link>

          <Link to="/login">
            <button className="btn btn-secondary">
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}


