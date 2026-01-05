import { func, number, string } from "prop-types";
import Header from "./Header.jsx";
import BaseLine from "./BaseLine.jsx";
export default function Results({
  currentState,
  handleRestart,
  currentBestWPM,
  prevBestWPM,
  accuracy,
  correctCharsCount,
  incorrectCharsCount,
}) {
  function restart() {
    handleRestart(currentBestWPM);
  }

  return (
    <div
      className={`bg-neutral-950 text-neutral-0 min-h-screen
      p-4
      transition-opacity duration-500
      animate-fade-in`}
    >
      <div className="h-full space-y-8">
        <Header currentState={currentState} bestWPM={currentBestWPM} />
        {prevBestWPM === null && (
          <BaseLine
            currentBestWPM={currentBestWPM}
            accuracy={accuracy}
            handleRestart={restart}
            incorrectCharsCount={incorrectCharsCount}
            correctCharsCount={correctCharsCount}
          />
        )}
      </div>
    </div>
  );
}

Results.propTypes = {
  currentState: string,
  handleRestart: func,
  currentBestWPM: number,
  accuracy: number,
  correctCharsCount: number,
  incorrectCharsCount: number,
  prevBestWPM: number,
};
