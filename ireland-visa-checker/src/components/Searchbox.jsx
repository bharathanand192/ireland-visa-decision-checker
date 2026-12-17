import { useState } from "react";
import { Search } from "lucide-react";

function SearchBox({ onSearch }) {
  const [applicationNumber, setApplicationNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!applicationNumber.trim()) {
      alert("Please enter your application number");
      return;
    }

    onSearch(applicationNumber.trim());
  };

  return (
    <section className="checker-section" id="checker">

      <div className="section-heading">
        <span>APPLICATION TRACKER</span>

        <h2>Check Your Visa Decision</h2>

        <p>
          Enter your Irish visa application number below.
        </p>
      </div>

      <form className="search-box" onSubmit={handleSubmit}>

        <div className="input-wrapper">
          <Search size={20} />

          <input
            type="text"
            placeholder="Enter application number"
            value={applicationNumber}
            onChange={(e) => setApplicationNumber(e.target.value)}
          />

        </div>

        <button type="submit">
          Check Decision
        </button>

      </form>

      <p className="privacy-note">
        Your search is checked against available published decision records.
      </p>

    </section>
  );
}

export default SearchBox;