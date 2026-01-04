import { func, string } from "prop-types";
import { STATE } from "../constants/states.js";
import Header from "./Header.jsx";

export default function Results({ currentState, handleRestart }) {
  return (
    <div
      className={`bg-neutral-950 text-neutral-0 fixed inset-0 z-50
      flex flex-col items-center justify-center gap-4
      transition-opacity duration-500
      animate-fade-in`}
    >
      <Header currentState={currentState} />
      <div>
        <button type="button" onClick={handleRestart}>
          Replay ?
        </button>
      </div>
    </div>
  );
}

Results.propTypes = {
  currentState: string,
  handleRestart: func,
};
