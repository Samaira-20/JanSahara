import { useState } from "react";

const elderlyResources = [
  {
    icon: "🏡",
    title: "Old Age Homes",
    description:
      "Explore elderly-care homes and residential support options for senior citizens.",
    button: "Find Old Age Homes",
    link: "https://www.google.com/maps/search/old+age+homes+near+Rajpura+Punjab/",
    tag: "Residential Care",
  },
  {
    icon: "☎️",
    title: "Elderline — 14567",
    description:
      "The national senior-citizen helpline can help with information, guidance, and support.",
    button: "Call 14567",
    link: "tel:14567",
    tag: "Senior Citizen Helpline",
  },
  {
    icon: "⚖️",
    title: "Legal Aid & Protection",
    description:
      "Find information about legal assistance, senior-citizen rights, and available support.",
    button: "Explore Government Helplines",
    link: "https://depwd.gov.in/en/others-helplines/",
    tag: "Rights & Protection",
  },
  {
    icon: "🤝",
    title: "Elderly Care & Community Support",
    description:
      "Search for local organisations that support older adults with care and community services.",
    button: "Find Local Support",
    link: "https://www.google.com/maps/search/elderly+care+services+near+Rajpura+Punjab/",
    tag: "Community Care",
  },
];

const elderlyRights = [
  {
    icon: "⚖️",
    title: "Right to Maintenance and Support",
    tag: "Senior Citizen Rights",
    description:
      "The Maintenance and Welfare of Parents and Senior Citizens Act, 2007 provides a legal framework for the maintenance and welfare of eligible parents and senior citizens.",
    steps: [
      "Learn about the Act and the support available in your state.",
      "Contact your district's designated senior-citizen authority for guidance.",
      "Seek legal assistance to understand your individual circumstances.",
    ],
    link: "https://socialjustice.gov.in/",
    linkText: "Ministry of Social Justice and Empowerment",
  },
  {
    icon: "🏠",
    title: "Property and Housing Concerns",
    tag: "Property Awareness",
    description:
      "Older adults may need guidance about property transfers, ownership disputes, tenancy, or financial arrangements involving family members.",
    steps: [
      "Keep copies of property documents in a secure place.",
      "Understand a document before signing it.",
      "Consult a qualified lawyer or legal-aid service if you feel pressured.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "Explore National Legal Services Authority",
  },
  {
    icon: "💳",
    title: "Protection from Financial Fraud",
    tag: "Financial Safety",
    description:
      "Fraudsters may impersonate bank staff, government officials, or relatives to obtain money or confidential banking information.",
    steps: [
      "Never share an OTP, PIN, password, or banking credentials with callers.",
      "Contact your bank through its official contact details if something seems suspicious.",
      "Report suspected cyber financial fraud promptly.",
    ],
    link: "https://cybercrime.gov.in/",
    linkText: "National Cyber Crime Reporting Portal",
  },
  {
    icon: "🛡️",
    title: "Abuse, Neglect and Personal Safety",
    tag: "Safety & Dignity",
    description:
      "Every older adult deserves dignity and safety. Abuse, threats, neglect, or financial exploitation should be taken seriously.",
    steps: [
      "If it is safe, contact a trusted person or an appropriate support service.",
      "If someone is in immediate danger, call India's emergency number 112.",
      "Ask legal-aid or local authorities about appropriate protection options.",
    ],
    link: "https://www.india.gov.in/directory/helpline",
    linkText: "Official Government Helpline Directory",
  },
  {
    icon: "📄",
    title: "Free Legal Aid",
    tag: "Access to Justice",
    description:
      "Eligible people can seek free legal services through the legal-services authorities. Ask the relevant authority about eligibility and available assistance.",
    steps: [
      "Contact the District Legal Services Authority.",
      "Explain the legal issue without sharing unnecessary sensitive information.",
      "Ask which documents and eligibility requirements apply to your situation.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "National Legal Services Authority",
  },
  {
    icon: "🏥",
    title: "Healthcare and Government Support",
    tag: "Care & Wellbeing",
    description:
      "Government departments and local services may provide information about healthcare, social assistance, and welfare schemes for older adults.",
    steps: [
      "Check eligibility requirements before applying for a scheme.",
      "Use official government portals for current information.",
      "Contact the relevant department if you need help with an application.",
    ],
    link: "https://www.india.gov.in/",
    linkText: "National Portal of India",
  },
];

const elderlyFAQs = [
  {
    question: "How can a senior citizen get help?",
    answer:
      "You can try Elderline at 14567, contact a local senior-citizen support service, or visit the official government helpline directory. If there is immediate danger, call 112. Please check whether the service is available in your area.",
  },
  {
    question: "What if an older person is being neglected or abused?",
    answer:
      "Take the concern seriously. If there is immediate danger, call 112. If it is safe, contact a trusted person, local authorities, or a legal-aid service. The appropriate next step depends on the situation and local services.",
  },
  {
    question: "Can parents seek maintenance from their children?",
    answer:
      "India's Maintenance and Welfare of Parents and Senior Citizens Act, 2007 provides a legal framework for maintenance in eligible cases. Eligibility and procedure depend on the circumstances. Contact the relevant district authority or legal-services authority for guidance.",
  },
  {
    question: "What should I do about a suspicious bank call?",
    answer:
      "Do not share OTPs, PINs, passwords, or banking details. Contact your bank using its official contact information. If you suspect cyber financial fraud, report it promptly through the official cybercrime portal or the appropriate helpline.",
  },
  {
    question: "Where can I find free legal help?",
    answer:
      "Visit the National Legal Services Authority website at nalsa.gov.in or contact your District Legal Services Authority. They can explain eligibility, available legal services, and the next steps for your concern.",
  },
  {
    question: "Is Ask JanSahara a live AI assistant?",
    answer:
      "This version uses predefined answers to common questions. It is not connected to a live AI assistant, does not monitor emergencies, and cannot contact authorities on your behalf.",
  },
];

const elderlyActionCards = [
  {
    icon: "📞",
    title: "Talk to Someone",
    description:
      "Contact Elderline or a trusted person to discuss the support you need.",
    button: "Call Elderline",
    link: "tel:14567",
  },
  {
    icon: "📝",
    title: "Keep Important Documents Safe",
    description:
      "Store essential documents and important contact details somewhere secure and accessible.",
    button: "View Legal Resources",
    link: "https://nalsa.gov.in/",
  },
  {
    icon: "🔐",
    title: "Protect Your Information",
    description:
      "Be careful with unknown callers, unexpected payment requests, OTPs, and banking details.",
    button: "Cyber Safety Help",
    link: "https://cybercrime.gov.in/",
  },
];

export default function ElderlySupport() {
  const [expandedRight, setExpandedRight] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  return (
    <main className="support-page">
      {/* EXISTING HERO SECTION */}
      <section className="support-hero elderly-hero">
        <span className="support-eyebrow">CARE • DIGNITY • RESPECT</span>

        <h1>
          Every Elder Deserves
          <br />
          <span>Love & Care 💜</span>
        </h1>

        <p>
          Growing older should never mean growing lonely. Discover elderly-care
          resources, senior helplines, and support services.
        </p>

        <a className="support-primary-btn" href="tel:14567">
          ☎ Contact Elderline — 14567
        </a>

        <p className="support-note">
          Please confirm availability, eligibility, and services directly with
          each organisation.
        </p>
      </section>

      <section className="support-content">
        {/* EXISTING RESOURCE CARDS */}
        <div className="support-section-heading">
          <span>HELP IS HERE</span>
          <h2>Support for Our Elders</h2>
          <p>
            Find care options, guidance, and community support in one place.
          </p>
        </div>

        <div className="support-resource-grid">
          {elderlyResources.map((resource) => (
            <article className="support-resource-card" key={resource.title}>
              <div className="support-card-icon">{resource.icon}</div>

              <span className="support-card-tag">{resource.tag}</span>

              <h3>{resource.title}</h3>

              <p>{resource.description}</p>

              <a
                className="support-card-btn"
                href={resource.link}
                target={resource.link.startsWith("tel:") ? undefined : "_blank"}
                rel="noreferrer"
              >
                {resource.button} ↗
              </a>
            </article>
          ))}
        </div>

        {/* NEW SECTION: EXPLORE RIGHTS */}
        <section className="support-extra-section elderly-rights-section">
          <div className="support-section-heading">
            <span>KNOW YOUR RIGHTS</span>
            <h2>Every Elder Deserves Protection ⚖️</h2>
            <p>
              Understand important legal protections, financial safety, and
              available support services.
            </p>
          </div>

          <div className="support-resource-grid">
            {elderlyRights.map((right, index) => (
              <article
                className="support-resource-card elderly-rights-card"
                key={right.title}
              >
                <div className="support-card-icon">{right.icon}</div>

                <span className="support-card-tag">{right.tag}</span>

                <h3>{right.title}</h3>

                <p>{right.description}</p>

                <button
                  type="button"
                  className="support-card-btn"
                  onClick={() =>
                    setExpandedRight(expandedRight === index ? null : index)
                  }
                  aria-expanded={expandedRight === index}
                >
                  {expandedRight === index ? "Show Less ↑" : "Learn More ↓"}
                </button>

                {expandedRight === index && (
                  <div className="elderly-right-details">
                    <h4>What you can do</h4>

                    <ul>
                      {right.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>

                    <a
                      href={right.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {right.linkText} ↗
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>

          <p className="support-disclaimer">
            This section provides general awareness, not legal advice. Laws,
            eligibility, and procedures may depend on individual circumstances.
            Verify information with official authorities.
          </p>
        </section>

        {/* NEW SECTION: PRACTICAL ACTIONS */}
        <section className="support-extra-section elderly-actions-section">
          <div className="support-section-heading">
            <span>SMALL STEPS, REAL SUPPORT</span>
            <h2>What Can You Do Today? 💜</h2>
            <p>
              A few simple steps can help you find reliable support and protect
              your wellbeing.
            </p>
          </div>

          <div className="support-resource-grid">
            {elderlyActionCards.map((card) => (
              <article className="support-resource-card" key={card.title}>
                <div className="support-card-icon">{card.icon}</div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>

                <a
                  className="support-card-btn"
                  href={card.link}
                  target={card.link.startsWith("tel:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  {card.button} ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* NEW SECTION: ASK JANS AHARA FAQ */}
        <section className="support-extra-section elderly-faq-section">
          <div className="support-section-heading">
            <span>WE ARE HERE TO HELP</span>
            <h2>Ask JanSahara 💬</h2>
            <p>
              Select a common question to explore helpful information and
              possible next steps.
            </p>
          </div>

          <div className="elderly-faq-container">
            {elderlyFAQs.map((faq, index) => (
              <article className="elderly-faq-item" key={faq.question}>
                <button
                  type="button"
                  className="elderly-faq-question"
                  onClick={() =>
                    setSelectedQuestion(
                      selectedQuestion === index ? null : index
                    )
                  }
                  aria-expanded={selectedQuestion === index}
                >
                  <span>{faq.question}</span>

                  <span aria-hidden="true">
                    {selectedQuestion === index ? "−" : "+"}
                  </span>
                </button>

                {selectedQuestion === index && (
                  <div className="elderly-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>

          <p className="support-note">
            JanSahara's FAQ uses predefined answers. It is not a live AI
            assistant or an emergency monitoring service. Please do not enter
            private information into public forms or share banking credentials.
          </p>
        </section>

        {/* EXISTING EMERGENCY BANNER */}
        <section className="support-info-banner">
          <div>
            <span className="support-eyebrow">A QUICK REMINDER</span>
            <h2>Safety comes first.</h2>
            <p>
              If an older adult is in immediate danger, call India's emergency
              number 112. For senior-citizen support, try Elderline 14567.
              Check service availability in your area.
            </p>
          </div>

          <a href="tel:112" className="support-emergency-btn">
            Emergency: 112
          </a>
        </section>

        <p className="support-disclaimer">
          JanSahara provides resource links, not a live verification or
          placement service. Always verify an organisation before visiting,
          sharing personal information, or making a donation.
        </p>
      </section>
    </main>
  );
}