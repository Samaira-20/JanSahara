
import { useState } from "react";

const categories = [
  "Accident",
  "Violence or assault",
  "Threat or harassment",
  "Theft",
  "Bullying",
  "Online crime",
  "Suspicious activity",
  "Fire or public hazard",
  "Environmental concern",
  "Other",
];

const STORAGE_KEY = "jansahara-incident-reports";

export default function ReportIncident() {
  const [reports, setReports] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [category, setCategory] = useState("Accident");
  const [location, setLocation] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [description, setDescription] = useState("");
  const [evidence, setEvidence] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isDraft, setIsDraft] = useState(true);

  function handleEvidenceChange(event) {
    setError("");
    setSuccess("");

    const files = Array.from(event.target.files || []);

    if (files.length > 3) {
      setError("You can select up to 3 photos or videos.");
      event.target.value = "";
      setEvidence([]);
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/webm",
    ];

    const invalidFile = files.find(
      (file) => !allowedTypes.includes(file.type)
    );

    if (invalidFile) {
      setError(
        "Please select JPG, PNG, WEBP, MP4, or WEBM files only."
      );
      event.target.value = "";
      setEvidence([]);
      return;
    }

    const tooLarge = files.find(
      (file) => file.size > 2 * 1024 * 1024
    );

    if (tooLarge) {
      setError(
        "Each attachment must be 2 MB or smaller for this browser-storage prototype."
      );
      event.target.value = "";
      setEvidence([]);
      return;
    }

    setEvidence(files);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const trimmedDescription = description.trim();

    if (trimmedDescription.length < 10) {
      setError(
        "Please describe the incident in at least 10 characters."
      );
      return;
    }

    if (!location.trim()) {
      setError(
        "Please enter the incident location, or write 'Unknown'."
      );
      return;
    }

    if (reports.length >= 20) {
      setError(
        "This prototype stores up to 20 reports. Delete an old report to continue."
      );
      return;
    }

    try {
      const attachments = await Promise.all(
        evidence.map(
          (file) =>
            new Promise((resolve, reject) => {
              const reader = new FileReader();

              reader.onload = () => {
                resolve({
                  name: file.name,
                  type: file.type,
                  data: reader.result,
                });
              };

              reader.onerror = () =>
                reject(new Error("File read failed"));

              reader.readAsDataURL(file);
            })
        )
      );

      const report = {
        id: crypto.randomUUID(),
        category,
        location: location.trim(),
        incidentDate,
        description: trimmedDescription,
        attachments,
        isDraft,
        createdAt: new Date().toLocaleString(),
        status: isDraft
          ? "Saved draft"
          : "Saved locally — not submitted",
      };

      const updatedReports = [report, ...reports];

      // Save to localStorage before updating React state.
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedReports)
      );

      setReports(updatedReports);

      setCategory("Accident");
      setLocation("");
      setIncidentDate("");
      setDescription("");
      setEvidence([]);

      event.target.reset();

      setIsDraft(true);

      setSuccess(
        isDraft
          ? "Your incident draft has been saved on this device."
          : "Your incident record has been saved locally. It has NOT been sent to the police or any authority."
      );
    } catch {
      setError(
        "Could not save this report. Browser storage may be full. Try fewer or smaller attachments."
      );
    }
  }

  function deleteReport(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved incident record?"
    );

    if (!confirmed) return;

    const updatedReports = reports.filter(
      (report) => report.id !== id
    );

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedReports)
      );

      setReports(updatedReports);
      setSuccess("The saved incident record was deleted.");
      setError("");
    } catch {
      setError(
        "Could not update browser storage. Please try again."
      );
    }
  }

  return (
    <main className="page-section incident-page">
      <div className="incident-heading">
        <span className="eyebrow">
          YOUR SAFETY. YOUR VOICE.
        </span>

        <h1 className="page-title">
          Report an Incident 📝
        </h1>

        <p className="page-description">
          Record what you witnessed or experienced, add the location,
          and save relevant evidence if it is safe to do so.
        </p>
      </div>

      <div className="incident-emergency-notice">
        <span aria-hidden="true">🚨</span>

        <div>
          <strong>
            Is someone in immediate danger?
          </strong>

          <p>
            Do not put yourself at risk to collect evidence.
            In India, call 112 for emergency assistance.
          </p>

          <a
            href="tel:112"
            className="incident-emergency-link"
          >
            Call Emergency Services — 112
          </a>
        </div>
      </div>

      <div className="incident-layout">
        {/* INCIDENT FORM */}
        <form
          className="form-card incident-form"
          onSubmit={handleSubmit}
        >
          <h2>Incident details</h2>

          <p className="incident-form-intro">
            Enter only information you are comfortable saving.
            You do not need to identify yourself to create this local draft.
          </p>

          <label htmlFor="incident-category">
            Type of incident
          </label>

          <select
            id="incident-category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="incident-location">
            Where did it happen?
          </label>

          <input
            id="incident-location"
            type="text"
            value={location}
            onChange={(event) =>
              setLocation(event.target.value)
            }
            placeholder="Enter a general location or write Unknown"
            maxLength={250}
            required
          />

          <label htmlFor="incident-date">
            When did it happen?
          </label>

          <input
            id="incident-date"
            type="datetime-local"
            value={incidentDate}
            onChange={(event) =>
              setIncidentDate(event.target.value)
            }
          />

          <label htmlFor="incident-description">
            What happened?
          </label>

          <textarea
            id="incident-description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Describe what you observed or experienced. Avoid unnecessary personal details."
            rows={7}
            maxLength={3000}
            required
          />

          <div className="incident-character-count">
            {description.length}/3000 characters
          </div>

          <label htmlFor="incident-evidence">
            Photos or videos (optional)
          </label>

          <input
            id="incident-evidence"
            type="file"
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
            multiple
            onChange={handleEvidenceChange}
          />

          <small className="incident-field-help">
            Maximum 3 files, 2 MB each. Files are saved in this browser.
            Never risk your safety to collect evidence.
          </small>

          {evidence.length > 0 && (
            <div className="incident-file-list">
              <strong>Selected attachments</strong>

              {evidence.map((file) => (
                <div key={`${file.name}-${file.size}`}>
                  📎 {file.name}
                </div>
              ))}
            </div>
          )}

          <div className="incident-draft-option">
            <label htmlFor="incident-draft">
              <input
                id="incident-draft"
                type="checkbox"
                checked={isDraft}
                onChange={(event) =>
                  setIsDraft(event.target.checked)
                }
              />

              Save as a draft
            </label>

            <p>
              Uncheck this option to save the record as ready for your
              own review. Neither option submits it to an authority.
            </p>
          </div>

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
            type="submit"
            className="primary-button full-width"
          >
            Save Incident Record
          </button>

          <p className="incident-privacy-note">
            🔒 This prototype saves information in your browser's local
            storage. It is not encrypted, and other people using the same
            browser profile may be able to access it.
          </p>
        </form>

        {/* SAVED REPORTS */}
        <section className="incident-records">
          <div className="incident-records-heading">
            <div>
              <span className="eyebrow">
                YOUR SAVED INFORMATION
              </span>

              <h2>My Incident Records</h2>
            </div>

            <span className="incident-count">
              {reports.length}
            </span>
          </div>

          <p className="incident-records-intro">
            Review or delete records saved on this device.
          </p>

          {reports.length === 0 ? (
            <div className="incident-empty-state">
              <span aria-hidden="true">📂</span>

              <h3>No incident records yet</h3>

              <p>
                Records you save will appear here.
              </p>
            </div>
          ) : (
            <div className="incident-record-list">
              {reports.map((report) => (
                <article
                  className="incident-record-card"
                  key={report.id}
                >
                  <div className="incident-record-top">
                    <span className="incident-category-tag">
                      {report.category}
                    </span>

                    <span className="incident-status">
                      {report.status}
                    </span>
                  </div>

                  <h3>{report.location}</h3>

                  <small>
                    Incident time:{" "}
                    {report.incidentDate || "Not provided"}
                  </small>

                  <p className="incident-record-description">
                    {report.description}
                  </p>

                  {report.attachments?.length > 0 && (
                    <div className="incident-saved-files">
                      <strong>
                        Attachments ({report.attachments.length})
                      </strong>

                      {report.attachments.map((file, index) => (
                        <div key={`${file.name}-${index}`}>
                          📎 {file.name}
                        </div>
                      ))}
                    </div>
                  )}

                  <small className="incident-created-at">
                    Saved: {report.createdAt}
                  </small>

                  <button
                    type="button"
                    className="delete-record-btn"
                    onClick={() => deleteReport(report.id)}
                  >
                    🗑️ Delete Record
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="incident-official-note">
        <strong>
          Important: saving is not official reporting.
        </strong>

        <p>
          JanSahara currently stores these records locally. It does not
          send them to the police, verify allegations, register an FIR,
          or guarantee an official response. For formal reporting, use
          the relevant official service.
        </p>
      </div>
    </main>
  );
}
