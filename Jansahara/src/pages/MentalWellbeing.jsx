const resources = [
  {
    icon: "☎️",
    tag: "GOVERNMENT MENTAL HEALTH SUPPORT",
    title: "Tele-MANAS",
    description:
      "Explore India's national tele-mental-health programme for mental-health information, support, and guidance.",
    button: "Explore Tele-MANAS",
    link: "https://telemanas.mohfw.gov.in/",
  },
  {
    icon: "🧑‍⚕️",
    tag: "PROFESSIONAL CARE",
    title: "Find Professional Support",
    description:
      "Learn about mental-health care and explore options for finding qualified professionals who can support your needs.",
    button: "Explore Health Resources",
    link: "https://www.mohfw.gov.in/",
  },
  {
    icon: "💗",
    tag: "UNDERSTAND YOURSELF",
    title: "Your Emotional Wellbeing",
    description:
      "Discover reliable information about emotions, stress, coping strategies, and maintaining mental wellbeing.",
    button: "Explore WHO Resources",
    link: "https://www.who.int/health-topics/mental-health",
  },
  {
    icon: "🎓",
    tag: "STUDENT WELLBEING",
    title: "Support for Students",
    description:
      "Explore learning resources that may help you navigate academic pressure, exam stress, and everyday challenges.",
    button: "Explore Learning Resources",
    link: "https://diksha.gov.in/",
  },
  {
    icon: "🤝",
    tag: "LOCAL SUPPORT",
    title: "Counselling Near You",
    description:
      "Explore nearby counselling services. Check professional qualifications, availability, and fees before booking.",
    button: "Find Nearby Services",
    link: "https://www.google.com/maps/search/mental+health+counselling+near+me/",
  },
  {
    icon: "🚨",
    tag: "EMERGENCY ASSISTANCE",
    title: "Emergency Support",
    description:
      "If someone is in immediate danger in India, contact emergency services for urgent assistance.",
    button: "Emergency Helpline — 112",
    link: "tel:112",
  },
];

const wellbeingTips = [
  {
    icon: "🌿",
    title: "Take a small pause",
    description:
      "Give yourself a moment between tasks. Relax your shoulders, breathe comfortably, and focus on one thing at a time.",
  },
  {
    icon: "💬",
    title: "Talk to someone you trust",
    description:
      "You don't need perfect words to explain how you feel. Sharing a little with a trusted person can be a helpful first step.",
  },
  {
    icon: "🌸",
    title: "Let go of perfection",
    description:
      "You are allowed to learn, make mistakes, and take breaks. Progress doesn't have to look perfect to matter.",
  },
  {
    icon: "🫶",
    title: "Ask for support when needed",
    description:
      "If difficult feelings persist or affect daily life, consider reaching out to a qualified mental-health professional.",
  },
];

const faqs = [
  {
    question: "Is it okay to ask for mental-health support?",
    answer:
      "Absolutely. Everyone experiences difficult moments. Seeking support is a positive step, and you do not need to wait until things feel overwhelming to talk to someone.",
  },
  {
    question: "What can I do when I feel overwhelmed?",
    answer:
      "Try pausing your current task, taking a few comfortable breaths, drinking some water, or speaking with someone you trust. Choose what feels manageable. If the feeling continues, professional support may help.",
  },
  {
    question: "When should I consider professional help?",
    answer:
      "Consider talking to a qualified professional if emotional difficulties persist, interfere with sleep or everyday activities, or feel difficult to manage on your own.",
  },
  {
    question: "Does JanSahara provide therapy?",
    answer:
      "No. JanSahara helps people discover information and support resources. It does not provide therapy, diagnosis, or clinical treatment.",
  },
];

export default function MentalWellbeing() {
  return (
    <main className="support-page category-page mental-page">
      {/* HERO SECTION */}
      <section className="support-hero mental-hero">
        <span className="support-eyebrow">
          PAUSE • BREATHE • REACH OUT
        </span>

        <h1>
          Your Feelings Matter.
          <br />
          <span>So Do You. 💜</span>
        </h1>

        <p>
          You don't have to figure everything out at once. Explore
          trusted information, discover support options, and take
          small steps towards your emotional wellbeing.
        </p>

        <div className="category-hero-actions">
          <a
            href="https://telemanas.mohfw.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="support-primary-btn"
          >
            Explore Tele-MANAS ↗
          </a>

          <a href="tel:112" className="category-secondary-btn">
            Emergency — 112
          </a>
        </div>

        <p className="support-note">
          Asking for help is a strength. You deserve to be heard.
        </p>
      </section>

      <section className="support-content">
        {/* SUPPORT RESOURCES */}
        <div className="support-section-heading">
          <span>SUPPORT THAT STARTS WITH YOU</span>

          <h2>Find the Support You Need 🌱</h2>

          <p>
            Explore reliable information and resources to help you
            understand your feelings and find appropriate support.
          </p>
        </div>

        <div className="support-resource-grid">
          {resources.map((resource) => (
            <article
              className="support-resource-card"
              key={resource.title}
            >
              <div className="support-card-icon" aria-hidden="true">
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
                  resource.link.startsWith("tel:") ? undefined : "_blank"
                }
                rel={
                  resource.link.startsWith("tel:")
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {resource.button}
                {resource.link.startsWith("tel:") ? "" : " ↗"}
              </a>
            </article>
          ))}
        </div>

        {/* WELLBEING TIPS */}
        <section className="mental-tips-section">
          <div className="support-section-heading">
            <span>GENTLE REMINDERS</span>

            <h2>Small Steps, Meaningful Change 🌷</h2>

            <p>
              You don't have to change everything today. Start with
              one small thing that feels right for you.
            </p>
          </div>

          <div className="support-resource-grid">
            {wellbeingTips.map((tip) => (
              <article className="support-resource-card" key={tip.title}>
                <div className="support-card-icon" aria-hidden="true">
                  {tip.icon}
                </div>

                <h3>{tip.title}</h3>

                <p>{tip.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* REASSURANCE BANNER */}
        <section className="support-info-banner">
          <div>
            <span className="support-eyebrow">
              ONE STEP AT A TIME
            </span>

            <h2>You don't have to do it all today.</h2>

            <p>
              Rest when you need to, speak to someone you trust,
              and remember that asking for help is okay. Your
              wellbeing matters, even on difficult days.
            </p>
          </div>

          <a
            href="https://telemanas.mohfw.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="support-primary-btn"
          >
            Explore Support ↗
          </a>
        </section>

        {/* FAQ SECTION */}
        <section className="mental-faq-section">
          <div className="support-section-heading">
            <span>QUESTIONS & ANSWERS</span>

            <h2>A Little Clarity Can Help 💜</h2>

            <p>
              Answers to some common questions about mental wellbeing
              and finding support.
            </p>
          </div>

          <div className="mental-faq-list">
            {faqs.map((faq) => (
              <details className="mental-faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* EMERGENCY NOTICE */}
        <div className="mental-emergency-note">
          <span aria-hidden="true">🆘</span>

          <div>
            <h3>Need urgent help?</h3>

            <p>
              If you or someone else is in immediate danger, seek
              emergency assistance. In India, call 112.
            </p>

            <a href="tel:112" className="support-card-btn">
              Call 112
            </a>
          </div>
        </div>

        <p className="support-disclaimer">
          JanSahara is an informational resource-discovery platform,
          not a therapy or emergency-response service. External
          resources are managed by their respective providers.
          Verify the availability and suitability of services before
          relying on them.
        </p>
      </section>
    </main>
  );
}