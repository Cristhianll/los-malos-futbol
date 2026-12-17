import { useMemo, useState } from "react";
import { balanceTeams } from "./balance.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import PlayerForm from "./components/PlayerForm.jsx";
import PlayerList from "./components/PlayerList.jsx";
import Segmented from "./components/Segmented.jsx";
import Results from "./components/Results.jsx";

export default function App() {
  const [players, setPlayers] = useLocalStorage("losmalos:players", []);
  const [size, setSize] = useState(5);
  const [teamCount, setTeamCount] = useState(2);
  const [result, setResult] = useState(null);

  const active = useMemo(() => players.filter((p) => p.active), [players]);
  const needed = size * teamCount;
  const ready = active.length === needed;

  const update = (id, patch) => setPlayers((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const remove = (id) => setPlayers((ps) => ps.filter((p) => p.id !== id));

  const draw = () => {
    if (ready) setResult(balanceTeams(active, teamCount, size));
  };

  const status = ready
    ? "✓"
    : active.length < needed
    ? `(faltan ${needed - active.length})`
    : `(sobran ${active.length - needed})`;

  return (
    <main>
      <h1>⚽ Los malos para el fútbol</h1>
      <p className="sub">Agrega jugadores con nota del 1 al 7 y sortea equipos parejos.</p>

      <section className="card">
        <h2>Agregar jugador</h2>
        <PlayerForm onAdd={(p) => setPlayers((ps) => [...ps, p])} />
      </section>

      <section className="card">
        <h2>Jugadores</h2>
        <p className={`cnt ${ready ? "ok" : "err"}`}>
          {active.length} jugando · se necesitan {needed} {status}
        </p>
        <PlayerList players={players} onChange={update} onRemove={remove} />
      </section>

      <section className="card">
        <h2>Formato</h2>
        <Segmented
          label="Jugadores por equipo"
          value={size}
          onChange={setSize}
          options={[{ value: 5, label: "Fútbol 5" }, { value: 7, label: "Fútbol 7" }]}
        />
        <Segmented
          label="Cantidad de equipos"
          value={teamCount}
          onChange={setTeamCount}
          options={[{ value: 2, label: "2 equipos" }, { value: 3, label: "3 equipos" }]}
        />
        <button className="pri big" onClick={draw} disabled={!ready}>🎲 Sortear equipos</button>
      </section>

      {result && <Results result={result} />}
    </main>
  );
}
