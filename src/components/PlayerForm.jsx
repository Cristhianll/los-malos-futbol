import { useState } from "react";
import { MIN_SCORE, MAX_SCORE } from "../balance.js";

export default function PlayerForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState(4);

  const submit = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    onAdd({ id: crypto.randomUUID(), name: clean, score, active: true });
    setName("");
  };

  return (
    <form className="row" onSubmit={submit}>
      <input
        type="text"
        value={name}
        maxLength={24}
        placeholder="Nombre del jugador"
        onChange={(e) => setName(e.target.value)}
        aria-label="Nombre"
      />
      <select value={score} onChange={(e) => setScore(+e.target.value)} aria-label="Puntaje">
        {Array.from({ length: MAX_SCORE - MIN_SCORE + 1 }, (_, i) => i + MIN_SCORE).map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
      <button className="pri" type="submit">Agregar</button>
    </form>
  );
}
