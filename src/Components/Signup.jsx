// src/Components/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [company, setCompany] = useState("");
  const [isAgency, setIsAgency] = useState("yes");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const user = { name: fullName, email, phone, company, isAgency };
    localStorage.setItem("popxUser", JSON.stringify(user));
    navigate("/account");
  };

  const disabled = !fullName || !phone || !email || !pw;

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Create your PopX account</h1>

        <form className="form mt-24" onSubmit={onSubmit}>
          <label className="label" htmlFor="name">Full Name*</label>
          <input
            id="name"
            className="input"
            placeholder="Marry Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label className="label mt-16" htmlFor="phone">Phone number*</label>
          <input
            id="phone"
            className="input"
            placeholder="9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label className="label mt-16" htmlFor="email">Email address*</label>
          <input
            id="email"
            className="input"
            type="email"
            placeholder="marry@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label mt-16" htmlFor="pw">Password*</label>
          <input
            id="pw"
            className="input"
            type="password"
            placeholder="••••••••"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />

          <label className="label mt-16" htmlFor="company">Company name</label>
          <input
            id="company"
            className="input"
            placeholder="PopX Pvt Ltd"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <fieldset className="mt-16">
            <legend className="label">Are you an Agency?*</legend>
            <div className="radio-row">
              <label className="radio">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={isAgency === "yes"}
                  onChange={() => setIsAgency("yes")}
                />
                <span>Yes</span>
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={isAgency === "no"}
                  onChange={() => setIsAgency("no")}
                />
                <span>No</span>
              </label>
            </div>
          </fieldset>

          <button className="btn btn-primary mt-24" disabled={disabled}>
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

