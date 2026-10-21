import { useState } from "react";

const services = [
  {
    icon: "🌷",
    title: "Women's Support",
    description:
      "Explore women's support resources, safety guidance and helplines.",
    destination: "women",
  },
  {
    icon: "👨",
    title: "Men's Support",
    description:
      "Find guidance and resources for men facing difficult situations.",
    destination: "men",
  },
  {
    icon: "🧒",
    title: "Children's Support",
    description:
      "Explore child safety, welfare and support resources.",
    destination: "children",
  },
  {
    icon: "👵",
    title: "Elderly Support",
    description:
      "Find resources for senior citizens and elderly care.",
    destination: "elderly",
  },
  {
    icon: "🎓",
    title: "Student Support",
    description:
      "Explore educational guidance, student resources and learning support.",
    destination: "education",
  },
  {
    icon: "🧠",
    title: "Mental Wellbeing",
    description:
      "Explore emotional wellbeing resources and supportive guidance.",
    destination: "mental",
  },
  {
    icon: "📍",
    title: "Nearby Help",
    description:
      "Search for hospitals, police stations, legal aid and other services.",
    destination: "nearby",
  },
  {
    icon: "📞",
    title: "Trusted Contacts",
    description:
      "Keep important contact numbers accessible on your device.",
    destination: "contacts",
  },
  {
    icon: "📝",
    title: "Report an Incident",
    description:
      "Document an incident, add relevant details and keep personal records.",
    destination: "incident",
  },
  {
    icon: "🤝",
    title: "Personal Support",
    description:
      "Explore support options and guidance for challenging situations.",
    destination: "support",
  },
];

const quickActions = [
  {
    icon: "🆘",
    title: "I Need Help Now",
    description:
      "Find emergency information and immediate support options.",
    destination: "emergency",
  },
  {
    icon: "🤖",
    title: "Ask JanSahara",
    description:
      "Explore guided options to help you decide what to do next.",
    destination: "ask",
  },
  {
    icon: "📝",
    title: "Report an Incident",
    description:
      "Document an incident, add its location and save evidence if safe.",
    destination: "incident",
  },
];

export default function Home({ navigate }) {
  const [showQuickHelp, setShowQuickHelp] = useState(false);

  function handleQuickAction(destination) {
    if (destination === "emergency" || destination === "ask") {
      setShowQuickHelp(true);
      return;
    }

    navigate(destination);
  }

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            ✨ YOUR SAFETY. YOUR VOICE. YOUR SUPPORT.
          </span>

          <h1>
            When life gets difficult,
            <br />
            <span>you don't have to face it alone.</span>
          </h1>

          <p className="hero-description">
            Sometimes, all we need is to know where to turn.
            JanSahara brings helpful resources, trusted contacts
            and guidance together in one welcoming space.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate("support")}
            >
              Explore Support <span>↗</span>
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("nearby")}
            >
              Find Nearby Help
            </button>
          </div>

          <div className="trust-note">
            <span aria-hidden="true">💜</span>
            You deserve support. You deserve to be heard.
          </div>
        </div>

        <div className="hero-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>

          <div className="hero-illustration">
            <img
              src="/jansahara-logo.png"
              alt="JanSahara"
              className="hero-logo-image"
            />

            <div className="illustration-name">JanSahara</div>
            <p>Here for you.</p>
          </div>

          <div className="floating-card float-top">
            <span aria-hidden="true">💗</span>
            <div>
              <strong>You matter.</strong>
              <small>Always remember that.</small>
            </div>
          </div>

          <div className="floating-card float-bottom">
            <span aria-hidden="true">🛡️</span>
            <div>
              <strong>Your safety first</strong>
              <small>Explore available resources.</small>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="services-section">
        <div className="section-heading">
          <span className="eyebrow">HERE WHEN YOU NEED US</span>
          <h2>Where would you like to start?</h2>
          <p>Choose an option to explore your next steps.</p>
        </div>

        <div className="service-grid">
          {quickActions.map((action, index) => (
            <article
              className="service-card"
              key={action.title}
            >
              <div className={`service-icon service-icon-${index}`}>
                {action.icon}
              </div>

              <h3>{action.title}</h3>
              <p>{action.description}</p>

              <button
                type="button"
                className="service-link"
                onClick={() => handleQuickAction(action.destination)}
              >
                Explore options <span>↗</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* QUICK HELP PANEL */}
      {showQuickHelp && (
        <section
          className="welcome-strip"
          aria-labelledby="quick-help-title"
        >
          <div>
            <span className="eyebrow">JANSAHARA QUICK HELP</span>

            <h2 id="quick-help-title">
              What kind of help do you need?
            </h2>

            <p>
              Choose an option below. JanSahara's guided help
              features are informational and do not contact
              emergency services automatically.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="primary-button"
                onClick={() => navigate("nearby")}
              >
                Find Nearby Help
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => navigate("support")}
              >
                Explore Support
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => navigate("incident")}
              >
                Report an Incident
              </button>

              <a
                className="primary-button"
                href="tel:112"
              >
                Call Emergency Services — 112
              </a>
            </div>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={() => setShowQuickHelp(false)}
            aria-label="Close quick help"
          >
            Close ✕
          </button>
        </section>
      )}

      {/* WELCOME STRIP */}
      <section className="welcome-strip">
        <div>
          <span className="eyebrow">A SAFE PLACE TO START</span>

          <h2>
            You don't have to figure everything out alone.
          </h2>

          <p>
            Take one step at a time. Start wherever feels right for you.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("contacts")}
        >
          Manage Trusted Contacts ↗
        </button>
      </section>

      {/* SUPPORT SERVICES */}
      <section className="services-section">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE JANSAHARA</span>

          <h2>Support for every stage of life.</h2>

          <p>
            Explore different support categories and discover
            resources relevant to your situation.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              key={service.title}
            >
              <div
                className={`service-icon service-icon-${index}`}
                aria-hidden="true"
              >
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <button
                type="button"
                className="service-link"
                onClick={() => navigate(service.destination)}
              >
                Explore resources <span>↗</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* HOW JANSAHARA HELPS */}
      <section className="welcome-strip">
        <div>
          <span className="eyebrow">YOUR NEXT STEP MATTERS</span>

          <h2>Small steps can help you find the right support.</h2>

          <p>
            Explore resources, save trusted contacts and keep
            personal notes on your device.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("education")}
        >
          Explore Student Support ↗
        </button>
      </section>

      {/* KINDNESS BANNER */}
      <section className="kindness-banner">
        <span className="kindness-heart" aria-hidden="true">
          ♡
        </span>

        <div>
          <span className="eyebrow">A GENTLE REMINDER</span>

          <h2>Asking for help is a sign of strength.</h2>

          <p>You deserve kindness, dignity and support.</p>
        </div>
      </section>
    </>
  );
}