export function rawWordPerMinute(totalCharacters, minutes) {
  if (minutes <= 0) return 0;

  return Math.max(0, Math.round(totalCharacters / 5 / minutes));
}

export function netWordPerMinute(correctChars, errorsCount, minutes) {
  if (minutes <= 0) return 0;

  const netWords = correctChars / 5 - errorsCount;
  return Math.max(0, Math.round(netWords / minutes));
}
