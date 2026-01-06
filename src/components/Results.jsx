import { func, number, string } from "prop-types";
import Header from "./Header.jsx";
import BaseLine from "./BaseLine.jsx";
import DefaultResults from "./DefaultResults.jsx";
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

  let resultType;

  if (prevBestWPM === null && currentBestWPM !== null) resultType = "baseline";

  if (
    prevBestWPM !== null &&
    currentBestWPM !== null &&
    prevBestWPM >= currentBestWPM
  )
    resultType = "default";

  return (
    <div
      className={`bg-neutral-950 text-neutral-0 min-h-screen
      p-4 md:p-8
      transition-opacity duration-500
      animate-fade-in flex flex-col items-center`}
    >
      <div className="h-full space-y-8 max-w-6xl w-full mx-auto">
        <Header
          currentState={currentState}
          bestWPM={
            prevBestWPM === null || currentBestWPM > prevBestWPM
              ? currentBestWPM
              : prevBestWPM
          }
        />
        {resultType === "baseline" && (
          <BaseLine
            currentBestWPM={currentBestWPM}
            accuracy={accuracy}
            handleRestart={restart}
            incorrectCharsCount={incorrectCharsCount}
            correctCharsCount={correctCharsCount}
          />
        )}
        {resultType === "default" && (
          <DefaultResults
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
