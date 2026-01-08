import { useEffect, useMemo, useRef, useState } from "react";
import Loader from "./components/Loader.jsx";
import useFetchPassages from "./helpers/useFetchPassages.jsx";
import Header from "./components/Header.jsx";
import Controls from "./components/Controls.jsx";
import { DIFFICULTIES, MODES } from "./constants/controls.js";
import TypingInterface from "./components/TypingInterface.jsx";
import { STATE } from "./constants/states.js";
import Footer from "./components/Footer.jsx";
import Results from "./components/Results.jsx";
import { netWordPerMinute, rawWordPerMinute } from "./helpers/wpm.js";
import { toast, ToastContainer } from "react-toastify";

export default function App() {
  const { loading, choicePassage, refreshPassage, error } = useFetchPassages();
  const [hideLoader, setHideLoader] = useState(false);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES.EASY); // hard | medium | easy
  const [mode, setMode] = useState(MODES.TIMED); // timed | passage
  const [state, setState] = useState(STATE.LOADED);
  const [timer, setTimer] = useState(60);
  const [passageInput, setPassageInput] = useState("");

  const shouldShowLoader = loading || !hideLoader;
  const [typingTimeMs, setTypingTimeMs] = useState(0);
  const [nextPassageIndex, setNextPassageIndex] = useState(0);
  const [correctKeysCount, setCorrectKeysCount] = useState(0);
  const [incorrectKeysCount, setIncorrectKeysCount] = useState(0);
  const [personalBestWPM, setPersonalBestWPM] = useState({
    prev: null,
    current: null,
  });
  const lastKeyTimeRef = useRef(null);
  const inactivityTimeoutRef = useRef(null);
  const typingEnded = state === STATE.ENDED;

  const accuracy = useMemo(() => {
    const total = incorrectKeysCount + correctKeysCount;
    if (!total) return 100;

    return Math.round((correctKeysCount / total) * 100);
  }, [incorrectKeysCount, correctKeysCount]);

  function resetInactivityTimer() {
    if (state !== STATE.TYPING) return;
    clearTimeout(inactivityTimeoutRef.current);

    inactivityTimeoutRef.current = setTimeout(() => {
      setState((prev) => (prev === STATE.TYPING ? STATE.PAUSED : prev));
    }, 30_000);
  }

  useEffect(() => {
    if (state === STATE.ENDED) {
      clearTimeout(inactivityTimeoutRef.current);
    }
  }, [state]);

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
    refreshPassage(newDiff);
    setTypingTimeMs(0);
    lastKeyTimeRef.current = null;
    inactivityTimeoutRef.current = null;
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
    refreshPassage(difficulty);
    setTypingTimeMs(0);
    lastKeyTimeRef.current = null;
    inactivityTimeoutRef.current = null;
  }

  function handleStateUpdate(nextState) {
    setState(nextState);
  }

  function handleUserInput(event) {
    if (typingEnded) return;

    if (state !== STATE.TYPING) setState(STATE.TYPING);

    const insertedText = event.nativeEvent.data;

    if (!insertedText) return;

    const now = performance.now();

    if (lastKeyTimeRef.current !== null) {
      const delta = now - lastKeyTimeRef.current;

      // only count realistic typing gaps
      if (delta < 2000 && state === STATE.TYPING) {
        setTypingTimeMs((t) => t + delta);
      }
    }

    lastKeyTimeRef.current = now;
    resetInactivityTimer();

    if (insertedText.length > 1)
      toast("Only on character at a time", { type: "warning" });
    const activeChar = insertedText[0];

    if (choicePassage.text[nextPassageIndex] === activeChar) {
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
    setPassageInput(`${passageInput}${activeChar}`);
  }

  const liveWPM = useMemo(() => {
    if (typingTimeMs < 1500) return 0;

    return rawWordPerMinute(
      correctKeysCount + incorrectKeysCount,
      typingTimeMs / 60000
    );
  }, [typingTimeMs, correctKeysCount, incorrectKeysCount]);

  function handleBackspace() {
    if (typingEnded) return;

    if (correctKeysCount > 0) setCorrectKeysCount((prev) => prev - 1);
    if (nextPassageIndex > 0) setNextPassageIndex((prev) => prev - 1);
    setPassageInput(`${passageInput.slice(0, passageInput.length - 1)}`);
  }

  function handleEscape() {
    if (typingEnded) return;

    setState(STATE.PAUSED);
  }

  function handleInput(event) {
    if (typingEnded) return;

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
    setIncorrectKeysCount(0);
    setCorrectKeysCount(0);
    setTypingTimeMs(0);
    lastKeyTimeRef.current = null;
    inactivityTimeoutRef.current = null;
  }

  function handleReplay(personalWPM) {
    handleRestart();
    refreshPassage(difficulty);

    if (
      personalBestWPM.current === null ||
      personalWPM > personalBestWPM.current
    ) {
      setPersonalBestWPM({
        prev: personalBestWPM.current,
        current: personalWPM,
      });
    }
  }

  function handleInputBlur() {
    if (typingEnded) return;

    setState(STATE.PAUSED);
  }

  if (error) return <div>{error} occurred while loading page passages</div>;

  if (typingEnded) {
    const finalWPM = netWordPerMinute(
      correctKeysCount,
      incorrectKeysCount,
      typingTimeMs / 60000
    );

    return (
      <Results
        currentBestWPM={finalWPM}
        prevBestWPM={personalBestWPM.current}
        currentState={state}
        handleRestart={handleReplay}
        accuracy={accuracy}
        incorrectCharsCount={incorrectKeysCount}
        correctCharsCount={correctKeysCount}
      />
    );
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
        className={`${shouldShowLoader || state === STATE.ENDED ? "animate-fade-out pointer-events-none" : ""}  text-neutral-0  bg-neutral-900 min-h-screen p-4 md:p-8 transition-opacity duration-700 flex justify-center`}
      >
        <div className="max-w-7xl flex flex-col min-h-full">
          {/* HEADER */}
          <Header currentState={state} bestWPM={personalBestWPM.current} />
          {/* CONTROLS */}
          <Controls
            activeDifficulty={difficulty}
            updateDifficulty={handleDifficultyChange}
            activeMode={mode}
            updateMode={handleModeChange}
            time={timer}
            accuracy={accuracy}
            wpm={liveWPM}
          />
          <TypingInterface
            updateState={handleStateUpdate}
            currentState={state}
            passage={choicePassage}
            userInput={passageInput}
            handleInput={handleInput}
            handleInputBlur={handleInputBlur}
            handleUserInput={handleUserInput}
          />

          <Footer
            handleRestart={handleRestart}
            currentState={state}
            bestWPM={personalBestWPM.current}
          />
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
