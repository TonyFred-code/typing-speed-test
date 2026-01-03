import { useMemo, useState } from "react";
import Loader from "./components/Loader.jsx";
import useFetchPassages from "./helpers/useFetchPassages.jsx";
import Header from "./components/Header.jsx";
import Controls from "./components/Controls.jsx";
import { DIFFICULTIES, MODES } from "./constants/controls.js";
import TypingInterface from "./components/TypingInterface.jsx";
import randomInteger from "./helpers/randomInteger.js";
import { STATE } from "./constants/states.js";
import Footer from "./components/Footer.jsx";

export default function App() {
  const { loading, passages, error } = useFetchPassages();
  const [hideLoader, setHideLoader] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES.EASY); // hard | medium | easy
  const [mode, setMode] = useState(MODES.TIMED); // timed | passage
  const [state, setState] = useState(STATE.LOADED);

  const shouldShowLoader = loading || !hideLoader;

  const choicePassage = useMemo(() => {
    const list = passages?.[difficulty] || [];
    if (list.length === 0) return null;

    return list[randomInteger(0, list.length - 1)];
  }, [passages, difficulty]);

  function handleDifficultyChange(event) {
    const newDiff = event.target.value;
    setDifficulty(newDiff);
    setState(STATE.PAUSED);
  }

  function handleModeChange(event) {
    setMode(event.target.value);
    setState(STATE.PAUSED);
  }

  function handleStateUpdate(nextState) {
    setState(nextState);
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
        className={`${shouldShowLoader ? "opacity-0 pointer-events-none" : "opacity-100  pointer-events-auto"} text-neutral-0  bg-neutral-900 min-h-screen p-4 md:p-8 xl:px-28 transition-opacity duration-700 flex`}
      >
        <div className="max-w-7xl flex flex-col min-h-full">
          {/* HEADER */}
          <Header currentState={state} />
          {/* CONTROLS */}
          <Controls
            activeDifficulty={difficulty}
            updateDifficulty={handleDifficultyChange}
            activeMode={mode}
            updateMode={handleModeChange}
          />
          <TypingInterface
            updateState={handleStateUpdate}
            currentState={state}
            passage={choicePassage}
          />

          <Footer currentState={state} />
        </div>
      </div>
    </>
  );
}
