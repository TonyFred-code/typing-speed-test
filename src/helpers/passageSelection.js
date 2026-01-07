import randomInteger from "./randomInteger.js";

export function selectRandomPassage(dataList, key) {
  const list = dataList?.[key] || [];
  if (list.length === 0) return null;

  const randomIndex = randomInteger(0, list.length - 1);
  return list[randomIndex];
}
