
import { useState, useEffect, useCallback } from "react";

const STORAGE_KEYS = {
  donors: "jansahara_blood_donors",
  volunteers: "jansahara_volunteers",
  requests: "jansahara_help_requests",
  lost: "jansahara_lost_found",
};

const readData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

export default function Dashboard() {
  const [stats, setStats] = useState({
    donors: 0,
    volunteers: 0,
    requests: 0,
    lost: 0,
    resolved: 0,
    active: 0,
  });

  const [lastUpdated, setLastUpdated] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const refreshStatistics = useCallback(() => {
    const donors = readData(STORAGE_KEYS.donors);
    const volunteers = readData(STORAGE_KEYS.volunteers);
    const requests = readData(STORAGE_KEYS.requests);
    const lost = readData(STORAGE_KEYS.lost);

    const allRecords = [
      ...donors,
      ...volunteers,
      ...requests,
      ...lost,
    ];

    const resolved = allRecords.filter(
      (item) =>
        String(item.status || "").toLowerCase() === "resolved"
    ).length;

    const active = allRecords.length - resolved;

    setStats({
      donors: donors.length,
      volunteers: volunteers.length,
      requests: requests.length,
      lost: lost.length,
      resolved,
      active,
    });

    setLastUpdated(new Date().toLocaleTimeString());
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    refreshStatistics();
    setRefreshing(false);
  };

  useEffect(() => {
    refreshStatistics();

    const handleStorageChange = (event) => {
      if (
        event.key === null ||
        Object.values(STORAGE_KEYS).includes(event.key)
      ) {
        refreshStatistics();
      }
    };

    const handleFocus = () => refreshStatistics();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [refreshStatistics]);

  const cards = [
    {
      title: "Blood Donors",
      value: stats.donors,
      icon: "🩸",
    },
    {
      title: "Volunteers",
      value: stats.volunteers,
      icon: "🤝",
    },
    {
      title: "Help Requests",
      value: stats.requests,
      icon: "🆘",
    },
    {
      title: "Lost & Found",
      value: stats.lost,
      icon: "🔍",
    },
    {
      title: "Resolved Cases",
      value: stats.resolved,
      icon: "✅",
    },
    {
      title: "Active Cases",
      value: stats.active,
      icon: "📋",
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>JanSahara activity overview</p>
          <small>
            Last updated: {lastUpdated || "Loading..."}
          </small>
        </div>

        <button
          className="dashboard-refresh-btn"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? "Refreshing..." : "↻ Refresh Statistics"}
        </button>
      </div>

      <div className="dashboard-grid">
        {cards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <div className="dashboard-card-icon">{card.icon}</div>
            <div>
              <h2>{card.value}</h2>
              <p>{card.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
