import { useState } from "react";
import { useContacts } from "../context/ContactsContext";

export default function TrustedContacts() {
  const { contacts, addContact, deleteContact } = useContacts(); 

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    // Validate the contact name
    if (!cleanName) {
      setError("Please enter the contact's name.");
      return;
    }

    // Normalize phone number by removing spaces, brackets and hyphens
    const normalizedPhone = cleanPhone.replace(/[\s()-]/g, "");

    let indianMobileNumber = "";

    // Accept 10 digits or +91 followed by 10 digits
    if (/^\d{10}$/.test(normalizedPhone)) {
      indianMobileNumber = normalizedPhone;
    } else if (/^\+91\d{10}$/.test(normalizedPhone)) {
      indianMobileNumber = normalizedPhone.slice(3);
    } else {
      setError(
        "Please enter a valid 10-digit Indian mobile number, with or without the +91 prefix."
      );
      return;
    }

    // Indian mobile numbers must start with 6, 7, 8 or 9
    if (!/^[6-9]\d{9}$/.test(indianMobileNumber)) {
      setError(
        "The mobile number must start with 6, 7, 8 or 9."
      );
      return;
    }

    // Reject numbers consisting of the same digit throughout
    if (/^(\d)\1{9}$/.test(indianMobileNumber)) {
      setError("Please enter a valid mobile number.");
      return;
    }

    // Check for duplicate numbers
    const alreadyExists = contacts.some((contact) => {
      const existingPhone = contact.phone.replace(/[\s()-]/g, "");

      const normalizedExistingPhone = existingPhone.startsWith("+91")
        ? existingPhone.slice(3)
        : existingPhone;

      return normalizedExistingPhone === indianMobileNumber;
    });

    if (alreadyExists) {
      setError("This phone number is already in your trusted contacts.");
      return;
    }

    // Save the contact
    try {
      if (typeof addContact !== "function") {
        throw new Error("Contact saving is currently unavailable.");
      }

      addContact({
        name: cleanName,
        phone: cleanPhone,
      });

      setName("");
      setPhone("");
      setSuccess("Contact added successfully on this device.");
    } catch {
      setError("Unable to save this contact. Please try again.");
    }
  }

  function handleDelete(contact) {
    if (typeof deleteContact !== "function") {
      setError("Deleting contacts is currently unavailable.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${contact.name} from your trusted contacts?`
    );

    if (!confirmed) return;

    try {
      deleteContact(contact.id);
      setError("");
      setSuccess("Contact deletion requested.");
    } catch (error) {
      console.error("Contact saving error:", error);
      setError(error.message || "Unable to save this contact.");
    }
  }

  return (
    <main className="page-section">
      <span className="eyebrow">YOUR PERSONAL SUPPORT CIRCLE</span>

      <h1 className="page-title">Trusted Contacts 💗</h1>

      <p className="page-description">
        Keep important contacts close so you can reach out to
        people you trust whenever you need support.
      </p>

      <div className="contacts-layout">
        {/* ADD CONTACT FORM */}
        <form className="form-card" onSubmit={handleSubmit}>
          <span className="form-icon" aria-hidden="true">
            ＋
          </span>

          <h2>Add a trusted contact</h2>

          <p>
            Choose someone you feel safe and comfortable reaching out to.
          </p>

          <label htmlFor="contact-name">Contact name</label>

          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="Enter their name"
            maxLength={80}
            autoComplete="name"
            required
          />

          <label htmlFor="contact-phone">Phone number</label>

          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="9876543210 or +919876543210"
            maxLength={20}
            autoComplete="tel"
            aria-describedby="phone-hint"
            required
          />

          <small id="phone-hint" className="phone-hint">
            Enter a 10-digit Indian mobile number. You may include +91.
          </small>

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
            + Add Contact
          </button>
        </form>

        {/* SAVED CONTACTS */}
        <div className="contacts-list">
          <div className="list-heading">
            <div>
              <h2>Your People 💜</h2>

              <p>
                {contacts.length} saved{" "}
                {contacts.length === 1 ? "contact" : "contacts"}
              </p>
            </div>
          </div>

          {contacts.length === 0 ? (
            <div className="empty-state">
              <span aria-hidden="true">📞</span>

              <h3>Your support circle starts here</h3>

              <p>
                Add someone you trust to make their contact details
                easier to find.
              </p>
            </div>
          ) : (
            contacts.map((contact) => (
              <article className="contact-card" key={contact.id}>
                <div className="contact-avatar" aria-hidden="true">
                  {contact.name.charAt(0).toUpperCase()}
                </div>

                <div className="contact-details">
                  <h3>{contact.name}</h3>
                  <p>{contact.phone}</p>
                </div>

                <a
                  className="call-button"
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  aria-label={`Call ${contact.name}`}
                >
                  Call
                </a>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDelete(contact)}
                  aria-label={`Delete ${contact.name}`}
                  title={`Delete ${contact.name}`}
                >
                  ×
                </button>
              </article>
            ))
          )}
        </div>
      </div>

      {/* PRIVACY NOTICE */}
      <div className="notice-box">
        <strong>🔒 Your privacy matters.</strong>

        <p>
          Contacts are stored by your website's local saving mechanism
          on this device. They are not automatically notified when you
          add them. This prototype does not encrypt contact information,
          so avoid saving sensitive details on shared devices.
        </p>
      </div>
    </main>
  );
}