export function rawWordPerMinute(totalCharacters, minutes) {
  return Math.round(totalCharacters / 5 / minutes);
}

export function netWordPerMinute(totalCharacters, errorsCount, minutes) {
  return Math.round((totalCharacters - errorsCount) / 5 / minutes);
}
