import { func, number, string } from "prop-types";
import Header from "./Header.jsx";
import BaseLine from "./BaseLine.jsx";
import DefaultResults from "./DefaultResults.jsx";
import PersonalBest from "./NewBestResults.jsx";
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

  if (
    prevBestWPM !== null &&
    currentBestWPM !== null &&
    currentBestWPM > prevBestWPM
  )
    resultType = "personal_best";

  return (
    <div
      className={`bg-neutral-950 text-neutral-0 min-h-screen
      transition-opacity duration-500
      animate-fade-in flex flex-col items-center ${resultType === "personal_best" ? "personal-best-result-container p-4 md:p-8 pb-32 md:pb-36" : "p-4 md:p-8"}`}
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
        {resultType === "personal_best" && (
          <PersonalBest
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
