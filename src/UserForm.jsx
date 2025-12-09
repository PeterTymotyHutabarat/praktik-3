import React, { useState } from "react";
import "./UserForm.css";

export default function UserForm() {
  // multiple state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const payload = { name: name.trim(), email: email.trim(), age: age.trim() };
    setSubmitted(payload);
    // optional: clear form
    setName(""); setEmail(""); setAge("");
  }

  return (
    <div className="userform">
      <h2>User Form</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Nama
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Masukkan nama"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
        </label>

        <label>
          Umur
          <input
            type="number"
            value={age}
            onChange={e => setAge(e.target.value)}
            placeholder="Masukkan umur"
            min="0"
          />
        </label>

        <button type="submit" className="submit-btn">Kirim</button>
      </form>

      {submitted && (
        <div className="result">
          <h3>Data Diterima</h3>
          <p><strong>Nama:</strong> {submitted.name || "-"}</p>
          <p><strong>Email:</strong> {submitted.email || "-"}</p>
          <p><strong>Umur:</strong> {submitted.age || "-"}</p>
        </div>
      )}
    </div>
  );
}
