import { useState } from "react";

const categories = [
  "General concern",
  "Harassment",
  "Safety concern",
  "Online concern",
  "Bullying",
  "Discrimination",
  "Other",
];

export default function Complaint({
  complaints = [],
  addComplaint,
  deleteComplaint,
}) {
  const [category, setCategory] = useState("General concern");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPrivacyInfo, setShowPrivacyInfo] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const text = description.trim();

    if (text.length < 10) {
      setError("Please provide at least 10 characters of description.");
      return;
    }

    if (text.length > 3000) {
      setError("Your description must be 3000 characters or fewer.");
      return;
    }

    if (typeof addComplaint !== "function") {
      setError(
        "Saving is currently unavailable. Please try again later."
      );
      return;
    }

    try {
      addComplaint({
        category,
        description: text,
      });

      setDescription("");
      setCategory("General concern");
      setSuccess(
        "Your record was saved on this device. It has not been sent to an authority."
      );
    } catch {
      setError("The record could not be saved. Please try again.");
    }
  }

  function handleDelete(item) {
    if (typeof deleteComplaint !== "function") {
      setError(
        "The delete option is not connected yet. Your existing record has not been deleted."
      );
      return;
    }

    const confirmed = window.confirm(
      "Delete this saved record? This action may not be reversible."
    );

    if (!confirmed) return;

    try {
      deleteComplaint(item.id);
      setError("");
      setSuccess("The delete request was completed.");
    } catch {
      setError("The record could not be deleted. Please try again.");
    }
  }

  return (
    <main className="page-section">
      <span className="eyebrow">YOUR VOICE MATTERS</span>

      <h1 className="page-title">Complaint Records 📝</h1>

      <p className="page-description">
        Create a personal record of a concern. This form does not submit
        a complaint to the police, government, school, or any other authority.
      </p>

      <div className="complaint-layout">
        {/* CREATE A RECORD */}
        <form
          className="form-card complaint-form"
          onSubmit={handleSubmit}
        >
          <h2>Create a record</h2>

          <p>
            Only include details you are comfortable saving on this device.
            Avoid unnecessary personal or identifying information.
          </p>

          <label htmlFor="complaint-category">
            Concern category
          </label>

          <select
            id="complaint-category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setError("");
              setSuccess("");
            }}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="complaint-description">
            Description
          </label>

          <textarea
            id="complaint-description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="Describe the concern. Avoid names, addresses, passwords, and other unnecessary sensitive details."
            rows={7}
            maxLength={3000}
            required
          />

          <span className="character-count">
            {description.length}/3000
          </span>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="form-success" role="status">
              {success}
            </p>
          )}

          <button
            className="primary-button full-width"
            type="submit"
          >
            Save Record
          </button>

          <button
            className="privacy-toggle-btn"
            type="button"
            onClick={() => setShowPrivacyInfo((previous) => !previous)}
            aria-expanded={showPrivacyInfo}
          >
            {showPrivacyInfo
              ? "Hide Privacy Information ↑"
              : "Read Privacy Information 🔒"}
          </button>

          {showPrivacyInfo && (
            <div className="notice-box">
              <strong>Before saving:</strong>

              <ul>
                <li>
                  Records may be stored in this browser's local storage.
                </li>
                <li>
                  Local storage is not automatically encrypted.
                </li>
                <li>
                  Other people who can access this browser profile may be
                  able to view saved records.
                </li>
                <li>
                  Saving a record does not notify an authority or create
                  an official complaint.
                </li>
              </ul>
            </div>
          )}
        </form>

        {/* SAVED RECORDS */}
        <div className="records-panel">
          <h2>Saved records 📂</h2>

          <p>
            Your locally saved records appear here.
          </p>

          <div className="records-summary">
            <span>Records saved on this device</span>
            <strong>{complaints.length}</strong>
          </div>

          {complaints.length === 0 ? (
            <div className="empty-state">
              <span>📄</span>

              <h3>No records yet</h3>

              <p>
                Records you save will appear here.
              </p>
            </div>
          ) : (
            complaints.map((item) => (
              <article
                className="record-card"
                key={item.id}
              >
                <div className="record-top">
                  <span className="record-tag">
                    {item.category}
                  </span>

                  <small>
                    {item.createdAt || "Date not available"}
                  </small>
                </div>

                <p className="record-description">
                  {item.description}
                </p>

                {typeof deleteComplaint === "function" && (
                  <button
                    type="button"
                    className="delete-record-btn"
                    onClick={() => handleDelete(item)}
                    aria-label={`Delete ${item.category} record`}
                  >
                    🗑️ Delete Record
                  </button>
                )}
              </article>
            ))
          )}
        </div>
      </div>

      {/* PRIVACY NOTICE */}
      <div className="notice-box">
        <strong>🔒 Important privacy notice</strong>

        <p>
          These records are intended for local storage in your browser.
          They are not automatically encrypted or sent anywhere by this
          component. Anyone with access to the same browser profile may
          be able to access locally saved information.
        </p>

        <p>
          For a formal complaint, contact the relevant official service
          directly. If someone is in immediate danger in India, call 112.
        </p>
      </div>
    </main>
  );
}