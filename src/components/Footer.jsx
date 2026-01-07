import { func, number, string } from "prop-types";
import { STATE } from "../constants/states.js";

export default function Footer({ currentState, handleRestart, bestWPM }) {
  return (
    <footer className={`${currentState === STATE.LOADED ? "hidden" : ""}`}>
      <div className="hidden lg:flex justify-between items-center mb-8 md:mb-10 ">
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
      </div>
      <div className="flex gap-2.5 items-center justify-center pt-6 border-t border-neutral-700">
        <button
          type="button"
          className="flex rounded-xl bg-neutral-800 text-neutral-0 px-4 py-2.5 gap-2.5 items-center capitalize text-xl font-semibold cursor-pointer hover:bg-neutral-700"
          onClick={handleRestart}
        >
          <span>restart test</span>
          <img src="/images/icon-restart.svg" className="size-5" alt="" />
        </button>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  currentState: string,
  handleRestart: func,
  bestWPM: number,
};
