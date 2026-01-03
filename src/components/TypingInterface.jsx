import { func, shape, string } from "prop-types";
import { ScaleLoader } from "react-spinners";
import { STATE } from "../constants/states.js";

export default function TypingInterface({
  passage,
  currentState,
  updateState,
}) {
  if (!passage)
    return <ScaleLoader color="#ffffff" height={22} barCount={8} width={4} />;

  const { text } = passage;
  return (
    <main className="relative flex-1 pt-8 pb-8 md:pb-10 lg:pb-16">
      <div className="w-full h-full">{text}</div>
      {currentState === STATE.LOADED && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="backdrop-blur-xs flex items-center justify-center flex-col gap-5 w-full h-full font-semibold text-neutral-0">
            <button
              type="button"
              className="cursor-pointer capitalize rounded-xl bg-blue-600 hover:bg-blue-400 active:bg-blur-400 text-xl py-4 px-6"
              onClick={() => updateState(STATE.TYPING)}
            >
              start typing test
            </button>
            <p>Or click the text and start typing</p>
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
};
