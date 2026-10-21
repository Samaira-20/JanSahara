import { useMemo, useState } from "react";

const places = [
  {
    icon: "🚔",
    title: "Police Stations",
    description:
      "Locate police stations and explore available contact details and directions.",
    query: "police stations",
    keywords: ["police", "emergency", "crime", "safety", "station"],
    category: "Safety",
  },
  {
    icon: "🏥",
    title: "Hospitals",
    description:
      "Find hospitals, medical facilities, and healthcare services in your area.",
    query: "hospitals",
    keywords: ["hospital", "doctor", "medical", "health", "emergency"],
    category: "Healthcare",
  },
  {
    icon: "💊",
    title: "Pharmacies",
    description:
      "Search for pharmacies and medical stores near your selected location.",
    query: "pharmacies",
    keywords: ["pharmacy", "medicine", "medical store", "chemist"],
    category: "Healthcare",
  },
  {
    icon: "⚖️",
    title: "Legal Aid",
    description:
      "Explore legal aid offices and organisations offering legal assistance.",
    query: "legal aid services",
    keywords: ["legal", "lawyer", "law", "rights", "advocate"],
    category: "Legal Support",
  },
  {
    icon: "👩",
    title: "Women's Support",
    description:
      "Find women's support organisations, counselling services, and assistance centres.",
    query: "women support services",
    keywords: ["women", "woman", "safety", "counselling", "helpline"],
    category: "Community Support",
  },
  {
    icon: "🧠",
    title: "Mental Health Support",
    description:
      "Explore counselling services and mental-health professionals near you.",
    query: "mental health counselling services",
    keywords: ["mental", "psychologist", "therapy", "counselling", "stress"],
    category: "Healthcare",
  },
  {
    icon: "🧒",
    title: "Child Support Services",
    description:
      "Search for child welfare organisations and support services.",
    query: "child welfare services",
    keywords: ["child", "children", "child welfare", "child protection"],
    category: "Community Support",
  },
  {
    icon: "👵",
    title: "Elderly Care",
    description:
      "Discover elderly care services and senior support organisations.",
    query: "elderly care services",
    keywords: ["elderly", "senior", "old age", "old people", "senior care"],
    category: "Community Support",
  },
  {
    icon: "🎓",
    title: "Educational Support",
    description:
      "Find educational support organisations, learning centres, and student services.",
    query: "educational support centres",
    keywords: ["education", "student", "school", "college", "study", "learning"],
    category: "Education",
  },
  {
    icon: "🤝",
    title: "Community Support",
    description:
      "Explore local community organisations and services that may be able to help.",
    query: "community support organisations",
    keywords: ["community", "ngo", "charity", "volunteer", "social support"],
    category: "Community Support",
  },
];

const categories = [
  "All",
  "Safety",
  "Healthcare",
  "Legal Support",
  "Community Support",
  "Education",
];

export default function NearbyHelp() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Stores the submitted search separately from the input.
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [submittedLocation, setSubmittedLocation] = useState("");

  const filteredPlaces = useMemo(() => {
    const normalizedSearch = submittedSearch.trim().toLowerCase();

    return places.filter((place) => {
      const searchableText = [
        place.title,
        place.description,
        place.category,
        place.query,
        ...place.keywords,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" ||
        searchableText.includes(normalizedSearch);

      const matchesCategory =
        activeCategory === "All" ||
        place.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [submittedSearch, activeCategory]);

  function handleResourceSearch(event) {
    event.preventDefault();

    setSubmittedSearch(search.trim());
    setSubmittedLocation(location.trim());
  }

  function getMapsLink(query) {
    const selectedLocation = submittedLocation || location.trim();

    const searchQuery = selectedLocation
      ? `${query} near ${selectedLocation}`
      : query;

    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      searchQuery
    )}`;
  }

  function resetFilters() {
    setSearch("");
    setLocation("");
    setSubmittedSearch("");
    setSubmittedLocation("");
    setActiveCategory("All");
  }

  const hasActiveFilters =
    submittedSearch !== "" ||
    submittedLocation !== "" ||
    activeCategory !== "All";

  return (
    <main className="page-section nearby-page nearby-help-page">
      <span className="eyebrow">LOCAL RESOURCES</span>

      <h1 className="page-title">Find Nearby Help 📍</h1>

      <p className="page-description">
        The right support can make a difference. Discover useful
        services, explore local resources, and find a place to start.
      </p>

      {/* LOCATION BANNER */}
      <section className="location-banner">
        <span className="nearby-banner-icon" aria-hidden="true">
          🗺️
        </span>

        <div>
          <h3>Find services around you</h3>

          <p>
            Enter your city, area, or PIN code to refine your
            search. Sharing your location is optional.
          </p>
        </div>
      </section>

      {/* SEARCH FORM */}
      <form
        className="nearby-search-form"
        onSubmit={handleResourceSearch}
      >
        <label htmlFor="nearby-location">
          Your city, area, or PIN code

          <input
            id="nearby-location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="e.g. Rajpura, Punjab"
            autoComplete="postal-code"
            maxLength={100}
          />
        </label>

        <label htmlFor="nearby-search">
          Search for a service

          <input
            id="nearby-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Hospitals, legal aid, counselling..."
            maxLength={100}
          />
        </label>

        <button type="submit">
          Search Resources
        </button>
      </form>

      {/* CATEGORY FILTERS */}
      <section className="nearby-filter-section">
        <h2>Explore by category</h2>

        <div className="nearby-filter-list">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`nearby-filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* SEARCH RESULTS */}
      <section aria-labelledby="nearby-results-title">
        <div className="nearby-results-heading">
          <div>
            <h2 id="nearby-results-title">
              Explore Available Resources
            </h2>

            <p aria-live="polite">
              {filteredPlaces.length}{" "}
              {filteredPlaces.length === 1
                ? "resource category"
                : "resource categories"}{" "}
              found
              {submittedSearch ? ` for "${submittedSearch}"` : ""}
            </p>

            {submittedLocation && (
              <p>
                Search location: {submittedLocation}
              </p>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="nearby-reset-btn"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredPlaces.length > 0 ? (
          <div className="nearby-grid">
            {filteredPlaces.map((place) => (
              <article className="nearby-card" key={place.title}>
                <span className="nearby-icon" aria-hidden="true">
                  {place.icon}
                </span>

                <span className="nearby-category-tag">
                  {place.category}
                </span>

                <h2>{place.title}</h2>

                <p>{place.description}</p>

                <a
                  className="primary-button nearby-map-link"
                  href={getMapsLink(place.query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Search for ${place.title} near ${
                    submittedLocation || location || "your area"
                  } on Google Maps`}
                >
                  Find on Google Maps{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="nearby-empty-state">
            <span className="nearby-empty-icon" aria-hidden="true">
              🔎
            </span>

            <h3>No matching resources found</h3>

            <p>
              We couldn't find a matching category in JanSahara's
              current resource directory. Try terms such as
              "hospital", "police", "student", or "legal aid".
              You can also search Google Maps for other services.
            </p>

            <div className="nearby-empty-actions">
              <button
                type="button"
                className="primary-button"
                onClick={resetFilters}
              >
                Show All Resources
              </button>

              <a
                className="primary-button nearby-map-link"
                href={getMapsLink(submittedSearch || search || "help services")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Search Google Maps ↗
              </a>
            </div>
          </div>
        )}
      </section>

      {/* EMERGENCY INFORMATION */}
      <aside className="notice-box nearby-emergency-notice">
        <strong>🆘 Need urgent help?</strong>

        <p>
          If someone is in immediate danger in India, call{" "}
          <a href="tel:112">112</a> for emergency assistance.
        </p>

        <p>
          Google Maps information may be incomplete or outdated.
          Confirm contact details and availability where possible.
          Do not delay emergency assistance to search for a listing.
        </p>
      </aside>

      <p className="nearby-disclaimer">
        JanSahara's built-in directory contains resource categories,
        not a live database of verified local providers. Google Maps
        results are external and are not independently verified by
        JanSahara.
      </p>
    </main>
  );
}