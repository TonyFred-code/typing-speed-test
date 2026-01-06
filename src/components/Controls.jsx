import { func, number, string } from "prop-types";
import { useState } from "react";
import { DIFFICULTIES, MODES } from "../constants/controls.js";

export default function Controls({
  activeMode,
  updateMode,
  activeDifficulty,
  updateDifficulty,
  time,
  accuracy,
  wpm,
}) {
  const [showDifficultyDropDown, setShowDifficultyDropDown] = useState(false);
  const [showModeDropDown, setShowModeDropDown] = useState(false);
  const difficulties = [
    DIFFICULTIES.EASY,
    DIFFICULTIES.MEDIUM,
    DIFFICULTIES.HARD,
  ];
  const modes = [MODES.TIMED, MODES.PASSAGE];

  function getColor(time) {
    let color = "text-neutral-0";

    if (activeMode === MODES.TIMED) {
      const totalTime = 60,
        usedPercent = Math.floor((time / totalTime) * 100);

      if (usedPercent < 20) {
        color = "text-red-400";
      } else if (usedPercent < 90) {
        color = "text-yellow-400";
      }
    } else if (activeMode === MODES.PASSAGE) {
      if (time > 200) {
        color = "text-red-400";
      } else if (time > 100) {
        color = "text-yellow-400";
      }
    }
    return color;
  }

  return (
    <div className="border-b border-neutral-700 pb-4 ">
      <div className="flex flex-col gap-4 md:gap-5 xl:items-center xl:flex-row xl:justify-between">
        <div className="flex *:not-last:border-r justify-evenly *:border-neutral-700 *:flex *:flex-col *:md:flex-row *:flex-1 *:md:flex-initial *:gap-2 *:md:gap-3 md:justify-start">
          <p className="flex justify-center flex-col items-center pr-5 md:pr-6">
            <span className="text-neutral-400 text-base md:text-xl">WPM:</span>
            <span className="text-neutral-0 text-2xl font-bold">{wpm}</span>
          </p>
          <p className="flex flex-col items-center justify-center px-5 md:px-6">
            <span className="text-neutral-400 text-base md:text-xl">
              Accuracy:
            </span>
            <span
              className={`${accuracy === 100 ? "text-neutral-0" : "text-red-400"}  text-2xl font-bold`}
            >
              {accuracy}%
            </span>
          </p>
          <div className="flex flex-col justify-center items-center pl-5 md:pl-6">
            <span className="text-neutral-400 text-base md:text-xl">Time:</span>
            <div className={`${getColor(time)} text-2xl font-bold`}>
              <span>
                {Math.floor(time / 60)
                  .toString()
                  .padStart(2, "0")}
              </span>
              :<span>{(time % 60).toString().padStart(2, "0")}</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex gap-2.5 md:hidden">
            <div className="flex-1 relative">
              <button
                onClick={() =>
                  setShowDifficultyDropDown(!showDifficultyDropDown)
                }
                className="flex justify-center gap-2.5 rounded-lg border border-neutral-500 bg-transparent text-neutral-0 text-base items-center w-full py-1.5 focus:outline-none"
              >
                <span>Difficulty</span>
                <span>
                  <img
                    src="/images/icon-down-arrow.svg"
                    className="w-2.5 h-1.5"
                    alt=""
                  />
                </span>
              </button>
              <ul
                className={`px-2.5 absolute z-40 bg-neutral-800 w-full rounded-lg top-[calc(100%+7px)] transition-transform duration-300 origin-top ${showDifficultyDropDown ? "scale-y-100" : "scale-y-0"}`}
                aria-labelledby="dropdownRadioButton"
              >
                {difficulties.map((diff) => {
                  const checked = diff === activeDifficulty;
                  return (
                    <li
                      className="pt-2.5 pb-2 border-b border-neutral-700"
                      key={diff}
                    >
                      <input
                        id={`difficulty-radio-${diff}`}
                        type="radio"
                        value={diff}
                        name="difficulty-group"
                        onChange={updateDifficulty}
                        className="sr-only peer"
                        checked={checked}
                      />
                      <label
                        htmlFor={`difficulty-radio-${diff}`}
                        className="flex gap-2.5 items-center cursor-pointer"
                      >
                        <span
                          className={`size-4 flex border rounded-full items-center justify-center transition-colors focus:shadow-select-button duration-400 ${checked ? "bg-blue-400 border-blue-400" : "bg-neutral-800 border-neutral-0"}`}
                        >
                          <span
                            className={`${checked ? "opacity-100" : "opacity-0"} bg-neutral-900 size-1.5 rounded-full transition-opacity duration-400`}
                          ></span>
                        </span>
                        <span className="capitalize text-neutral-0 text-base">
                          {diff}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex-1 relative">
              <button
                onClick={() => setShowModeDropDown(!showModeDropDown)}
                className="flex justify-center gap-2.5 rounded-lg border border-neutral-500 bg-transparent text-neutral-0 text-base items-center w-full py-1.5 "
              >
                <span>Mode</span>
                <span>
                  <img
                    src="/images/icon-down-arrow.svg"
                    className="w-2.5 h-1.5"
                    alt=""
                  />
                </span>
              </button>
              <ul
                className={`px-2.5 absolute z-40 bg-neutral-800 w-full rounded-lg top-[calc(100%+7px)] transition-transform duration-300 origin-top ${showModeDropDown ? "scale-y-100" : "scale-y-0"}`}
                aria-labelledby="dropdownRadioButton"
              >
                {modes.map((current) => {
                  const checked = current === activeMode;
                  return (
                    <li
                      className="pt-2.5 pb-2 border-b border-neutral-700"
                      key={current}
                    >
                      <input
                        id={`mode-radio-${current}`}
                        type="radio"
                        value={current}
                        name="mode-group"
                        onChange={updateMode}
                        className="sr-only peer"
                        checked={checked}
                      />
                      <label
                        htmlFor={`mode-radio-${current}`}
                        className="flex gap-2.5 items-center cursor-pointer"
                      >
                        <span
                          className={`size-4 flex border rounded-full items-center justify-center transition-colors focus:shadow-select-button duration-400  ${checked ? "bg-blue-400 border-blue-400" : "bg-neutral-800 border-neutral-0"}`}
                        >
                          <span
                            className={`${checked ? "opacity-100" : "opacity-0"} bg-neutral-900 size-1.5 rounded-full transition-opacity duration-400`}
                          ></span>
                        </span>
                        <span className="capitalize text-neutral-0 text-base">
                          {current}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="hidden md:flex">
            <div className="border-r pr-4 flex gap-3.5 border-neutral-700">
              <span className="text-base">Difficulty:</span>
              <div className="flex gap-1.5">
                {difficulties.map((d) => {
                  const checked = d === activeDifficulty;
                  return (
                    <div key={d}>
                      <input
                        type="radio"
                        name="difficulty-radio-group"
                        id={`difficulty-radio-${d}`}
                        value={d}
                        checked={checked}
                        onChange={updateDifficulty}
                        className="sr-only peer"
                      />
                      <label
                        className="text-neutral-0 border border-neutral-500 hover:border-blue-400 hover:text-blue-400 rounded-lg py-1.5 px-2.5 peer-checked:border-blue-400 peer-checked:text-blue-400 cursor-pointer focus:shadow-select-button"
                        htmlFor={`difficulty-radio-${d}`}
                      >
                        {d}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex pl-4 gap-3.5">
              <span className="">Mode:</span>
              <div className="flex gap-1.5">
                {modes.map((m) => {
                  const checked = m === activeMode;
                  return (
                    <div key={m}>
                      <input
                        type="radio"
                        name="mode-radio-group"
                        id={`mode-radio-${m}`}
                        value={m}
                        checked={checked}
                        onChange={updateMode}
                        className="sr-only peer"
                      />
                      <label
                        className="text-neutral-0 border border-neutral-500 focus:shadow-select-button rounded-lg py-1.5 px-2.5 peer-checked:border-blue-400 hover:text-blue-400 hover:border-blue-400 peer-checked:text-blue-400 cursor-pointer focus:outline-blue-400"
                        htmlFor={`mode-radio-${m}`}
                      >
                        {m}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Controls.propTypes = {
  activeMode: string,
  activeDifficulty: string,
  updateDifficulty: func,
  updateMode: func,
  time: number,
  accuracy: number,
  wpm: number,
};
