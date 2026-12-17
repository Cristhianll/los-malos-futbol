import { MIN_SCORE, MAX_SCORE } from "../balance.js";

export default function PlayerList({ players, onChange, onRemove }) {
  if (!players.length) return <p className="empty">Todavía no hay jugadores.</p>;

  return (
    <ul className="players">
      {players.map((p) => (
        <li key={p.id}>
          <input
            type="checkbox"
            checked={p.active}
            onChange={(e) => onChange(p.id, { active: e.target.checked })}
            aria-label={`${p.name} juega hoy`}
          />
          <span className={p.active ? "name" : "name off"}>{p.name}</span>
          <select
            value={p.score}
            onChange={(e) => onChange(p.id, { score: +e.target.value })}
            aria-label={`Puntaje de ${p.name}`}
          >
            {Array.from({ length: MAX_SCORE - MIN_SCORE + 1 }, (_, i) => i + MIN_SCORE).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <button className="x" onClick={() => onRemove(p.id)} aria-label={`Quitar a ${p.name}`}>✕</button>
        </li>
      ))}
    </ul>
  );
}
