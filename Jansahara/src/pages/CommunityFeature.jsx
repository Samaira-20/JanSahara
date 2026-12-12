
import { useEffect, useMemo, useState } from "react";

const FEATURES = {
  donors: {
    title: "Blood Donor Finder",
    eyebrow: "COMMUNITY CARE",
    intro: "Find willing blood donors by blood group and city, or register yourself as a donor.",
    storage: "jansahara_blood_donors",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "bloodGroup", label: "Blood group", type: "select", options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], required: true },
      { name: "city", label: "City", required: true },
      { name: "phone", label: "Contact number", required: true },
      { name: "available", label: "Availability", type: "select", options: ["Available", "Not available"], required: true },
    ],
    search: ["name", "bloodGroup", "city"],
    badge: (item) => item.bloodGroup,
    action: "Register as donor",
    empty: "No donors added yet.",
  },

  volunteers: {
    title: "Volunteer Portal",
    eyebrow: "LEND A HAND",
    intro: "Register your skills and availability to support the community.",
    storage: "jansahara_volunteers",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "skill", label: "Skills / interests", required: true },
      { name: "city", label: "City", required: true },
      { name: "phone", label: "Contact number", required: true },
      { name: "availability", label: "Availability", type: "select", options: ["Weekdays", "Weekends", "Anytime"], required: true },
    ],
    search: ["name", "skill", "city"],
    badge: (item) => item.availability,
    action: "Join as volunteer",
    empty: "No volunteers registered yet.",
  },

  requests: {
    title: "Community Help Requests",
    eyebrow: "HELP EACH OTHER",
    intro: "Post a request for support and track its progress.",
    storage: "jansahara_help_requests",
    fields: [
      { name: "title", label: "What help is needed?", required: true },
      { name: "category", label: "Category", type: "select", options: ["Food", "Medicine", "Transport", "Shelter", "Education", "Other"], required: true },
      { name: "city", label: "City / area", required: true },
      { name: "details", label: "Details", type: "textarea", required: true },
      { name: "contact", label: "Contact (optional)" },
    ],
    search: ["title", "category", "city", "details"],
    badge: (item) => item.category,
    action: "Post help request",
    empty: "No help requests yet.",
  },

  lost: {
    title: "Lost & Found",
    eyebrow: "RECONNECT WHAT MATTERS",
    intro: "Share details of lost or found items.",
    storage: "jansahara_lost_found",
    fields: [
      { name: "item", label: "Item name", required: true },
      { name: "kind", label: "Report type", type: "select", options: ["Lost", "Found"], required: true },
      { name: "location", label: "Location", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "contact", label: "Contact (optional)" },
    ],
    search: ["item", "kind", "location", "description"],
    badge: (item) => item.kind,
    action: "Submit report",
    empty: "No lost or found reports yet.",
  },
};

function readItems(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function CommunityFeature({ type }) {
  const config = FEATURES[type];

  const [items, setItems] = useState(() => readItems(config.storage));
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState(() =>
    Object.fromEntries(
      config.fields.map((field) => [
        field.name,
        field.options?.[0] || "",
      ])
    )
  );

  useEffect(() => {
    try {
      localStorage.setItem(config.storage, JSON.stringify(items));
    } catch (error) {
      console.error("Unable to save data:", error);
    }
  }, [config.storage, items]);

  // Search, status filter and latest-first sorting
  const visibleItems = useMemo(() => {
    const search = query.trim().toLowerCase();

    return [...items]
      .filter((item) => {
        const matchesSearch =
          !search ||
          config.search.some((key) =>
            String(item[key] || "").toLowerCase().includes(search)
          );

        const matchesStatus =
          statusFilter === "All" || item.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
  }, [items, query, statusFilter, config]);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setNotice("");
  };

  // Form validation
  const validateForm = () => {
    const nextErrors = {};

    config.fields.forEach((field) => {
      const value = String(form[field.name] || "").trim();

      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
    });

    const normalizePhone = (value) => {
      const digits = String(value || "").replace(/\D/g, "");

      return digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits;
    };

    // Validate donor and volunteer phone numbers
    if (type === "donors" || type === "volunteers") {
      const mobile = normalizePhone(form.phone);

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        nextErrors.phone =
          "Enter a valid 10-digit Indian mobile number.";
      }
    }

    // Optional contact: validate only when filled
    if (
      (type === "requests" || type === "lost") &&
      String(form.contact || "").trim()
    ) {
      const contact = String(form.contact).trim();
      const mobile = normalizePhone(contact);

      const isPhone = /^[6-9]\d{9}$/.test(mobile);
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

      if (!isPhone && !isEmail) {
        nextErrors.contact =
          "Enter a valid 10-digit phone number or email address.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Form submission
  const submit = (event) => {
    event.preventDefault();
    setNotice("");

    if (!validateForm()) {
      setNotice("Please correct the highlighted fields.");
      return;
    }

    const entry = {
      ...form,
      id:
        globalThis.crypto?.randomUUID?.() ||
        `${Date.now()}-${Math.random()}`,
      createdAt: new Date().toISOString(),
      status:
        type === "requests"
          ? "Open"
          : type === "lost"
          ? "Active"
          : "Registered",
    };

    setItems((current) => [entry, ...current]);

    setForm(
      Object.fromEntries(
        config.fields.map((field) => [
          field.name,
          field.options?.[0] || "",
        ])
      )
    );

    setErrors({});
    setNotice("Your information has been saved successfully.");
  };

  // Update status
  const updateStatus = (id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "Resolved" } : item
      )
    );
  };

  // Delete with confirmation
  const removeItem = (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      setItems((current) => current.filter((item) => item.id !== id));
    }
  };

  return (
    <section className="community-page">
      <div className="community-hero">
        <span className="community-eyebrow">{config.eyebrow}</span>
        <h1>{config.title}</h1>
        <p>{config.intro}</p>

        <div className="community-stats">
          <div>
            <strong>{items.length}</strong>
            <span>Total entries</span>
          </div>
          <div>
            <strong>{visibleItems.length}</strong>
            <span>Showing</span>
          </div>
        </div>
      </div>

      <div className="community-layout">
        <section className="community-panel">
          <div className="community-panel-heading">
            <div>
              <span className="community-eyebrow">GET INVOLVED</span>
              <h2>{config.action}</h2>
            </div>
          </div>

          <form className="community-form" onSubmit={submit} noValidate>
            {config.fields.map((field) => (
              <label className="community-field" key={field.name}>
                <span>
                  {field.label}
                  {field.required ? " *" : ""}
                </span>

                {field.type === "select" ? (
                  <select
                    value={form[field.name]}
                    required={field.required}
                    aria-invalid={Boolean(errors[field.name])}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    rows="3"
                    required={field.required}
                    value={form[field.name]}
                    aria-invalid={Boolean(errors[field.name])}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  />
                ) : (
                  <input
                    type={
                      field.name === "phone"
                        ? "tel"
                        : field.type || "text"
                    }
                    inputMode={
                      field.name === "phone" ? "numeric" : undefined
                    }
                    maxLength={
                      field.name === "phone" ? 15 : undefined
                    }
                    required={field.required}
                    value={form[field.name]}
                    aria-invalid={Boolean(errors[field.name])}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  />
                )}

                {errors[field.name] && (
                  <small className="community-field-error" role="alert">
                    {errors[field.name]}
                  </small>
                )}
              </label>
            ))}

            <button className="community-primary" type="submit">
              {config.action}
            </button>

            {notice && (
              <p className="community-notice" role="status">
                {notice}
              </p>
            )}
          </form>

          <p className="community-local-note">
            Demo mode: Data is saved only in this browser.
          </p>
        </section>

        <section className="community-panel community-list-panel">
          <div className="community-panel-heading">
            <div>
              <span className="community-eyebrow">COMMUNITY BOARD</span>
              <h2>Recent entries</h2>
            </div>
          </div>

          <label className="community-search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search entries..."
            />
          </label>

          <label className="community-search">
            <span>Filter by status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Open">Open</option>
              <option value="Active">Active</option>
              <option value="Registered">Registered</option>
              <option value="Resolved">Resolved</option>
            </select>
          </label>

          <div className="community-entry-list">
            {visibleItems.length === 0 ? (
              <div className="community-empty">
                <h3>Nothing here yet</h3>
                <p>{config.empty}</p>
              </div>
            ) : (
              visibleItems.map((item) => (
                <article className="community-entry" key={item.id}>
                  <div className="community-entry-top">
                    <div>
                      <h3>{item.name || item.title || item.item}</h3>
                      <p>
                        {item.city ||
                          item.location ||
                          item.skill ||
                          item.category}
                      </p>
                    </div>
                    <span className="community-tag">
                      {config.badge(item)}
                    </span>
                  </div>

                  {item.details && <p>{item.details}</p>}
                  {item.description && <p>{item.description}</p>}

                  <div className="community-entry-bottom">
                    <span className="community-status">{item.status}</span>

                    <div className="community-entry-actions">
                      {(type === "requests" || type === "lost") &&
                        item.status !== "Resolved" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(item.id)}
                          >
                            Mark resolved
                          </button>
                        )}

                      {type === "donors" && (
                        <span>{item.available}</span>
                      )}

                      <button
                        type="button"
                        className="community-delete"
                        onClick={() => removeItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <small>
                    Added:{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : "Previously saved"}
                  </small>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
