import { func, shape, string } from "prop-types";
import { ScaleLoader } from "react-spinners";
import { STATE } from "../constants/states.js";
import { useEffect, useRef } from "react";

export default function TypingInterface({
  passage,
  currentState,
  updateState,
  handleInput,
  userInput,
  handleInputBlur,
  handleUserInput,
}) {
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const activeCharRef = useRef(null);

  useEffect(() => {
    if (activeCharRef.current && containerRef.current) {
      const container = containerRef.current;
      const activeChar = activeCharRef.current;

      // Get the vertical position of the active character relative to the container
      const offsetTop = activeChar.offsetTop;
      const containerHeight = container.offsetHeight;

      // If the active character is more than halfway down the container, scroll down
      // debugger;
      if (offsetTop > containerHeight / 2) {
        window.scrollTo({
          top: offsetTop - containerHeight / 2,
          behavior: "smooth",
        });
        container.scrollTo({
          top: offsetTop - containerHeight / 2,
          behavior: "smooth",
        });
      }
    }
  }, [userInput.length]);

  function getColor(index, char) {
    let color = "text-neutral-400 border-b-transparent"; // Default
    if (index < userInput.length) {
      color =
        userInput[index] === char
          ? "text-green-500 border-none"
          : "text-red-500 border-b-red-500";
    }

    return color;
  }

  if (!passage)
    return <ScaleLoader color="#ffffff" height={22} barCount={8} width={4} />;

  const { text } = passage;
  const words = text.split(/(\s+)/);
  return (
    <main className="relative flex-1 pt-8 pb-8 md:pb-10 lg:pb-16">
      <div className="w-full h-full">
        <textarea
          ref={inputRef}
          value={userInput}
          onInput={handleUserInput}
          onBlur={handleInputBlur}
          className="fixed -top-1/4 left-1/2 opacity-0 pointer-events-none"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          onKeyDown={handleInput}
        />
        <div
          className="overflow-hidden relative leading-normal transition-all max-h-107"
          ref={containerRef}
        >
          <div className="flex flex-wrap whitespace-pre-wrap">
            {words.map((word, wordIndex) => (
              <span key={`word-${wordIndex}`} className="inline-block">
                {word.split("").map((char, charIndex) => {
                  const previousCharsCount = words
                    .slice(0, wordIndex)
                    .join("").length;
                  const globalIndex = previousCharsCount + charIndex;
                  const isActive = globalIndex === userInput.length;

                  return (
                    <span
                      key={`char-${globalIndex}`}
                      ref={isActive ? activeCharRef : null}
                      className={`${getColor(globalIndex, char)} border-b-3 relative text-3xl`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-0 w-full h-full bg-white opacity-20 rounded-sm" />
                      )}
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
        </div>
      </div>
      {(currentState === STATE.LOADED || currentState === STATE.PAUSED) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="backdrop-blur-xs flex items-center justify-center flex-col gap-5 w-full h-full font-semibold text-neutral-0"
            onClick={() => {
              if (currentState === STATE.ENDED) return;
              inputRef.current.focus();
              updateState(STATE.TYPING);
            }}
          >
            <button
              type="button"
              className="cursor-pointer capitalize rounded-xl bg-blue-600 hover:bg-blue-400 active:bg-blue-400 text-xl py-4 px-6 focus:shadow-button focus:border-none outline-none"
              onClick={() => {
                if (currentState === STATE.ENDED) return;

                inputRef.current.focus();
                updateState(STATE.TYPING);
              }}
            >
              {currentState === STATE.PAUSED ? "resume" : "start typing test"}
            </button>
            <p>
              Or click the text and
              {currentState === STATE.PAUSED ? " resume " : " start "} typing
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

TypingInterface.propTypes = {
  passage: shape({
    id: string,
    text: string,
  }),
  currentState: string,
  updateState: func,
  handleInput: func,
  userInput: string,
  handleInputBlur: func,
  handleUserInput: func,
};
