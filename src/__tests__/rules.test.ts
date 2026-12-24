import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";

describe("chess rules foundation", () => {
  it("starts with the standard 20 legal moves", () => {
    const game = new Chess();
    expect(game.moves()).toHaveLength(20);
  });
  it("rejects illegal moves", () => {
    const game = new Chess();
    expect(() => game.move("e5")).toThrow();
  });
  it("supports castling when the path is clear and safe", () => {
    const game = new Chess("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1");
    expect(game.moves()).toContain("O-O");
    expect(game.moves()).toContain("O-O-O");
  });
  it("detects checkmate", () => {
    const game = new Chess();
    ["f3", "e5", "g4", "Qh4#"].forEach(move => game.move(move));
    expect(game.isCheckmate()).toBe(true);
  });
  it("round-trips FEN", () => {
    const game = new Chess();
    game.move("e4");
    expect(new Chess(game.fen()).fen()).toBe(game.fen());
  });
});