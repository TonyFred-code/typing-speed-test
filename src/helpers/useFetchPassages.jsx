import { useEffect, useState } from "react";
import fetchPassages from "./fetchPassages.js";
import { DIFFICULTIES } from "../constants/controls.js";
import { selectRandomPassage } from "./passageSelection.js";

export default function useFetchPassages() {
  const [loading, setLoading] = useState(true);
  const [passages, setPassages] = useState({});
  const [error, setError] = useState(null);
  const [choicePassage, setChoicePassage] = useState(null);

  function refreshPassage(difficulty) {
    const picked = selectRandomPassage(passages, difficulty);
    setChoicePassage(picked);
    return null;
  }

  useEffect(() => {
    fetchPassages()
      .then((data) => {
        setPassages(data);
        setChoicePassage(selectRandomPassage(data, DIFFICULTIES.EASY));
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return {
    loading,
    choicePassage,
    error,
    refreshPassage,
  };
}
