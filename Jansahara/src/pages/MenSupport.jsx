import { useState } from "react";

const resources = [
  {
    icon: "🧠",
    tag: "MENTAL WELLBEING",
    title: "Talk About What You're Feeling",
    description:
      "Explore mental-health information and professional support options. Asking for help is a positive step.",
    button: "Explore Mental Wellbeing",
    link: "https://telemanas.mohfw.gov.in/",
  },
  {
    icon: "⚖️",
    tag: "LEGAL INFORMATION",
    title: "Legal Aid & Guidance",
    description:
      "Explore official information about legal services and eligibility for free legal assistance.",
    button: "Explore Legal Aid",
    link: "https://nalsa.gov.in/legal-services/",
  },
  {
    icon: "🤝",
    tag: "COMMUNITY SUPPORT",
    title: "Find Nearby Support",
    description:
      "Search for local community services and support organisations that may be relevant to your needs.",
    button: "Find Nearby Services",
    link: "https://www.google.com/maps/search/community+support+services+near+me/",
  },
  {
    icon: "🏥",
    tag: "HEALTH INFORMATION",
    title: "Health & Wellbeing",
    description:
      "Find reliable public-health information and learn how to seek professional healthcare advice.",
    button: "Explore Health Resources",
    link: "https://www.mohfw.gov.in/",
  },
  {
    icon: "☎️",
    tag: "EMERGENCY SUPPORT",
    title: "Emergency Assistance — 112",
    description:
      "For immediate danger or an urgent emergency in India, contact the national emergency response service.",
    button: "Call 112",
    link: "tel:112",
  },
  {
    icon: "🌱",
    tag: "PERSONAL GROWTH",
    title: "Build Healthy Support Systems",
    description:
      "Explore resources about emotional wellbeing, healthy communication, and seeking support from trusted people.",
    button: "Explore Wellbeing",
    link: "https://telemanas.mohfw.gov.in/",
  },
];

const rights = [
  {
    icon: "🏠",
    title: "Domestic Abuse & Family Concerns",
    law: "The applicable legal protections depend on the circumstances and the people involved.",
    summary:
      "Men can also experience domestic abuse, coercive behaviour, threats, and family difficulties. The legal remedies available depend on the facts and the specific law involved. Not every law applies equally to every gender.",
    steps: [
      "If you are in immediate danger, contact emergency services when safe to do so.",
      "Consider speaking with a qualified lawyer or legal aid service about your circumstances.",
      "If it is safe and appropriate, preserve relevant messages or documents.",
    ],
    link: "https://nalsa.gov.in/legal-services/",
    linkText: "Explore legal services",
  },
  {
    icon: "💼",
    title: "Workplace Harassment & Employment",
    law: "Employment protections depend on the applicable labour laws and workplace circumstances.",
    summary:
      "Workplace bullying, threats, discrimination, and employment disputes may require different complaint routes. The correct process depends on the issue, workplace, and applicable law.",
    steps: [
      "Check your organisation's grievance or complaint policy.",
      "Keep relevant work-related records where lawful and appropriate.",
      "Seek advice from a qualified professional or the relevant labour authority.",
    ],
    link: "https://labour.gov.in/",
    linkText: "Visit the Ministry of Labour & Employment",
  },
  {
    icon: "📱",
    title: "Cybercrime & Online Harassment",
    law: "Applicable cybercrime and criminal laws depend on the conduct involved.",
    summary:
      "Online threats, impersonation, cyberstalking, financial fraud, and other forms of online abuse may be reportable. The appropriate legal route depends on what happened.",
    steps: [
      "Avoid engaging with threatening accounts if doing so could increase risk.",
      "Preserve relevant messages, account details, and screenshots when safe.",
      "Use official reporting channels or contact the police when appropriate.",
    ],
    link: "https://cybercrime.gov.in/",
    linkText: "Visit the National Cyber Crime Reporting Portal",
  },
  {
    icon: "👨‍👧",
    title: "Parenting & Family Legal Information",
    law: "Family law depends on the applicable legal framework and individual circumstances.",
    summary:
      "Questions involving parenting, maintenance, separation, custody, and family disputes can be legally complex. Outcomes depend on the applicable law and the circumstances of the case.",
    steps: [
      "Gather relevant documents and write down your questions.",
      "Seek advice from a qualified family-law professional or legal aid service.",
      "Keep children's safety and wellbeing at the centre of any decisions.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "Explore National Legal Services Authority",
  },
  {
    icon: "⚖️",
    title: "Know Your Legal Rights",
    law: "Constitutional protections and statutory rights depend on the issue involved.",
    summary:
      "Indian law provides various rights and protections. Which provisions apply depends on the legal issue, facts, and relevant legislation. Avoid assuming that every law or remedy applies identically to everyone.",
    steps: [
      "Identify the issue you need help with.",
      "Look for information from official government or legal services websites.",
      "Ask a qualified legal professional to explain how the law applies to your situation.",
    ],
    link: "https://nalsa.gov.in/legal-services/",
    linkText: "Explore official legal services",
  },
  {
    icon: "🆓",
    title: "Free Legal Aid",
    law: "Legal Services Authorities Act, 1987",
    summary:
      "Free legal services are available to eligible categories of people under the applicable legal aid framework. Eligibility is not identical for everyone, so ask the relevant authority about your circumstances.",
    steps: [
      "Contact your State or District Legal Services Authority.",
      "Explain the legal issue for which you need help.",
      "Ask about eligibility, documents, and how to apply.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "Visit the National Legal Services Authority",
  },
];

const assistantAnswers = {
  "I need help urgently":
    "If you are in immediate danger in India, call 112 when it is safe to do so. If calling is unsafe, consider contacting a trusted person or an appropriate local support service.",

  "How can I get legal help?":
    "Visit nalsa.gov.in to explore legal services. Free legal aid is available to eligible categories under the applicable framework. Contact your State or District Legal Services Authority to ask about your eligibility.",

  "I am facing workplace harassment":
    "Check your workplace grievance process and preserve relevant information where safe and appropriate. The applicable complaint route depends on the circumstances. You can explore labour-related information at labour.gov.in or seek qualified legal advice.",

  "Someone is harassing me online":
    "If it is safe, preserve relevant messages and account details. You can visit cybercrime.gov.in to explore reporting options. If there is an immediate threat to your safety, contact emergency services.",

  "I want to understand my rights":
    "Explore the Know Your Legal Rights section on this page. Open a topic to read a general explanation and find official resources. A qualified legal professional can advise you about your particular situation.",

  "I am feeling stressed or overwhelmed":
    "You deserve support. Consider talking with someone you trust or a qualified mental-health professional. India's Tele-MANAS service provides mental-health support information at telemanas.mohfw.gov.in.",
};

export default function MenSupport() {
  const [openRight, setOpenRight] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <main className="support-page category-page men-page">

      {/* EXISTING HERO — PRESERVED */}

      <section className="support-hero men-hero">
        <span className="support-eyebrow">
          WELLBEING • RESPECT • GROWTH
        </span>

        <h1>
          Strength Means
          <br />
          <span>Taking Care of Yourself 💙</span>
        </h1>

        <p>
          Everyone deserves a safe space to ask for help. Explore mental
          wellbeing resources, health information, legal guidance, and
          community support.
        </p>

        <div className="category-hero-actions">
          <a
            href="https://telemanas.mohfw.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="support-primary-btn"
          >
            Explore Mental Health Support
          </a>

          <a href="tel:112" className="category-secondary-btn">
            Emergency — 112
          </a>
        </div>

        <p className="support-note">
          You don't have to figure everything out alone.
        </p>
      </section>

      <section className="support-content">

        {/* EXISTING RESOURCE CARDS — PRESERVED */}

        <div className="support-section-heading">
          <span>SUPPORT WITHOUT JUDGEMENT</span>
          <h2>Explore Men's Resources 🌿</h2>
          <p>
            Your physical health, emotional wellbeing, and personal safety
            all matter.
          </p>
        </div>

        <div className="support-resource-grid">
          {resources.map((resource) => (
            <article
              className="support-resource-card"
              key={resource.title}
            >
              <div className="support-card-icon">
                {resource.icon}
              </div>

              <span className="support-card-tag">
                {resource.tag}
              </span>

              <h3>{resource.title}</h3>

              <p>{resource.description}</p>

              <a
                className="support-card-btn"
                href={resource.link}
                target={
                  resource.link.startsWith("tel:")
                    ? undefined
                    : "_blank"
                }
                rel="noreferrer"
              >
                {resource.button} ↗
              </a>
            </article>
          ))}
        </div>

        {/* NEW: EXPLORE YOUR RIGHTS */}

        <section
          id="men-rights"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>KNOWLEDGE IS POWER</span>
            <h2>Explore Your Rights ⚖️</h2>
            <p>
              Understand legal information, explore possible next steps,
              and find reliable sources for further guidance.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
              marginTop: "28px",
            }}
          >
            {rights.map((right, index) => {
              const isOpen = openRight === index;

              return (
                <article
                  key={right.title}
                  className="support-resource-card"
                  style={{
                    alignSelf: "start",
                    border: isOpen
                      ? "1px solid #a9c5e8"
                      : undefined,
                  }}
                >
                  <div className="support-card-icon">
                    {right.icon}
                  </div>

                  <span className="support-card-tag">
                    RIGHTS & GUIDANCE
                  </span>

                  <h3>{right.title}</h3>

                  <p>
                    <strong>Legal context:</strong> {right.law}
                  </p>

                  <button
                    type="button"
                    className="support-card-btn"
                    style={{
                      width: "100%",
                      border: "none",
                      cursor: "pointer",
                      font: "inherit",
                      textAlign: "center",
                    }}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenRight(isOpen ? null : index)
                    }
                  >
                    {isOpen ? "Show Less ↑" : "Learn More ↓"}
                  </button>

                  {isOpen && (
                    <div style={{ marginTop: "20px" }}>
                      <h4>What should you know?</h4>

                      <p>{right.summary}</p>

                      <h4 style={{ marginTop: "20px" }}>
                        Possible next steps
                      </h4>

                      <ol style={{ paddingLeft: "22px" }}>
                        {right.steps.map((step) => (
                          <li
                            key={step}
                            style={{
                              marginBottom: "10px",
                              lineHeight: 1.7,
                            }}
                          >
                            {step}
                          </li>
                        ))}
                      </ol>

                      <a
                        className="support-card-btn"
                        href={right.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "block",
                          marginTop: "18px",
                          textAlign: "center",
                        }}
                      >
                        {right.linkText} ↗
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* NEW: PRACTICAL SUPPORT */}

        <section style={{ marginTop: "56px" }}>
          <div className="support-section-heading">
            <span>ONE STEP AT A TIME</span>
            <h2>Finding the Right Support 🤝</h2>
            <p>
              You do not need to solve everything alone. Start by
              exploring the option that best fits your situation.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "18px",
              marginTop: "26px",
            }}
          >
            {[
              {
                icon: "🫶",
                title: "Talk to Someone You Trust",
                text: "If it feels safe, speak with someone who will listen without judging you.",
              },
              {
                icon: "📂",
                title: "Keep Relevant Information",
                text: "Where safe and appropriate, preserve relevant messages, dates, and documents.",
              },
              {
                icon: "⚖️",
                title: "Explore Legal Guidance",
                text: "A qualified lawyer or legal aid service can help explain the options available to you.",
              },
              {
                icon: "🌱",
                title: "Look After Your Wellbeing",
                text: "Seeking emotional or professional support is a valid and positive step.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="support-resource-card"
              >
                <div className="support-card-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* NEW: ASK JANSahara */}

        <section
          id="ask-jansahara-men"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>HERE TO HELP YOU FIND INFORMATION</span>
            <h2>Ask JanSahara 🤖💙</h2>
            <p>
              Select a common question to explore helpful information.
              This starter assistant uses prepared answers and is not yet
              connected to an AI model.
            </p>
          </div>

          <div
            className="support-info-banner"
            style={{ marginTop: "26px" }}
          >
            <div style={{ width: "100%" }}>
              <h3>Hi! How can I help you today? 🌿</h3>

              <p>
                Choose a question below to get started. You do not need
                to share your name, address, phone number, or other
                private details.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "20px",
                }}
              >
                {Object.keys(assistantAnswers).map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="support-card-btn"
                    style={{
                      border: "none",
                      cursor: "pointer",
                      font: "inherit",
                    }}
                    onClick={() => {
                      setSelectedQuestion(question);
                      setShowAssistant(true);
                    }}
                  >
                    {question}
                  </button>
                ))}
              </div>

              {showAssistant && selectedQuestion && (
                <div
                  aria-live="polite"
                  style={{
                    marginTop: "24px",
                    padding: "20px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(130,160,190,0.3)",
                  }}
                >
                  <h4>💬 Your question</h4>
                  <p>{selectedQuestion}</p>

                  <h4 style={{ marginTop: "18px" }}>
                    🌿 JanSahara's response
                  </h4>

                  <p style={{ lineHeight: 1.8 }}>
                    {assistantAnswers[selectedQuestion]}
                  </p>

                  <button
                    type="button"
                    className="support-card-btn"
                    style={{
                      marginTop: "12px",
                      border: "none",
                      cursor: "pointer",
                      font: "inherit",
                    }}
                    onClick={() => {
                      setSelectedQuestion("");
                      setShowAssistant(false);
                    }}
                  >
                    Close Answer
                  </button>
                </div>
              )}

              <p style={{ marginTop: "20px", fontSize: "0.9rem" }}>
                This starter assistant provides general information
                only. It does not replace emergency services, a lawyer,
                or a trained support professional.
              </p>
            </div>
          </div>
        </section>

        {/* EXISTING REMINDER — PRESERVED */}

        <section className="support-info-banner">
          <div>
            <span className="support-eyebrow">A REMINDER FOR YOU</span>
            <h2>It's okay to ask for help.</h2>
            <p>
              You can seek support for stress, relationships, health
              concerns, work, or difficult life situations. Choose a
              trusted person or qualified professional when you need help.
            </p>
          </div>

          <a
            href="https://telemanas.mohfw.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="support-primary-btn"
          >
            Explore Support
          </a>
        </section>

        {/* EXISTING DISCLAIMER — PRESERVED */}

        <p className="support-disclaimer">
          These links provide general information and do not replace
          professional medical or legal advice. Legal rights and remedies
          depend on the circumstances and applicable law. Confirm services
          and eligibility with the relevant official organisation.
        </p>

      </section>
    </main>
  );
}