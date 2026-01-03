import { useState } from "react";
import Loader from "./components/Loader.jsx";
import useFetchPassages from "./helpers/useFetchPassages.jsx";
import Header from "./components/Header.jsx";
import Controls from "./components/Controls.jsx";
import { DIFFICULTIES, MODES } from "./constants/controls.js";

export default function App() {
  const { loading, error } = useFetchPassages();
  const [hideLoader, setHideLoader] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES.EASY); // hard | medium | easy
  const [mode, setMode] = useState(MODES.TIMED); // timed | passage

  const shouldShowLoader = loading || !hideLoader;

  function handleDifficultyChange(event) {
    const radioElement = event.target;

    setDifficulty(radioElement.value);
  }

  function handleModeChange(event) {
    setMode(event.target.value);
  }

  if (error) return <div>{error} occurred while loading page passages</div>;

  return (
    <>
      {shouldShowLoader && (
        <Loader
          loading={shouldShowLoader}
          onComplete={() => setHideLoader(true)}
        />
      )}
      <div
        className={`${shouldShowLoader ? "opacity-0 pointer-events-none" : "opacity-100  pointer-events-auto"} text-neutral-0  bg-neutral-900 min-h-screen p-4 md:p-8 xl:px-28 transition-opacity duration-700`}
      >
        <div className="max-w-7xl space-y-8 md:space-y-10">
          {/* HEADER */}
          <Header />
          {/* CONTROLS */}
          <Controls
            activeDifficulty={difficulty}
            updateDifficulty={handleDifficultyChange}
            activeMode={mode}
            updateMode={handleModeChange}
          />
        </div>
      </div>
    </>
  );
}
