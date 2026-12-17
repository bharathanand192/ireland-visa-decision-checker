import {
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";

function ResultCard({ result }) {

  if (!result) return null;

  const isApproved = result.decision === "Approved";
  const isRefused = result.decision === "Refused";

  return (
    <div
      className={`result-card ${
        isApproved
          ? "approved"
          : isRefused
          ? "refused"
          : "not-found"
      }`}
    >

      {isApproved ? (
        <CheckCircle size={45} />
      ) : isRefused ? (
        <XCircle size={45} />
      ) : (
        <AlertCircle size={45} />
      )}

      <h2>
        {result.decision === "Not Found"
          ? "Application Not Found"
          : `Visa ${result.decision}`}
      </h2>

      <p>
        {isApproved
          ? "An approval decision was found in the published records."
          : isRefused
          ? "A refusal decision was found in the published records."
          : "No matching application was found in the available dataset."}
      </p>

      <div className="result-details">

        <div>
          <span>Application Number</span>
          <strong>{result.applicationNumber}</strong>
        </div>

        {result.date && (
          <div>
            <span>Decision Date</span>
            <strong>{result.date}</strong>
          </div>
        )}

      </div>

      <small>
        This result reflects published records only.
        It is not an official visa notification.
      </small>

    </div>
  );
}

export default ResultCard;