export function rawWordPerMinute(totalCharacters, minutes) {
  if (minutes <= 0) return 0;

  return Math.max(0, Math.round(totalCharacters / 5 / minutes));
}

export function netWordPerMinute(correctChars, errorsCount, minutes) {
  if (minutes <= 0) return 0;

  const totalCharacters = correctChars + errorsCount;
  const rawWPM = totalCharacters / 5 / minutes;
  const accuracy = correctChars / totalCharacters;

  return Math.round(rawWPM * accuracy);
}
