import randomInteger from "./randomInteger.js";
import sleep from "./sleep.js";

export default async function fetchPassages() {
  const LOADER_DURATION = randomInteger(500, 899);

  try {
    const response = await fetch("/data.json");

    if (!response.ok) throw new Error("Fetch failed");

    const rawData = await response.json();

    if (!rawData || rawData.length === 0)
      throw new Error("Data fetching failed!");

    const data = rawData.map((d) => {
      const [difficulty, id] = d.id.split("-");

      return {
        id,
        difficulty,
        text: d.text,
      };
    });

    await sleep(LOADER_DURATION);
    return data;
  } catch (error) {
    console.error("Error", error);
    return [];
  }
}
