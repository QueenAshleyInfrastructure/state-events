import React from 'react';
import { CharacterCounter } from './components/CharacterCounter/CharacterCounter';

export default function App() {
  return (
    <div className="max-w-3xl mx-4 sm:mx-8 my-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-100 m-0">
          State & Events — Character Counter
        </h1>
        <p className="text-slate-400 mt-1.5">
          Type in the box and see live stats (characters, words, reading time).
        </p>
      </header>

      <main>
        <div className="bg-slate-800/80 p-5 rounded-xl mt-5 shadow-lg">
          <CharacterCounter minWords={25} maxWords={100} targetReadingTime={1} />
        </div>
      </main>
    </div>
  );
}
