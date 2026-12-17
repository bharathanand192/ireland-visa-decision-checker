from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Dataset location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_FILE = os.path.join(
    BASE_DIR,
    "20261216_NDVO_Visa_Decisions.ods"
)

# Load dataset
def load_data():

    df = pd.read_excel(
        DATA_FILE,
        header=None,
        engine="odf"
    )

    # Application Number and Decision are in columns 3 and 4.
    # Actual records begin at row 13 (zero-based index 12).
    data = df.iloc[12:, 2:4].copy()

    data.columns = [
        "application_number",
        "decision"
    ]

    # Clean application numbers
    data["application_number"] = (
        data["application_number"]
        .astype(str)
        .str.strip()
        .str.replace(r"\.0$", "", regex=True)
    )

    # Clean decisions
    data["decision"] = (
        data["decision"]
        .astype(str)
        .str.strip()
        .str.title()
    )

    # Keep valid decisions only
    data = data[
        data["decision"].isin(["Approved", "Refused"])
    ]

    # Remove duplicate application numbers
    data = data.drop_duplicates(
        subset=["application_number"]
    )

    return data


# Load dataset when backend starts
visa_data = load_data()

print("Visa dataset loaded successfully!")
print("Total records:", len(visa_data))


# Home API
@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "Irish Visa Decision API is running",
        "total_records": len(visa_data)
    })


# Search application number
@app.route("/api/search", methods=["POST"])
def search_application():

    request_data = request.get_json(silent=True) or {}

    application_number = str(
        request_data.get("application_number", "")
    ).strip()

    if not application_number:
        return jsonify({
            "error": "Application number is required"
        }), 400

    result = visa_data[
        visa_data["application_number"] == application_number
    ]

    if result.empty:

        return jsonify({
            "found": False,
            "application_number": application_number,
            "decision": "Not Found",
            "message": "No matching decision was found in the published dataset."
        }), 404

    decision = result.iloc[0]["decision"]

    return jsonify({
        "found": True,
        "application_number": application_number,
        "decision": decision,
        "message": f"Visa decision found: {decision}"
    })


# Statistics API
@app.route("/api/statistics", methods=["GET"])
def statistics():

    total = len(visa_data)

    approved = int(
        (visa_data["decision"] == "Approved").sum()
    )

    refused = int(
        (visa_data["decision"] == "Refused").sum()
    )

    approval_percentage = round(
        (approved / total) * 100, 2
    ) if total else 0

    refusal_percentage = round(
        (refused / total) * 100, 2
    ) if total else 0

    return jsonify({
        "total": total,
        "approved": approved,
        "refused": refused,
        "approval_percentage": approval_percentage,
        "refusal_percentage": refusal_percentage,
        "period": "01 January 2026 to 16 December 2026",
        "mission": "New Delhi"
    })


if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )