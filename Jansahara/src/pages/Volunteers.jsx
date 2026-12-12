
import { useState, useEffect } from "react";
import "./Volunteers.css";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jansahara_volunteers")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    skill: "",
    availability: "Available",
  });

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "jansahara_volunteers",
      JSON.stringify(volunteers)
    );
  }, [volunteers]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() ||
        !form.city.trim() || !form.skill.trim()) {
      setMessage("Please fill all required fields.");
      return;
    }

    if (!/^(?:\+91[- ]?)?[6-9]\d{9}$/.test(form.phone.trim())) {
      setMessage("Please enter a valid Indian mobile number.");
      return;
    }

    const newVolunteer = {
      ...form,
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString(),
    };

    setVolunteers((previous) => [newVolunteer, ...previous]);

    setForm({
      name: "",
      phone: "",
      city: "",
      skill: "",
      availability: "Available",
    });

    setMessage("Volunteer registered successfully!");
  };

  const deleteVolunteer = (id) => {
    if (window.confirm("Are you sure you want to delete this volunteer?")) {
      setVolunteers((previous) =>
        previous.filter((volunteer) => volunteer.id !== id)
      );
    }
  };

  const filteredVolunteers = volunteers.filter((volunteer) =>
    `${volunteer.name} ${volunteer.city} ${volunteer.skill}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="volunteers-page">
      <div className="volunteers-header">
        <h1>Volunteer Community</h1>
        <p>Join hands to make a difference in someone's life.</p>
      </div>

      <div className="volunteer-stats">
        <div className="volunteer-stat">
          <h2>{volunteers.length}</h2>
          <p>Total Volunteers</p>
        </div>
        <div className="volunteer-stat">
          <h2>{volunteers.filter(v => v.availability === "Available").length}</h2>
          <p>Available Volunteers</p>
        </div>
      </div>

      <div className="volunteer-content">
        <section className="volunteer-form-card">
          <h2>Register as a Volunteer</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Mobile Number</label>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              required
            />

            <label>City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />

            <label>Skills</label>
            <input
              name="skill"
              value={form.skill}
              onChange={handleChange}
              placeholder="Medical, Teaching, Driving..."
              required
            />

            <label>Availability</label>
            <select
              name="availability"
              value={form.availability}
              onChange={handleChange}
            >
              <option>Available</option>
              <option>Not Available</option>
            </select>

            <button type="submit">Register Volunteer</button>

            {message && <p className="volunteer-message">{message}</p>}
          </form>
        </section>

        <section className="volunteer-list-card">
          <h2>Registered Volunteers</h2>

          <input
            className="volunteer-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city or skill..."
          />

          {filteredVolunteers.length === 0 ? (
            <p className="volunteer-empty">No volunteers found.</p>
          ) : (
            filteredVolunteers.map((volunteer) => (
              <div className="volunteer-item" key={volunteer.id}>
                <div>
                  <h3>{volunteer.name}</h3>
                  <p>📍 {volunteer.city}</p>
                  <p>Skills: {volunteer.skill}</p>
                  <p>📞 {volunteer.phone}</p>
                  <p>Registered: {volunteer.date}</p>
                  <span className={
                    volunteer.availability === "Available"
                      ? "volunteer-available"
                      : "volunteer-unavailable"
                  }>
                    {volunteer.availability}
                  </span>
                </div>

                <button
                  className="volunteer-delete"
                  onClick={() => deleteVolunteer(volunteer.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
