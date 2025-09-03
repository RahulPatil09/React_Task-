// src/Components/Account.jsx
import React from "react";
import profilePic from "../assets/profile.png"; 

export default function Account() {
  const user =
    JSON.parse(localStorage.getItem("popxUser")) || {
      name: "Marry Doe",
      email: "Marry@Gmail.Com",
      company: "PopX",
    };

  return (
    <div className="page">
      <div className="card">
        <h2 className="subtitle">Account Settings</h2>

        <div className="profile mt-16">
          <div className="avatar-wrap">
            <img
              className="avatar"
              src={profilePic}
              alt="avatar"
            />
            <span className="badge" />
          </div>

          <div>
            <div className="name">{user.name || "Marry Doe"}</div>
            <div className="email">{user.email || "Marry@Gmail.Com"}</div>
          </div>
        </div>

        <p className="muted mt-16">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat,
          Sed Diam
        </p>

        <div className="divider mt-24" />
      </div>
    </div>
  );
}
