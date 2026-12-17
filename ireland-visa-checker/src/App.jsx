
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBox from "./components/SearchBox";
import ResultCard from "./components/ResultCard";
import Statistics from "./components/Statistics";

import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statistics, setStatistics] = useState(null);

  const API = "http://127.0.0.1:5000";

  // Fetch visa statistics
  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const response = await fetch(`${API}/api/statistics`);

        if (!response.ok) {
          throw new Error("Failed to fetch statistics");
        }

        const data = await response.json();
        setStatistics(data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to connect to backend. Please start Flask.");
      }
    };

    fetchStatistics();
  }, []);

  // Search application number
  const handleSearch = async (number) => {
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(`${API}/api/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          application_number: number,
        }),
      });

      const data = await response.json();

      if (response.status === 404) {
        setResult({
          applicationNumber: number,
          decision: "Not Found",
        });
      } else if (!response.ok) {
        throw new Error(data.error || "Search failed");
      } else {
        setResult({
          applicationNumber: data.application_number,
          decision: data.decision,
        });
      }
    } catch (err) {
      console.error(err);
      setError(
        "Unable to connect to the visa decision server. Make sure Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Navbar />

      <Hero />

      <SearchBox onSearch={handleSearch} />

      {loading && (
        <p className="loading-message">
          Searching visa decision records...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      <ResultCard result={result} />

      <Statistics statistics={statistics} />

      <footer>
        <h3>
          Visa<span className="green">Track</span>
        </h3>

        <p>Irish Visa Decision Information Portal</p>

        <p>
          Independent information service.
          Not affiliated with the Irish Government.
        </p>

        <p>
          Data source: New Delhi mission published decisions.
        </p>

        <p>© 2026 VisaTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;