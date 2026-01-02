import { ScaleLoader } from "react-spinners";
import TextType from "./TextType.jsx";
import { bool, func } from "prop-types";
import { useEffect, useState } from "react";

export default function Loader({ loading, onComplete }) {
  function pickRandomTexts(source, count) {
    return [...source].sort(() => Math.random() - 0.5).slice(0, count);
  }

  const typingTexts = [
    "focus",
    "type fast",
    "stay sharp",
    "keep going",
    "find rhythm",
    "build speed",
    "think less",
    "just type",
    "flow state",
    "eyes ahead",
    "accuracy first",
    "speed follows",
    "warm up",
    "lock in",
    "no backspace",
    "smooth keys",
    "steady hands",
    "beat your best",
    "one more run",
    "accuracy before speed",
    "consistency wins",
    "trust muscle memory",
  ];

  const TEXT_COUNT = 2;

  const [sentencesTyped, setSentencesTyped] = useState(0);
  const [selectedTexts] = useState(() =>
    pickRandomTexts(typingTexts, TEXT_COUNT)
  );

  useEffect(() => {
    if (sentencesTyped >= selectedTexts.length) {
      onComplete();
    }
  }, [sentencesTyped, selectedTexts.length, onComplete]);

  return (
    <div
      className={`bg-neutral-950 text-neutral-0 fixed inset-0 z-50
      flex flex-col items-center justify-center gap-4
      transition-opacity duration-500
      ${loading ? "opacity-100" : "opacity-0"}`}
    >
      <TextType
        text={selectedTexts}
        className="text-xl md:text-3xl"
        cursorCharacter="█"
        onSentenceComplete={() => setSentencesTyped((prev) => prev + 1)}
      />

      <ScaleLoader
        loading={loading}
        color="#ffffff"
        height={22}
        barCount={8}
        width={4}
      />
    </div>
  );
}

Loader.propTypes = {
  loading: bool,
  onComplete: func,
};
