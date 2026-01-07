import randomInteger from "./randomInteger.js";
import sleep from "./sleep.js";

export default async function fetchPassages() {
  const LOADER_DURATION = randomInteger(1099, 1200);

  try {
    const response = await fetch("/data.json");

    if (!response.ok) throw new Error("Fetch failed");

    const data = await response.json();

    if (!data || data.length === 0) throw new Error("Data fetching failed!");

    await sleep(LOADER_DURATION);
    return data;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
}
