import React from "react";
import Counter from "./Counter";
import UserForm from "./UserForm";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Praktik Pertemuan 4</h1>
        <p>Latihan State dasar & Form - React (Vite)</p>
      </header>

      <main className="grid">
        <section className="card"><Counter /></section>
        <section className="card"><UserForm /></section>
      </main>

      <footer>
        <p>Selamat belajar — praktik 4.</p>
      </footer>
    </div>
  );
}
