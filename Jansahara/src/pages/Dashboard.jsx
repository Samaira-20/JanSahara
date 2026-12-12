
import { useEffect, useState } from "react";

const STORAGE_KEYS = {
  donors: "jansahara_blood_donors",
  volunteers: "jansahara_volunteers",
  requests: "jansahara_help_requests",
  lost: "jansahara_lost_found",
};

function getItems(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    donors: 0,
    volunteers: 0,
    requests: 0,
    lost: 0,
    resolved: 0,
    active: 0,
  });

  const loadStats = () => {
    const donors = getItems(STORAGE_KEYS.donors);
    const volunteers = getItems(STORAGE_KEYS.volunteers);
    const requests = getItems(STORAGE_KEYS.requests);
    const lost = getItems(STORAGE_KEYS.lost);

    const allCases = [...requests, ...lost];

    const resolved = allCases.filter((item) =>
      String(item.status || "").toLowerCase().includes("resolved")
    ).length;

    const active = allCases.length - resolved;

    setStats({
      donors: donors.length,
      volunteers: volunteers.length,
      requests: requests.length,
      lost: lost.length,
      resolved,
      active,
    });
  };

  useEffect(() => {
    loadStats();

    // Refresh when returning to this page
    window.addEventListener("focus", loadStats);

    return () => window.removeEventListener("focus", loadStats);
  }, []);

  const cards = [
    { title: "Blood Donors", value: stats.donors, icon: "🩸" },
    { title: "Volunteers", value: stats.volunteers, icon: "🤝" },
    { title: "Help Requests", value: stats.requests, icon: "🆘" },
    { title: "Lost & Found", value: stats.lost, icon: "🔎" },
    { title: "Resolved Cases", value: stats.resolved, icon: "✅" },
    { title: "Active Cases", value: stats.active, icon: "📋" },
  ];

  return (
    <section className="dashboard-page">
      <h1>JanSahara Dashboard</h1>
      <p>Overview of community support activities.</p>

      <div className="dashboard-grid">
        {cards.map((card) => (
          <article className="dashboard-card" key={card.title}>
            <span className="dashboard-icon">{card.icon}</span>
            <h3>{card.title}</h3>
            <strong>{card.value}</strong>
          </article>
        ))}
      </div>

      <button onClick={loadStats} className="dashboard-refresh">
        Refresh Statistics
      </button>
    </section>
  );
}
