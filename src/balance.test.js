import { describe, it, expect } from "vitest";
import { balanceTeams } from "./balance.js";

const make = (scores) => scores.map((score, i) => ({ id: i, name: `J${i}`, score }));

describe("balanceTeams", () => {
  it("reparte 2 equipos de 5 con diferencia mínima", () => {
    const { teams, diff } = balanceTeams(make([7, 6, 5, 5, 4, 4, 3, 3, 2, 1]), 2, 5);
    expect(teams).toHaveLength(2);
    expect(teams.every((t) => t.players.length === 5)).toBe(true);
    expect(diff).toBeLessThanOrEqual(1);
  });

  it("soporta 3 equipos de 7", () => {
    const scores = Array.from({ length: 21 }, (_, i) => (i % 7) + 1);
    const { teams, diff } = balanceTeams(make(scores), 3, 7);
    expect(teams.flatMap((t) => t.players)).toHaveLength(21);
    expect(diff).toBe(0);
  });

  it("falla si la cantidad de jugadores no calza", () => {
    expect(() => balanceTeams(make([1, 2, 3]), 2, 5)).toThrow();
  });
});
