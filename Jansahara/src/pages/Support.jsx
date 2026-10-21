const resources = [
  {
    icon: "🌷",
    title: "Women's Support",
    tag: "SAFETY & EMPOWERMENT",
    description:
      "Explore safety information, support services, and resources to help you understand your options.",
    details: [
      "Emergency assistance in India: 112.",
      "Women Helpline: 181; availability may vary by location.",
      "Consider contacting someone you trust for support.",
    ],
    action: "Explore Women's Support",
    page: "women",
  },
  {
    icon: "🧒",
    title: "Child Support",
    tag: "CARE & PROTECTION",
    description:
      "Discover information about child protection, trusted adults, and services for children who need help.",
    details: [
      "Child Helpline in India: 1098.",
      "Speak with a trusted adult if something makes you feel unsafe.",
      "Call 112 in an immediate emergency.",
    ],
    action: "Explore Child Support",
    page: "children",
  },
  {
    icon: "🧠",
    title: "Mental Wellbeing",
    tag: "EMOTIONAL WELLBEING",
    description:
      "Explore mental-health information and find possible next steps when life feels overwhelming.",
    details: [
      "Talk to someone you feel comfortable with.",
      "Consider seeking support from a qualified professional.",
      "Explore India's Tele-MANAS mental-health programme.",
    ],
    action: "Explore Mental Wellbeing",
    page: "mental",
  },
  {
    icon: "🤝",
    title: "General Support",
    tag: "COMMUNITY & GUIDANCE",
    description:
      "Find practical information and discover community resources that may help you move forward.",
    details: [
      "Identify a trusted person you can reach out to.",
      "Explore local community and support services.",
      "Keep important contact details somewhere accessible.",
    ],
    action: "Find Nearby Help",
    page: "nearby",
  },
];

export default function Support({ navigate }) {
  return (
    <main className="page-section support-overview-page">
      <span className="eyebrow">YOU DESERVE TO BE HEARD</span>

      <h1 className="page-title">
        Support That Starts With You 💜
      </h1>

      <p className="page-description">
        Everyone deserves access to support, information, and guidance.
        Explore the options below and choose the path that feels right
        for your situation.
      </p>

      {/* SUPPORT INTRODUCTION */}
      <div className="support-intro-banner">
        <span className="support-intro-icon" aria-hidden="true">
          💜
        </span>

        <div>
          <h2>Every step towards support matters.</h2>

          <p>
            You don't need to have all the answers right now. Start
            by exploring reliable information, identifying someone
            you trust, or finding a service that fits your needs.
          </p>
        </div>
      </div>

      {/* SUPPORT CATEGORIES */}
      <div className="support-grid">
        {resources.map((resource) => (
          <article className="support-card" key={resource.title}>
            <span className="support-icon" aria-hidden="true">
              {resource.icon}
            </span>

            <span className="support-overview-tag">
              {resource.tag}
            </span>

            <h2>{resource.title}</h2>

            <p>{resource.description}</p>

            <ul>
              {resource.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>

            <button
              type="button"
              className="primary-button"
              onClick={() => navigate(resource.page)}
            >
              {resource.action} ↗
            </button>
          </article>
        ))}
      </div>

      {/* QUICK REMINDER */}
      <section className="support-next-steps">
        <div>
          <span className="eyebrow">YOUR NEXT STEP</span>

          <h2>Not sure where to begin?</h2>

          <p>
            Start with the category that best matches what you are
            looking for. You can also explore nearby hospitals,
            police stations, legal aid, and community services.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("nearby")}
        >
          Explore Nearby Help 📍
        </button>
      </section>

      {/* EMERGENCY INFORMATION */}
      <div className="support-emergency-notice">
        <span aria-hidden="true">🆘</span>

        <div>
          <h3>Need urgent assistance?</h3>

          <p>
            If someone is in immediate danger in India, call
            <a href="tel:112"> 112 </a>
            for emergency assistance.
          </p>
        </div>
      </div>

      {/* DISCLAIMER */}
      <div className="notice-box">
        <strong>Important:</strong> JanSahara provides general
        information and resource links. It does not automatically
        submit complaints, contact authorities, or replace
        professional advice. Helpline availability may vary by
        location. Verify service details through official sources.
      </div>
    </main>
  );
}