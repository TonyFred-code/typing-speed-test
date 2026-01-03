import { func, shape, string } from "prop-types";
import { ScaleLoader } from "react-spinners";
import { STATE } from "../constants/states.js";
import { useRef } from "react";

export default function TypingInterface({
  passage,
  currentState,
  updateState,
  handleInput,
  userInput,
  handleInputBlur,
}) {
  const inputRef = useRef(null);

  if (!passage)
    return <ScaleLoader color="#ffffff" height={22} barCount={8} width={4} />;

  const { text } = passage;
  return (
    <main className="relative flex-1 pt-8 pb-8 md:pb-10 lg:pb-16">
      <div className="w-full h-full">
        <textarea
          ref={inputRef}
          value={userInput}
          onBlur={() => handleInputBlur(false)}
          className="fixed -top-1/4 left-1/2 opacity-0 pointer-events-none"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          onKeyDown={handleInput}
        />
        <div
          className="relative leading-relaxed text-2xl"
          onClick={() => inputRef.current.focus()} // Clicking the area brings up mobile keyboard
        >
          {text.split("").map((char, index) => {
            let color = "text-neutral-400"; // Default
            return (
              <span key={index} className={`${color} relative`}>
                {/* Render the cursor at the current index */}
                {char}
              </span>
            );
          })}
        </div>
      </div>
      {(currentState === STATE.LOADED || currentState === STATE.PAUSED) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="backdrop-blur-xs flex items-center justify-center flex-col gap-5 w-full h-full font-semibold text-neutral-0"
            onClick={() => {
              inputRef.current.focus();
              updateState(STATE.TYPING);
            }}
          >
            <button
              type="button"
              className="cursor-pointer capitalize rounded-xl bg-blue-600 hover:bg-blue-400 active:bg-blur-400 text-xl py-4 px-6"
              onClick={() => {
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
};
