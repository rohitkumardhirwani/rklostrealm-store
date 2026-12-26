# Rickshaw Rush Pakistan

A 2D side-view arcade driving game set on Pakistani streets.
Developed by Rohit Kumar.

**Play:** https://rickshaw-rush-pakistan.netlify.app/

## Tech stack

| Part | Technology |
|---|---|
| Language | TypeScript |
| UI | React 19, Lucide icons |
| Game graphics | HTML Canvas 2D |
| Styling | Tailwind CSS 4 |
| Audio | Web Audio API and browser speech |
| Saving | localStorage |
| Build tool | Vite |

## File structure

```
rickshaw-rush/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/assets/
│   ├── audio/          # optional voice clips and manifest
│   └── dialogues/      # passenger dialogue (JSON)
└── src/
    ├── main.tsx        # entry point
    ├── App.tsx         # screens and game state
    ├── index.css
    ├── components/
    │   ├── HudOverlay.tsx       # score, fuel, touch buttons
    │   ├── Modals.tsx           # menus and popups
    │   ├── RickshawPreview.tsx  # rickshaw preview
    │   └── TitleEmblem.tsx      # title logo
    └── game/
        ├── engine.ts      # game loop and physics
        ├── renderer.ts    # canvas drawing
        ├── rules.ts       # game rules
        ├── rules.test.ts  # tests
        ├── audio.ts       # sound and music
        ├── dialogue.ts    # passenger lines
        ├── storage.ts     # save progress
        └── types.ts       # shared types
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

If `npm install` shows an `esbuild` conflict, set `esbuild` to `^0.28.0` in `package.json`.

## Build

```bash
npm run build
```

The finished site is in the `dist` folder.
