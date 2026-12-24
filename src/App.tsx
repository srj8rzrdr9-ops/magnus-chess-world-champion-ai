import { useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";
import { ArrowDownUp, ChevronDown, CircleHelp, Crown, RotateCcw, Swords } from "lucide-react";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
const glyph: Record<string, string> = {
  wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
  bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟",
};
const levels = [800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600, 2800];

export default function App() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<Square | null>(null);
  const [targets, setTargets] = useState<Square[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [level, setLevel] = useState(1600);
  const [showLevels, setShowLevels] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [notice, setNotice] = useState("Select a piece to see its legal moves.");

  const boardFiles = flipped ? [...files].reverse() : files;
  const boardRanks = flipped ? [...ranks].reverse() : ranks;
  const history = game.history();
  const board = game.board();
  const status = game.isCheckmate() ? "Checkmate" : game.isDraw() ? "Draw" : game.isCheck() ? "Check" : "Game in progress";
  const turn = game.turn() === "w" ? "White to move" : "Black to move";

  const legalTargets = (square: Square) => game.moves({ square, verbose: true }).map(m => m.to as Square);
  const makeMove = (from: Square, to: Square) => {
    try {
      const moving = game.get(from);
      const move = game.move({ from, to, ...(moving?.type === "p" && (to.endsWith("8") || to.endsWith("1")) ? { promotion: "q" } : {}) });
      if (move) {
        setGame(new Chess(game.fen()));
        setSelected(null);
        setTargets([]);
        setNotice(move.san + (game.isCheckmate() ? " — checkmate." : game.isCheck() ? " — check." : ""));
      }
    } catch { setNotice("That move is not legal."); }
  };

  const clickSquare = (square: Square) => {
    if (game.isGameOver()) return;
    const piece = game.get(square);
    if (selected && targets.includes(square)) { makeMove(selected, square); return; }
    if (piece && piece.color === game.turn()) {
      setSelected(square);
      setTargets(legalTargets(square));
      setNotice(legalTargets(square).length ? "Choose a highlighted destination." : "That piece has no legal moves.");
      return;
    }
    setSelected(null);
    setTargets([]);
  };

  const newGame = () => { setGame(new Chess()); setSelected(null); setTargets([]); setNotice("New game ready. White to move."); };
  const lastMove = useMemo(() => history.length ? game.history({ verbose: true }).at(-1) : undefined, [game, history.length]);

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" aria-label="Magnus Chess home"><span className="brand-mark"><Crown size={19}/></span><span>MAGNUS<span className="brand-sub">WORLD CHAMPION CHESS</span></span></a>
      <div className="top-actions"><span className="live-dot"/> <span className="prototype-label">EARLY ACCESS BUILD</span><button className="icon-button" onClick={() => setShowGuide(v => !v)} aria-label="Help"><CircleHelp size={19}/></button></div>
    </header>

    {showGuide && <section className="guide"><strong>Welcome to the first build.</strong> The board uses a chess rules library for legal moves. The champion-inspired engine and verified historical game collection are still being developed; this screen does not yet claim to play like Magnus.</section>}

    <section className="hero">
      <div className="eyebrow"><span/> THE ART OF THE ADVANTAGE</div>
      <h1>Play the <em>long game.</em></h1>
      <p>A new chess experience inspired by the decisions of the world’s greatest champions.</p>
    </section>

    <section className="play-layout">
      <div className="board-column">
        <div className="player-card opponent">
          <div className="avatar"><Crown size={22}/></div>
          <div className="player-info"><strong>Magnus Carlsen</strong><span>WORLD CHAMPION PROFILE</span></div>
          <div className="elo"><b>—</b><small>RATING</small></div>
        </div>
        <div className="board-frame">
          <div className="board" role="group" aria-label="Chess board">
            {boardRanks.map((rank, ri) => boardFiles.map((file, fi) => {
              const square = (file + rank) as Square;
              const piece = board[8-rank][files.indexOf(file)];
              const isLight = (files.indexOf(file) + rank) % 2 === 1;
              const isTarget = targets.includes(square);
              const isLast = lastMove && (lastMove.from === square || lastMove.to === square);
              return <button key={square} className={`square ${isLight ? "light" : "dark"} ${selected === square ? "selected" : ""} ${isLast ? "last-move" : ""} ${isTarget ? "target" : ""}`} onClick={() => clickSquare(square)} aria-label={`${square}${piece ? `, ${piece.color === "w" ? "white" : "black"} ${piece.type}` : ""}`}>
                {fi === 0 && <span className="rank-coordinate">{rank}</span>}
                {ri === 7 && <span className="file-coordinate">{file}</span>}
                {piece && <span className={`piece ${piece.color === "w" ? "white-piece" : "black-piece"}`}>{glyph[piece.color + piece.type]}</span>}
                {isTarget && !piece && <span className="move-dot"/>}
                {isTarget && piece && <span className="capture-ring"/>}
              </button>;
            }))}
          </div>
        </div>
        <div className="board-tools"><span className="turn-indicator"><i className={game.turn() === "w" ? "white-turn" : "black-turn"}/>{turn}</span><button className="tool-button" onClick={() => setFlipped(v => !v)}><ArrowDownUp size={15}/> Flip board</button></div>
        <div className="player-card human">
          <div className="avatar user-avatar">Y</div>
          <div className="player-info"><strong>You</strong><span>LOCAL PLAYER</span></div>
          <div className="elo"><b>—</b><small>RATING</small></div>
        </div>
      </div>

      <aside className="side-panel">
        <div className="panel-heading"><div><span className="eyebrow">YOUR OPPONENT</span><h2>Magnus Carlsen</h2></div><span className="champion-badge"><Crown size={13}/> LEGEND</span></div>
        <p className="panel-copy">A champion profile built from authentic games, not just an engine with a famous name.</p>
        <div className="divider"/>
        <div className="section-label">CHALLENGE LEVEL <span>SELECT LEVEL</span></div>
        <button className="level-select" onClick={() => setShowLevels(v => !v)}><span><b>{level}</b><small>Target strength · provisional</small></span><ChevronDown size={17}/></button>
        {showLevels && <div className="level-grid">{levels.map(n => <button key={n} className={level === n ? "active" : ""} onClick={() => {setLevel(n);setShowLevels(false);}}>{n}</button>)}</div>}
        <div className="engine-note"><span className="note-dot"/> AI opponent is not connected yet. Level selection is a planned setting, not a calibrated rating.</div>
        <div className="divider"/>
        <div className="section-label">GAME STATUS</div>
        <div className="status-card"><span className="status-icon"><Swords size={17}/></span><div><b>{status}</b><small>{notice}</small></div></div>
        <div className="section-label move-label">MOVE HISTORY <span>{history.length} PLY</span></div>
        <div className="move-list">{history.length === 0 ? <div className="empty-moves">Your game will appear here.</div> : Array.from({length:Math.ceil(history.length/2)},(_,i)=><div className="move-row" key={i}><span>{i+1}.</span><b>{history[i*2]}</b><b>{history[i*2+1] || ""}</b></div>)}</div>
        <div className="panel-actions"><button className="primary-button" onClick={newGame}><RotateCcw size={16}/> New game</button><button className="secondary-button" onClick={() => { if (history.length) {game.undo();setGame(new Chess(game.fen()));setSelected(null);setTargets([]);setNotice("Last move undone.");} }}>Undo</button></div>
        <p className="fine-print">Prototype board · legal move validation · champion AI in development</p>
      </aside>
    </section>
    <footer><span>MAGNUS CHESS</span><span>BUILT AROUND THE GAME. NOT THE HYPE.</span><span>v0.1 · FOUNDATION</span></footer>
  </main>;
}