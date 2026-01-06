import { number, string } from "prop-types";
import { STATE } from "../constants/states.js";

export default function Header({ currentState, bestWPM }) {
  return (
    <header
      className={`flex justify-between items-center mb-8 md:mb-10 ${currentState === STATE.LOADED || currentState === STATE.ENDED ? "" : "lg:hidden"}`}
    >
      <div>
        <picture>
          <source media="(width >= 768px)" srcSet="/images/logo-large.svg" />
          <img src="/images/logo-small.svg" alt="Typing Speed Test" />
        </picture>
      </div>
      <div className="flex gap-2.5 items-center">
        <div>
          <img
            src="/images/icon-personal-best.svg"
            className="w-4.5 h-4 md:w-5 md:h-4.5"
            alt="Trophy"
          />
        </div>
        <div className="flex items-center justify-center">
          <p className="text-base md:hidden text-neutral-400">
            Best:{" "}
            <strong className="text-neutral-0">
              {bestWPM === null ? 0 : bestWPM} WPM
            </strong>
          </p>
          <p className="text-neutral-400 text-lg hidden md:block">
            Personal best:
            <strong className="text-neutral-0">
              {" "}
              {bestWPM === null ? 0 : bestWPM} WPM
            </strong>
          </p>
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  bestWPM: number,
  currentState: string,
};
