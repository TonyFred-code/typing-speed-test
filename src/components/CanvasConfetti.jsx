import { number } from "prop-types";
import { useState, useLayoutEffect } from "react";
import ReactConfetti from "react-confetti";

const CONFETTI_MARGIN = 35;

export default function CanvasConfetti({ piecesCount }) {
  const [size, setSize] = useState({
    width: window.innerWidth - CONFETTI_MARGIN,
    height: window.innerHeight - CONFETTI_MARGIN,
  });

  const scaledPiecesCount = Math.min(piecesCount * 1.3, 200);
  const confettiPiecesCount = Number.isFinite(scaledPiecesCount)
    ? scaledPiecesCount
    : 200;

  useLayoutEffect(() => {
    const updateSize = () => {
      setSize({
        width: window.innerWidth - CONFETTI_MARGIN,
        height: window.innerHeight - CONFETTI_MARGIN,
      });
    };
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={confettiPiecesCount}
      gravity={0.15}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}

CanvasConfetti.propTypes = {
  piecesCount: number.isRequired,
};
