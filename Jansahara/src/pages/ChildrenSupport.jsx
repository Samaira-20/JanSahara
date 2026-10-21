import { useState } from "react";

const childrenResources = [
  {
    icon: "🧸",
    title: "Child Helpline — 1098",
    description:
      "Contact the national child helpline for children who need care, protection, or assistance.",
    button: "Call 1098",
    link: "tel:1098",
    tag: "Child Protection",
  },
  {
    icon: "🏠",
    title: "Child Care & Protection",
    description:
      "Learn about government-supported child-care institutions and protection services.",
    button: "Explore Official Resources",
    link: "https://www.wcd.gov.in/",
    tag: "Government Support",
  },
  {
    icon: "💛",
    title: "SOS Children's Villages India",
    description:
      "Explore the work of an organisation supporting children and families, including its child-care programmes.",
    button: "Visit Official Website",
    link: "https://www.soschildrensvillages.in/",
    tag: "Child Welfare Organisation",
  },
  {
    icon: "📍",
    title: "Find Child Support Organisations",
    description:
      "Search for child-welfare organisations and community support services in your area.",
    button: "Explore Nearby Organisations",
    link: "https://www.google.com/maps/search/child+welfare+organisations+near+Rajpura+Punjab/",
    tag: "Local Resources",
  },
];

const childrenRights = [
  {
    icon: "🛡️",
    title: "Protection from Sexual Abuse",
    law: "Protection of Children from Sexual Offences (POCSO) Act, 2012",
    summary:
      "The POCSO Act provides a legal framework to protect children from sexual offences. It includes procedures for reporting and handling cases involving children.",
    steps: [
      "If someone makes you feel unsafe, you can tell a trusted adult.",
      "You can seek help from a teacher, parent, child-protection professional, or appropriate authority.",
      "You do not need to handle an unsafe situation alone.",
    ],
    link: "https://www.indiacode.nic.in/",
    linkText: "Explore official Indian legislation",
  },
  {
    icon: "🎒",
    title: "The Right to Education",
    law: "Right of Children to Free and Compulsory Education Act, 2009",
    summary:
      "The Right to Education framework provides for free and compulsory elementary education for children aged 6–14, subject to the Act's provisions.",
    steps: [
      "Speak with a parent, guardian, or trusted teacher about education-related concerns.",
      "Ask your school about its grievance process.",
      "Seek guidance from the relevant education authority if the issue remains unresolved.",
    ],
    link: "https://www.education.gov.in/",
    linkText: "Visit the Ministry of Education",
  },
  {
    icon: "💍",
    title: "Protection from Child Marriage",
    law: "Prohibition of Child Marriage Act, 2006",
    summary:
      "Indian law addresses child marriage and provides legal protections and remedies. The legal position and available action can depend on the circumstances.",
    steps: [
      "If someone is pressuring you to marry before you are legally eligible, tell a trusted adult or child-protection professional.",
      "Contact Child Helpline 1098 or an appropriate authority for guidance.",
      "If you face immediate danger, call 112 when it is safe to do so.",
    ],
    link: "https://www.indiacode.nic.in/",
    linkText: "Explore official Indian legislation",
  },
  {
    icon: "🚫",
    title: "Bullying & Harassment",
    law: "The applicable school policies and laws depend on the situation.",
    summary:
      "Bullying, threats, intimidation, and repeated harassment should be taken seriously. Children deserve support and should not be blamed for asking for help.",
    steps: [
      "Talk to a trusted adult, teacher, counsellor, or guardian.",
      "If it is safe, write down what happened and when.",
      "Ask the school or an appropriate authority about the available complaint process.",
    ],
    link: "https://www.ncpcr.gov.in/",
    linkText: "Visit the National Commission for Protection of Child Rights",
  },
  {
    icon: "📱",
    title: "Online Safety & Cyberbullying",
    law: "Applicable cybercrime and child-protection laws depend on the circumstances.",
    summary:
      "Online threats, bullying, impersonation, coercion, and inappropriate requests can be serious. Children can seek help without trying to solve the problem alone.",
    steps: [
      "Do not share passwords, home addresses, or private information with strangers.",
      "Tell a trusted adult if someone threatens, pressures, or frightens you online.",
      "You can explore official reporting options with an adult you trust.",
    ],
    link: "https://cybercrime.gov.in/",
    linkText: "Visit the National Cyber Crime Reporting Portal",
  },
  {
    icon: "🤝",
    title: "Child Protection & Legal Help",
    law: "The Juvenile Justice (Care and Protection of Children) Act, 2015",
    summary:
      "The Juvenile Justice framework addresses care, protection, rehabilitation, and related matters involving children in need of care and protection, among other provisions.",
    steps: [
      "Contact Child Helpline 1098 if a child needs care or protection.",
      "Speak with an appropriate child-protection authority about the situation.",
      "Do not attempt to arrange a child's placement or care independently; use authorised procedures.",
    ],
    link: "https://www.wcd.gov.in/",
    linkText: "Visit the Ministry of Women & Child Development",
  },
];

const childAssistantAnswers = {
  "I do not feel safe":
    "Your safety matters. If you can, move towards a safe place and tell a trusted adult, such as a parent, teacher, school counsellor, or another responsible adult. You can contact Child Helpline 1098 in India. If there is immediate danger, call 112 when safe to do so.",

  "Someone is bullying me":
    "You do not deserve to be bullied. Consider telling a trusted adult or teacher what is happening. If it is safe, keep a record of relevant incidents. You do not have to handle this alone.",

  "Someone is troubling me online":
    "Do not share private information or passwords. If someone is threatening or pressuring you, tell a trusted adult. You can explore cybercrime reporting options together at cybercrime.gov.in.",

  "I need help with school":
    "Consider talking with a parent, guardian, trusted teacher, or school counsellor. You can explore education-related information through the Ministry of Education at education.gov.in.",

  "I want to know my rights":
    "Explore the rights cards on this page. They explain some important child-protection and education laws in India. A trusted adult or child-protection professional can help you find guidance for your situation.",

  "I am worried about something":
    "It is okay to ask for help. You can talk to a trusted adult or contact Child Helpline 1098 in India. You do not need to share private details with this website to deserve help.",
};

export default function ChildrenSupport() {
  const [openRight, setOpenRight] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState("");

  return (
    <main className="support-page">

      {/* EXISTING HERO — PRESERVED */}

      <section className="support-hero children-hero">
        <span className="support-eyebrow">
          PROTECTION • EDUCATION • HOPE
        </span>

        <h1>
          Every Child Deserves
          <br />
          <span>A Brighter Tomorrow 🌈</span>
        </h1>

        <p>
          Every child deserves safety, education, care, and the opportunity to
          grow. Discover child-protection resources and organisations working
          towards a better future.
        </p>

        <a className="support-primary-btn" href="tel:1098">
          ☎ Child Helpline — 1098
        </a>

        <p className="support-note">
          If a child may be unsafe or needs protection, contact the appropriate
          child-protection service.
        </p>
      </section>

      <section className="support-content">

        {/* EXISTING RESOURCE CARDS — PRESERVED */}

        <div className="support-section-heading">
          <span>EVERY CHILD MATTERS</span>
          <h2>Explore Children's Support</h2>
          <p>
            Find official resources, child-welfare organisations, and nearby
            support options.
          </p>
        </div>

        <div className="support-resource-grid">
          {childrenResources.map((resource) => (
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

        {/* NEW SECTION 1: EXPLORE CHILDREN'S RIGHTS */}

        <section
          id="children-rights"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>KNOWLEDGE • SAFETY • EMPOWERMENT</span>
            <h2>Explore Your Rights ⚖️</h2>
            <p>
              Learn about important Indian laws that protect children,
              understand possible next steps, and discover official resources.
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
            {childrenRights.map((right, index) => {
              const isOpen = openRight === index;

              return (
                <article
                  className="support-resource-card"
                  key={right.title}
                  style={{
                    alignSelf: "start",
                    border: isOpen
                      ? "1px solid #a8d6bf"
                      : undefined,
                  }}
                >
                  <div className="support-card-icon">
                    {right.icon}
                  </div>

                  <span className="support-card-tag">
                    CHILDREN'S RIGHTS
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

        {/* NEW SECTION 2: SAFE STEPS */}

        <section style={{ marginTop: "56px" }}>
          <div className="support-section-heading">
            <span>YOU DESERVE SUPPORT</span>
            <h2>What Can You Do? 🫶</h2>
            <p>
              If something worries you, you can ask for help from a safe,
              trusted adult. You do not need to solve everything alone.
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
                icon: "🧑‍🏫",
                title: "Talk to a Trusted Adult",
                text: "Speak to a safe adult, teacher, school counsellor, or another responsible person who can help.",
              },
              {
                icon: "🛡️",
                title: "Put Safety First",
                text: "If something feels unsafe, move towards a safer place and seek help from a trusted adult or appropriate service.",
              },
              {
                icon: "📚",
                title: "Learn About Your Rights",
                text: "Explore the rights cards and official resources on this page to understand where to get help.",
              },
              {
                icon: "☎️",
                title: "Reach Out for Help",
                text: "In India, Child Helpline 1098 can help children who need care or protection. Call 112 in an immediate emergency.",
              },
            ].map((item) => (
              <article
                className="support-resource-card"
                key={item.title}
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
          id="ask-jansahara-children"
          style={{
            marginTop: "56px",
            scrollMarginTop: "30px",
          }}
        >
          <div className="support-section-heading">
            <span>A FRIENDLY PLACE TO START</span>
            <h2>Ask JanSahara 🤖🌈</h2>
            <p>
              Choose a question to explore some helpful information.
              This starter assistant uses prepared answers and is not yet
              connected to an AI model.
            </p>
          </div>

          <div
            className="support-info-banner"
            style={{ marginTop: "26px" }}
          >
            <div style={{ width: "100%" }}>
              <h3>Hi there! How can I help? 🧸</h3>

              <p>
                Pick a question below. You do not need to enter your name,
                address, school, phone number, password, or private details.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "20px",
                }}
              >
                {Object.keys(childAssistantAnswers).map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="support-card-btn"
                    style={{
                      border: "none",
                      cursor: "pointer",
                      font: "inherit",
                    }}
                    onClick={() => setSelectedQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>

              {selectedQuestion && (
                <div
                  aria-live="polite"
                  style={{
                    marginTop: "24px",
                    padding: "20px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(130,180,150,0.3)",
                  }}
                >
                  <h4>💬 Your question</h4>

                  <p>{selectedQuestion}</p>

                  <h4 style={{ marginTop: "18px" }}>
                    🌈 JanSahara's response
                  </h4>

                  <p style={{ lineHeight: 1.8 }}>
                    {childAssistantAnswers[selectedQuestion]}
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
                    onClick={() => setSelectedQuestion("")}
                  >
                    Close Answer
                  </button>
                </div>
              )}

              <p style={{ marginTop: "20px", fontSize: "0.9rem" }}>
                This assistant provides general information only. It does
                not contact emergency services or monitor conversations.
                If you are unsafe, contact a trusted adult or appropriate
                child-protection service.
              </p>
            </div>
          </div>
        </section>

        {/* EXISTING EMERGENCY BANNER — PRESERVED */}

        <section className="support-info-banner">
          <div>
            <span className="support-eyebrow">NEED HELP RIGHT NOW?</span>
            <h2>A child's safety matters.</h2>
            <p>
              Child Helpline 1098 is integrated with India's emergency response
              system. If there is immediate danger, call 112.
            </p>
          </div>

          <div className="support-banner-actions">
            <a href="tel:1098" className="support-emergency-btn">
              Child Helpline: 1098
            </a>

            <a href="tel:112" className="support-secondary-btn">
              Emergency: 112
            </a>
          </div>
        </section>

        {/* EXISTING DISCLAIMER — PRESERVED */}

        <p className="support-disclaimer">
          Child-care placements, adoption, and access to children must follow
          authorised procedures. Contact official child-protection authorities
          rather than attempting to arrange care independently. Verify every
          organisation before donating or sharing information. Legal
          information on this page is general and does not replace advice
          from an appropriate professional.
        </p>

      </section>
    </main>
  );
}