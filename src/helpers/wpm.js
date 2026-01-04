export function rawWordPerMinute(totalCharacters, minutes) {
  return Math.floor(totalCharacters / 5 / minutes);
}

export function netWordPerMinute(totalCharacters, errorsCount, minutes) {
  return Math.floor((totalCharacters - errorsCount) / 5 / minutes);
}
