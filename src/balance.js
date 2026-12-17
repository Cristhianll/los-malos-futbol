export const MIN_SCORE = 1;
export const MAX_SCORE = 7;

export const teamTotal = (team) => team.reduce((acc, p) => acc + p.score, 0);

const spread = (teams) => {
  const totals = teams.map(teamTotal);
  return Math.max(...totals) - Math.min(...totals);
};

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Un intento: reparto goloso (el más fuerte al equipo más débil) + mejora por intercambios
function attempt(pool, teamCount, size) {
  const sorted = shuffle(pool).sort((a, b) => b.score - a.score);
  const teams = Array.from({ length: teamCount }, () => []);

  for (const player of sorted) {
    let best = -1;
    let bestValue = Infinity;
    teams.forEach((team, i) => {
      if (team.length >= size) return;
      const value = teamTotal(team) + Math.random() * 0.5;
      if (value < bestValue) {
        bestValue = value;
        best = i;
      }
    });
    teams[best].push(player);
  }

  let improved = true;
  let guard = 0;
  while (improved && guard++ < 50) {
    improved = false;
    for (let a = 0; a < teamCount; a++)
      for (let b = a + 1; b < teamCount; b++)
        for (let i = 0; i < size; i++)
          for (let j = 0; j < size; j++) {
            const before = spread(teams);
            [teams[a][i], teams[b][j]] = [teams[b][j], teams[a][i]];
            if (spread(teams) < before) improved = true;
            else [teams[a][i], teams[b][j]] = [teams[b][j], teams[a][i]];
          }
  }
  return teams;
}

/**
 * Reparte `pool` en `teamCount` equipos de `size` jugadores minimizando la
 * diferencia entre el equipo más fuerte y el más débil. Entre las mejores
 * soluciones elige una al azar para que cada sorteo pueda variar.
 */
export function balanceTeams(pool, teamCount, size, tries = 150) {
  if (pool.length !== teamCount * size) {
    throw new Error(`Se necesitan exactamente ${teamCount * size} jugadores`);
  }
  let best = Infinity;
  let solutions = [];
  for (let n = 0; n < tries; n++) {
    const teams = attempt(pool, teamCount, size);
    const d = spread(teams);
    if (d < best) {
      best = d;
      solutions = [teams];
    } else if (d === best && solutions.length < 30) {
      solutions.push(teams);
    }
  }
  const teams = solutions[Math.floor(Math.random() * solutions.length)]
    .map((players) => ({ players: [...players].sort((a, b) => b.score - a.score), total: teamTotal(players) }))
    .sort((a, b) => b.total - a.total);
  return { teams, diff: best };
}
