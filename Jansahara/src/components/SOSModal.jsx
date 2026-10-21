export default function SOSModal({ show, close }) {
  if (!show) return null;

  const emergencyOptions = [
    {
      title: "Emergency Services",
      number: "112",
      description: "For immediate emergencies in India.",
      color: "red",
    },
    {
      title: "Women's Helpline",
      number: "181",
      description: "Women's support and assistance.",
      color: "purple",
    },
    {
      title: "Child Helpline",
      number: "1098",
      description: "Support for children in need of assistance.",
      color: "green",
    },
  ];

  return (
    <div
      className="sos-overlay"
      onClick={close}
      role="presentation"
    >
      <section
        className="sos-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sos-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="sos-close"
          type="button"
          onClick={close}
          aria-label="Close emergency dialog"
        >
          ×
        </button>

        <div className="sos-modal-icon">🆘</div>

        <span className="sos-eyebrow">
          JANSAHARA · EMERGENCY SUPPORT
        </span>

        <h2 id="sos-title">Need help right now?</h2>

        <p className="sos-description">
          Choose an appropriate helpline below. If you are in
          immediate danger in India, call 112.
        </p>

        <div className="sos-options">
          {emergencyOptions.map((option) => (
            <article
              className={`sos-option sos-${option.color}`}
              key={option.number}
            >
              <div className="sos-option-info">
                <h3>{option.title}</h3>

                <p>{option.description}</p>

                <strong>{option.number}</strong>
              </div>

              <a
                className="sos-call-button"
                href={`tel:${option.number}`}
                onClick={close}
              >
                Call {option.number}
              </a>
            </article>
          ))}
        </div>

        <p className="sos-footer-note">
          Calls may require a compatible phone or calling app.
          This website does not automatically alert emergency services.
        </p>

        <button
          className="sos-cancel-button"
          type="button"
          onClick={close}
        >
          Close
        </button>
      </section>
    </div>
  );
}