import { useState, useEffect } from "react";

// We store the base URL here. If it ever changes, we only change it in this one file!
// This tells React: "Look for a live environment variable first. If you can't find one, fall back to localhost."
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
//const BASE_URL = "http://localhost:8000/api";
console.log("My React App is trying to fetch from:", BASE_URL);

export function useFetch(endpoint) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // We combine the base URL with whatever endpoint you ask for
       const response = await fetch(`${BASE_URL}/${endpoint}`, {
          cache: "no-store" // This forces the browser to always get fresh data
        });
        
        const result = await response.json();
        
        if (result.status === "success") {
          setData(result.data);
        } else {
          setError("Backend returned an error.");
          console.error(result);
        }
      } catch (err) {
        setError(err.message);
        console.error("Fetch failed:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [endpoint]);

  // The hook returns these three things to whatever component calls it
  return { data, isLoading, error };
}