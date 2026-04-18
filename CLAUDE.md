# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev       # Vite dev server (http://localhost:5173)
yarn build     # tsc type-check + Vite production build
yarn check     # Biome lint + format check (writes fixes)
yarn format    # Biome format only
yarn lint      # Biome lint only
```

No test suite.

## Code Style

- Use arrow functions for all React components and callbacks
- Use named exports (no default exports; `main.tsx` entry is the only exception)
- Use SCSS modules (`.module.scss`) for component styling, not plain CSS
- Reserve inline `style={{}}` for dynamic values only (e.g., per-shard colors computed at runtime)
- Global base styles live in `src/styles/global.scss` (imported once in `main.tsx`)

## Adding a shard

Append one entry to `src/data/shards.ts`. Rendering derives from that array.

## Architecture

**Stack:** React 19 · TypeScript (strict) · Vite · `@react-three/fiber` v9 + `@react-three/drei` · Zustand · SCSS modules · Biome.

**Canvas/DOM boundary (critical):** R3F's `<Canvas>` has its own reconciler; React Context does not cross it. Shared state (`selectedShard`, `hoveredShardId`) lives in a Zustand store (`src/store/useShardStore.ts`) accessible from both sides.

**Scene hierarchy:**

```
SceneCanvas (Canvas + lights + Stars + OrbitControls)
├── Adonalsium            (core icosahedron + wireframe shell)
└── ShardRing
    └── ShardOrbit × 16   (orbit group, useFrame rotation, tilted per index)
        ├── ShardMesh     (bipyramid crystal, meshPhysicalMaterial, hover/click)
        └── ShardLabel    (drei Html label with SCSS styling)
```

Shard positions: `fibonacciSphere(16, 6)` — memoized in `ShardRing`.

**Crystals:** Each shard is a bipyramid (two `ConeGeometry` cones). Shape per shard: `Shard.crystal: { radialSegments, elongation }`. Material is `meshPhysicalMaterial` (transmission + ior). Status-keyed material props live in `src/utils/colorUtils.ts`.

## React/Three.js Stack

- React Three Fiber requires **v9+** for React 19 compatibility (v8 throws `ReactCurrentOwner` undefined); verify peer dependency versions before installing
- Place SCSS module type declarations in an ambient `.d.ts` file that has no `import`/`export` (see `src/scss.d.ts`). Non-ambient files silently fail to extend module resolution
- R3F JSX intrinsics are bridged to React 19's `React.JSX` in `src/global.d.ts`

## Config

- `tsconfig.app.json` has `noEmit: true` — Vite bundles, `tsc` only type-checks
- Path alias `@/` → `src/` via `vite.config.ts` `resolve.alias` (not `vite-tsconfig-paths`)
- Biome: double quotes, 2-space indent, trailing commas, 100 col. `noNonNullAssertion` and `useKeyWithClickEvents` disabled (R3F needs the former; the latter is inapplicable to 3D elements)

## Build Troubleshooting

- After dependency upgrades (especially `@react-three/fiber`, `three`, or drei), clear the Vite cache: `rm -rf node_modules/.vite` before re-running the dev server. Stale pre-bundled chunks cause cryptic runtime errors
