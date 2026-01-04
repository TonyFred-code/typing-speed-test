import { useEffect, useMemo, useState } from "react";
import Loader from "./components/Loader.jsx";
import useFetchPassages from "./helpers/useFetchPassages.jsx";
import Header from "./components/Header.jsx";
import Controls from "./components/Controls.jsx";
import { DIFFICULTIES, MODES } from "./constants/controls.js";
import TypingInterface from "./components/TypingInterface.jsx";
import randomInteger from "./helpers/randomInteger.js";
import { STATE } from "./constants/states.js";
import Footer from "./components/Footer.jsx";
import { ScaleLoader } from "react-spinners";
import { rawWordPerMinute } from "./helpers/wpm.js";

export default function App() {
  const { loading, passages, error } = useFetchPassages();
  const [hideLoader, setHideLoader] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES.EASY); // hard | medium | easy
  const [mode, setMode] = useState(MODES.TIMED); // timed | passage
  const [state, setState] = useState(STATE.LOADED);
  const [timer, setTimer] = useState(60);
  const [passageInput, setPassageInput] = useState("");

  const shouldShowLoader = loading || !hideLoader;
  const [nextPassageIndex, setNextPassageIndex] = useState(0);
  const [correctKeysCount, setCorrectKeysCount] = useState(0);
  const [incorrectKeysCount, setIncorrectKeysCount] = useState(0);

  const accuracy =
    correctKeysCount && incorrectKeysCount > 0
      ? Math.round(
          (correctKeysCount / (correctKeysCount + incorrectKeysCount)) * 100
        )
      : 100;

  const choicePassage = useMemo(() => {
    const list = passages?.[difficulty] || [];
    if (list.length === 0) return null;

    return list[randomInteger(0, list.length - 1)];
  }, [passages, difficulty]);

  const wpm = useMemo(() => {
    if (!passages) return 0;
    const secondsPassed = mode === MODES.PASSAGE ? timer : 60 - timer;

    if (secondsPassed < 2) return 0; // Avoid infinity/large spikes at start

    return rawWordPerMinute(passageInput.length, secondsPassed / 60);
  }, [timer, passageInput.length, mode, passages]);

  useEffect(() => {
    const tick = setInterval(() => {
      if (state === STATE.TYPING) {
        if (mode === MODES.PASSAGE) {
          setTimer((prev) => prev + 1);
        } else {
          const nextTimer = timer - 1;
          setTimer(nextTimer);
          if (nextTimer <= 0) {
            setState(STATE.ENDED);
          }
        }
      }
    }, 1000);

    return () => clearInterval(tick);
  }, [mode, state, timer]);

  function handleDifficultyChange(event) {
    const newDiff = event.target.value;
    if (mode === MODES.PASSAGE) {
      setTimer(0);
    } else {
      setTimer(60);
    }
    setDifficulty(newDiff);
    setPassageInput("");
    setState(STATE.LOADED);
    setNextPassageIndex(0);
    setCorrectKeysCount(0);
    setIncorrectKeysCount(0);
  }

  function handleModeChange(event) {
    const nextMode = event.target.value;
    if (nextMode === MODES.PASSAGE) {
      setTimer(0);
    } else {
      setTimer(60);
    }
    setMode(event.target.value);
    setState(STATE.LOADED);
    setPassageInput("");
    setNextPassageIndex(0);
    setCorrectKeysCount(0);
    setIncorrectKeysCount(0);
  }

  function handleStateUpdate(nextState) {
    setState(nextState);
  }

  function handleUserInput(event) {
    if (state !== STATE.TYPING) setState(STATE.TYPING);

    const key = event.nativeEvent.data;

    if (!key) return;

    if (choicePassage.text[nextPassageIndex] === key) {
      // handle correct input;
      setCorrectKeysCount((prev) => prev + 1);
    } else {
      // handle incorrect input;
      setIncorrectKeysCount((prev) => prev + 1);
    }

    const updatedPassageIndex = nextPassageIndex + 1;

    if (updatedPassageIndex === choicePassage.text.length) {
      setState(STATE.ENDED);
    }
    setNextPassageIndex(updatedPassageIndex);
    setPassageInput(`${passageInput}${key}`);
  }

  function handleBackspace() {
    if (correctKeysCount > 0) setCorrectKeysCount((prev) => prev - 1);
    if (nextPassageIndex > 0) setNextPassageIndex((prev) => prev - 1);
    setPassageInput(`${passageInput.slice(0, passageInput.length - 1)}`);
  }

  function handleEscape() {
    setState(STATE.PAUSED);
  }

  function handleInput(event) {
    const key = event.key;

    if (key === "Escape") {
      event.preventDefault();
      handleEscape();
      return;
    }

    if (key === "Backspace") {
      handleBackspace();
      return;
    }
  }

  function handleRestart() {
    setPassageInput("");
    if (mode === MODES.PASSAGE) {
      setTimer(0);
    } else {
      setTimer(60);
    }
    setState(STATE.LOADED);
    setNextPassageIndex(0);
  }

  if (error) return <div>{error} occurred while loading page passages</div>;

  if (state === STATE.ENDED) {
    return <ScaleLoader color="#ffffff" height={22} barCount={8} width={4} />;
  }

  return (
    <>
      {shouldShowLoader && (
        <Loader
          loading={shouldShowLoader}
          onComplete={() => setHideLoader(true)}
        />
      )}
      <div
        className={`${shouldShowLoader ? "opacity-0 pointer-events-none" : "opacity-100  pointer-events-auto"} text-neutral-0  bg-neutral-900 min-h-screen p-4 md:p-8 transition-opacity duration-700 flex justify-center`}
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
            time={timer}
            accuracy={accuracy}
            wpm={wpm}
          />
          <TypingInterface
            updateState={handleStateUpdate}
            currentState={state}
            passage={choicePassage}
            userInput={passageInput}
            handleInput={handleInput}
            handleInputBlur={() => setState(STATE.PAUSED)}
            handleUserInput={handleUserInput}
          />

          <Footer handleRestart={handleRestart} currentState={state} />
        </div>
      </div>
    </>
  );
}
