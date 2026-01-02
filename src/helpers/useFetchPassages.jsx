import { useEffect, useState } from "react";
import fetchPassages from "./fetchPassages.js";

export default function useFetchPassages() {
  const [loading, setLoading] = useState(true);
  const [passages, setPassages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPassages()
      .then((data) => setPassages(data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  return { loading, passages, error };
}
