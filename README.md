# Character Counter Components (Lab 2)

Files added under `src/components`:

- `TextInput/TextInput.tsx` — controlled textarea component that calls `onTextChange`.
- `StatsDisplay/StatsDisplay.tsx` — presents character, word and reading-time stats.
- `CharacterCounter/CharacterCounter.tsx` — composes the two components, manages state and calculates statistics.
- `src/types/index.ts` — shared TypeScript interfaces.

Quick usage (example in a React app):

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { CharacterCounter } from "./src/components/CharacterCounter/CharacterCounter";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CharacterCounter minWords={25} maxWords={500} />
  </React.StrictMode>,
);
```

Notes:

- The UI is styled with **Tailwind CSS** (responsive layout, real-time stats, progress indicators for word-count goals).
- Reading time uses an average speed of 200 WPM and is shown as minutes:seconds.

Running locally:

Install dependencies and run the dev server from the `State & Events` folder:

```bash
cd mod-9/state-events
npm install
npm run dev
```

Open the URL shown by Vite to interact with the demo.
