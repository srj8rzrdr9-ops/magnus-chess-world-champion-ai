# MAGNUS — World Champion Chess

A separate, mobile-first chess application project. The existing `-magnus-chess` repository is not part of this codebase and is not modified.

## Current status

This repository begins with the product shell and a legal chessboard powered by `chess.js`. The champion-style opponent, sourced historical-game collection, engine integration, calibration, analysis, training modes, persistence, and production deployment are planned work—not features claimed as complete.

## Development

- Node.js 20+
- `npm install`
- `npm run dev`
- `npm run build`
- `npm test`

## Product and research principles

1. Use authentic, traceable games and preserve source/licensing metadata.
2. Distinguish historical-game retrieval, style models, and engine evaluation.
3. Never describe a Stockfish-only opponent as a Magnus-trained model.
4. Do not claim Elo calibration or model training without reproducible evidence.
5. Validate chess rules and AI legality with automated tests before release.

## Planned architecture

- Rules and game state: `chess.js`
- Engine worker: isolated browser worker, with an openly licensed engine and documented version
- Champion data: curated PGN records with source, event, date, opponent, result, and license/provenance
- Style layer: position-aware candidate ranking informed by measured tendencies in the curated games
- Analysis: engine-backed review separated from champion-style explanations
- Persistence: IndexedDB/local storage, with user-controlled local data
- Delivery: static hosting and PWA support after mobile and deployment verification

## Licensing

Dependencies retain their own licenses. Historical game records and engine binaries will only be added after source and redistribution terms are reviewed and documented.