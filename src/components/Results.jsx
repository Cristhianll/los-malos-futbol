const COLORS = ["#1f9d4d", "#2f7de1", "#e08a1e"];

function toText({ teams, diff }) {
  const body = teams
    .map((t, i) => `Equipo ${i + 1} (${t.total} pts)\n${t.players.map((p) => `- ${p.name} (${p.score})`).join("\n")}`)
    .join("\n\n");
  return `⚽ Los malos para el fútbol\n\n${body}\n\nDiferencia: ${diff}`;
}

export default function Results({ result }) {
  const text = toText(result);
  const copy = () => navigator.clipboard?.writeText(text);

  return (
    <section aria-live="polite">
      <p className="diff">
        Diferencia entre equipos: <b>{result.diff}</b>
        {result.diff === 0 ? " (perfecto)" : result.diff <= 1 ? " (muy parejo)" : ""}
      </p>
      {result.teams.map((t, i) => (
        <article key={i} className="card team" style={{ borderLeftColor: COLORS[i] }}>
          <h3>
            <span>Equipo {i + 1}</span>
            <span className="tag">{t.total} pts</span>
          </h3>
          <ul>
            {t.players.map((p) => (
              <li key={p.id}><span>{p.name}</span><span>{p.score}</span></li>
            ))}
          </ul>
        </article>
      ))}
      <div className="row">
        <button onClick={copy}>Copiar</button>
        <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          Compartir por WhatsApp
        </a>
      </div>
    </section>
  );
}
