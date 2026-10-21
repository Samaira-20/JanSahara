import { useState } from "react";

const resources = [
  {
    icon: "☎️",
    tag: "WOMEN'S HELPLINE",
    title: "Women Helpline — 181",
    description:
      "Contact the women's helpline for assistance, information, and referrals to relevant support services.",
    button: "Call 181",
    link: "tel:181",
  },
  {
    icon: "🚨",
    tag: "EMERGENCY SUPPORT",
    title: "Emergency Assistance — 112",
    description:
      "For immediate danger or an urgent emergency, contact India's emergency response service.",
    button: "Call 112",
    link: "tel:112",
  },
  {
    icon: "⚖️",
    tag: "LEGAL SUPPORT",
    title: "Free Legal Aid",
    description:
      "Explore government legal services and information about eligibility for free legal assistance.",
    button: "Explore Legal Aid",
    link: "https://punjab.nalsa.gov.in/legal-aid/",
  },
  {
    icon: "🛡️",
    tag: "WORKPLACE SAFETY",
    title: "Workplace Harassment Support",
    description:
      "Explore the official SHe-Box portal for information about reporting workplace sexual harassment.",
    button: "Visit SHe-Box",
    link: "https://shebox.wcd.gov.in/",
  },
  {
    icon: "🤝",
    tag: "COMMUNITY SUPPORT",
    title: "Find Nearby Women's Services",
    description:
      "Search for women's support organisations and relevant community services in your area.",
    button: "Explore Nearby Services",
    link: "https://www.google.com/maps/search/women+support+services+near+me/",
  },
  {
    icon: "🏛️",
    tag: "OFFICIAL RESOURCES",
    title: "Ministry of Women & Child Development",
    description:
      "Explore official information about women's welfare programmes, support services, and government initiatives.",
    button: "Visit Ministry Website",
    link: "https://www.wcd.gov.in/",
  },
];

// Women's rights and legal awareness topics
const rights = [
  {
    icon: "🏠",
    title: "Domestic Violence & Protection",
    law: "Protection of Women from Domestic Violence Act, 2005",
    summary:
      "The law provides protections and legal remedies for women facing domestic violence in qualifying domestic relationships. Abuse can include physical, sexual, verbal, emotional, and economic abuse.",
    steps: [
      "If you are in immediate danger, call 112 when safe to do so.",
      "Consider contacting a Protection Officer, a One Stop Centre, or a legal aid service.",
      "Ask a qualified legal professional about protection orders and other remedies that may apply to your situation.",
    ],
    link: "https://wcd.gov.in/women/legislations",
    linkText: "Explore official legislation",
  },
  {
    icon: "💼",
    title: "Workplace Sexual Harassment",
    law: "Sexual Harassment of Women at Workplace Act, 2013 (POSH Act)",
    summary:
      "The POSH Act establishes a framework to prevent and address workplace sexual harassment and provides for complaint mechanisms, including Internal and Local Committees in applicable circumstances.",
    steps: [
      "Keep a record of relevant incidents and communications if it is safe to do so.",
      "Check whether your workplace has an Internal Committee.",
      "Explore the official SHe-Box portal or seek legal advice about the appropriate complaint process.",
    ],
    link: "https://shebox.wcd.gov.in/",
    linkText: "Visit the official SHe-Box portal",
  },
  {
    icon: "🎁",
    title: "Dowry-Related Harassment",
    law: "Dowry Prohibition Act, 1961",
    summary:
      "Indian law prohibits giving or taking dowry as defined by law. Dowry-related demands and associated harassment may also involve other legal provisions, depending on the circumstances.",
    steps: [
      "Seek help from a trusted person or support organisation if you feel unsafe.",
      "Keep relevant messages or documents if it is safe and appropriate.",
      "Contact legal aid or the appropriate authorities to understand your options.",
    ],
    link: "https://wcd.gov.in/women/legislations",
    linkText: "Explore relevant legislation",
  },
  {
    icon: "📱",
    title: "Cyber Harassment & Online Abuse",
    law: "Applicable cybercrime and criminal laws depend on the conduct involved.",
    summary:
      "Online threats, stalking, impersonation, certain forms of image-based abuse, and other online misconduct may be reportable. The applicable law depends on the facts of the situation.",
    steps: [
      "Avoid engaging with threatening accounts if doing so could increase risk.",
      "Preserve relevant messages, account details, and screenshots when safe.",
      "Use official cybercrime reporting services or contact the police when appropriate.",
    ],
    link: "https://cybercrime.gov.in/",
    linkText: "Visit the National Cyber Crime Reporting Portal",
  },
  {
    icon: "💍",
    title: "Marriage & Family Legal Information",
    law: "Applicable marriage and family laws vary by personal circumstances and the legal framework involved.",
    summary:
      "Questions involving marriage, maintenance, separation, residence, and related family matters can depend on the applicable law and individual circumstances. Avoid relying on social media posts as a substitute for legal advice.",
    steps: [
      "Write down your questions and any relevant dates or documents.",
      "Seek advice from a qualified lawyer or legal aid service.",
      "If there is abuse or an immediate safety concern, prioritise safety and appropriate support.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "Explore National Legal Services Authority",
  },
  {
    icon: "⚖️",
    title: "Free Legal Aid",
    law: "Legal Services Authorities Act, 1987",
    summary:
      "Women are among the categories eligible to seek free legal services under Section 12 of the Act, subject to the applicable legal framework. Legal services authorities can explain how to apply and what assistance is available.",
    steps: [
      "Contact your State or District Legal Services Authority.",
      "Explain the type of legal issue for which you need assistance.",
      "Ask about eligibility, documents, and the next steps in the application process.",
    ],
    link: "https://nalsa.gov.in/",
    linkText: "Visit the National Legal Services Authority",
  },
];

// A small starter FAQ while the full AI assistant is being developed
const assistantAnswers = {
  "I need help urgently":
    "If there is immediate danger in India, call 112 if you can do so safely. Women can also contact 181 for support, subject to service availability in their area. If calling is unsafe, consider reaching a trusted person or local support service.",

  "How can I get legal help?":
    "You can explore the National Legal Services Authority website at nalsa.gov.in or contact your State or District Legal Services Authority. Women are a category eligible to seek free legal services under the applicable legal aid framework.",

  "I am facing workplace harassment":
    "You can explore the official SHe-Box portal at shebox.wcd.gov.in. Depending on your workplace and circumstances, an Internal Committee or Local Committee may be relevant. A legal aid service can help you understand the appropriate process.",

  "Someone is harassing me online":
    "If it is safe, preserve relevant messages and account details. You can visit cybercrime.gov.in to explore reporting options. If there are immediate threats to your safety, contact emergency services.",

  "I want to understand my rights":
    "Start with the Explore Your Rights section on this page. Open a topic to read a simple overview, possible next steps, and a link to an official resource. For advice about your specific circumstances, consult a qualified legal professional.",
};

export default function WomenSupport() {
  const [openRight, setOpenRight] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <main className="support-page category-page women-page">

      {/* EXISTING HERO — PRESERVED */}

      <section className="support-hero women-hero">
        <span className="support-eyebrow">
          STRENGTH • DIGNITY • EMPOWERMENT
        </span>

        <h1>
          Your Voice Matters.
          <br />
          <span>Your Safety Matters More. 💗</span>
        </h1>

        <p>
          Every woman deserves respect, safety, equal opportunities, and
          access to support. Find helpful resources, legal guidance, and
          services designed to help you take your next step.
        </p>

        <div className="category-hero-actions">
          <a href="tel:181" className="support-primary-btn">
            ☎ Women Helpline — 181
          </a>

          <a href="tel:112" className="category-secondary-btn">
            Emergency — 112
          </a>
        </div>

        <p className="support-note">
          You deserve to be heard, respected, and supported.
        </p>
      </section>

      <section className="support-content">

        {/* EXISTING RESOURCE CARDS — PRESERVED */}

        <div className="support-section-heading">
          <span>SUPPORT AT EVERY STEP</span>
          <h2>Explore Women's Resources 🌷</h2>
          <p>
            Explore official services, legal information, and nearby
            support options.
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

        {/* NEW SECTION 1: EXPLORE YOUR RIGHTS */}

        <section
          id="women-rights"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>KNOWLEDGE IS POWER</span>
            <h2>Explore Your Rights ⚖️</h2>
            <p>
              Understand important laws in India, explore possible next
              steps, and find reliable sources for further information.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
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
                      ? "1px solid #d7a4c5"
                      : undefined,
                  }}
                >
                  <div className="support-card-icon">
                    {right.icon}
                  </div>

                  <span className="support-card-tag">
                    YOUR RIGHTS
                  </span>

                  <h3>{right.title}</h3>

                  <p>
                    <strong>Relevant law:</strong> {right.law}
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

        {/* NEW SECTION 2: PRACTICAL GUIDANCE */}

        <section style={{ marginTop: "56px" }}>
          <div className="support-section-heading">
            <span>YOUR NEXT STEP</span>
            <h2>Not Sure What to Do? 💗</h2>
            <p>
              You do not need to know every law before asking for help.
              Start with a step that feels safe and manageable.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "18px",
              marginTop: "26px",
            }}
          >
            {[
              {
                icon: "🫶",
                title: "Talk to Someone You Trust",
                text: "If it feels safe, reach out to a trusted person who can listen and help you consider your options.",
              },
              {
                icon: "📂",
                title: "Keep Relevant Information",
                text: "Where safe and appropriate, preserve relevant messages, documents, dates, or other information.",
              },
              {
                icon: "⚖️",
                title: "Ask for Professional Guidance",
                text: "A qualified lawyer or legal aid service can help you understand which laws and options apply to your circumstances.",
              },
              {
                icon: "🛡️",
                title: "Put Safety First",
                text: "You do not have to confront someone or take a step that puts you at greater risk. Seek appropriate help when needed.",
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

        {/* NEW SECTION 3: ASK JANSahara */}

        <section
          id="ask-jansahara"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>HERE TO HELP YOU FIND INFORMATION</span>
            <h2>Ask JanSahara 🤖💗</h2>
            <p>
              Choose a common question to explore helpful information.
              This starter assistant uses prepared answers; it is not yet
              connected to an AI model.
            </p>
          </div>

          <div
            className="support-info-banner"
            style={{ marginTop: "26px" }}
          >
            <div style={{ width: "100%" }}>
              <h3>Hi! How can I help you today? 🌷</h3>

              <p>
                You can start with one of these questions. You do not
                need to share your name, address, phone number, or other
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
                    border: "1px solid rgba(180,130,160,0.25)",
                  }}
                >
                  <h4>💬 Your question</h4>
                  <p>{selectedQuestion}</p>

                  <h4 style={{ marginTop: "18px" }}>
                    🌷 JanSahara's response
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
                Please remember: this starter assistant does not
                understand free-text messages and is not a substitute
                for emergency services, a lawyer, or a trained support
                professional.
              </p>
            </div>
          </div>
        </section>

        {/* EXISTING SAFETY BANNER — PRESERVED */}

        <section className="support-info-banner">
          <div>
            <span className="support-eyebrow">YOU ARE NOT ALONE</span>
            <h2>Your safety comes first.</h2>
            <p>
              If you are in immediate danger in India, call 112. For
              women-related support and referrals, you can contact 181.
              If it is unsafe to call, seek help from a trusted person
              or an appropriate local service when possible.
            </p>
          </div>

          <div className="category-banner-actions">
            <a href="tel:181" className="support-primary-btn">
              Call 181
            </a>

            <a href="tel:112" className="support-emergency-btn">
              Emergency 112
            </a>
          </div>
        </section>

        {/* EXISTING DISCLAIMER — PRESERVED */}

        <p className="support-disclaimer">
          JanSahara helps users discover resources. It does not itself
          provide emergency response or legal representation. Legal
          information is general and may not cover every situation.
          Verify current requirements and service details with the
          relevant official organisation or a qualified professional.
        </p>

      </section>
    </main>
  );
}