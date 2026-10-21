import { useState } from "react";

const classes = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "College / University",
];

const subjects = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Hindi",
  "Social Studies",
  "Computer Science",
  "Artificial Intelligence",
  "Other",
];

const studentResources = [
  {
    icon: "🛡️",
    tag: "STUDENT SAFETY",
    title: "Bullying & Harassment",
    description:
      "Explore child-protection resources and guidance for bullying, harassment, and student-safety concerns.",
    button: "Explore Safety Resources",
    link: "https://www.ncpcr.gov.in/",
  },
  {
    icon: "🏫",
    tag: "SCHOOL & COLLEGE",
    title: "School Complaints",
    description:
      "Learn about official education resources and possible channels for raising school-related concerns.",
    button: "Explore Official Resources",
    link: "https://www.education.gov.in/",
  },
  {
    icon: "🧠",
    tag: "STUDENT WELLBEING",
    title: "Mental Health Support",
    description:
      "Explore mental-health information and professional support when studies or life feel overwhelming.",
    button: "Explore Tele-MANAS",
    link: "https://telemanas.mohfw.gov.in/",
  },
  {
    icon: "📖",
    tag: "LEARNING RESOURCES",
    title: "Free Learning Materials",
    description:
      "Discover educational content and learning materials for school students.",
    button: "Explore DIKSHA",
    link: "https://diksha.gov.in/",
  },
];

const studentRights = [
  {
    icon: "📚",
    tag: "EDUCATION RIGHTS",
    title: "Right to Education",
    description:
      "India's Right to Education Act establishes a framework for free and compulsory elementary education for children aged 6–14, subject to the Act's provisions.",
    steps: [
      "Explore the education provisions relevant to your situation.",
      "Talk to a trusted adult or teacher if you need help accessing education.",
      "For unresolved issues, ask about the appropriate education department or grievance authority.",
    ],
    link: "https://www.education.gov.in/",
    linkText: "Ministry of Education",
  },
  {
    icon: "🛡️",
    tag: "CHILD PROTECTION",
    title: "Protection & Safety",
    description:
      "India has laws and child-protection systems intended to protect children from abuse and exploitation.",
    steps: [
      "If you feel unsafe, try to reach a trusted adult or appropriate support service.",
      "You do not have to manage a serious safety concern alone.",
      "For immediate danger in India, call 112. Child Helpline 1098 may also be able to help.",
    ],
    link: "https://www.ncpcr.gov.in/",
    linkText: "National Commission for Protection of Child Rights",
  },
  {
    icon: "💻",
    tag: "ONLINE SAFETY",
    title: "Cyberbullying & Online Harassment",
    description:
      "Online threats, harassment, impersonation, and other harmful conduct may be reportable through appropriate channels.",
    steps: [
      "Avoid engaging with threatening or abusive messages.",
      "Where safe, preserve relevant evidence and use the platform's reporting tools.",
      "For cybercrime concerns, consult the official reporting portal or a trusted adult.",
    ],
    link: "https://cybercrime.gov.in/",
    linkText: "National Cyber Crime Reporting Portal",
  },
  {
    icon: "🤝",
    tag: "EQUALITY & DIGNITY",
    title: "Bullying & Discrimination",
    description:
      "Students deserve a safe learning environment. Concerns can be raised through appropriate institutional or official channels.",
    steps: [
      "Write down what happened and when, without adding unnecessary personal details.",
      "Talk to a trusted adult, teacher, counsellor, or designated school authority.",
      "If the first contact does not help, ask about the next appropriate escalation route.",
    ],
    link: "https://www.ncpcr.gov.in/",
    linkText: "Explore Child-Rights Resources",
  },
  {
    icon: "📝",
    tag: "STUDENT GRIEVANCES",
    title: "Raising a School Complaint",
    description:
      "A clear, factual complaint can help the appropriate authority understand a concern.",
    steps: [
      "Describe the issue clearly and stick to what you know.",
      "Avoid sharing unnecessary private information.",
      "Check your institution's official complaint process or consult the relevant authority.",
    ],
    link: "https://www.education.gov.in/",
    linkText: "Official Education Resources",
  },
  {
    icon: "💛",
    tag: "MENTAL WELLBEING",
    title: "Getting Help with Stress",
    description:
      "Academic pressure, friendship difficulties, and school concerns can feel overwhelming. Seeking support is a positive step.",
    steps: [
      "Talk to someone you trust about what is making things difficult.",
      "Ask your school or college whether counselling support is available.",
      "Explore professional support if distress is affecting your daily life.",
    ],
    link: "https://telemanas.mohfw.gov.in/",
    linkText: "Tele-MANAS Mental Health Support",
  },
];

const studentFAQs = [
  {
    question: "Can JanSahara teach me a topic?",
    answer:
      "This form creates a study request that you can copy. It does not automatically generate an AI explanation. You can paste the request into a learning assistant or ask for an explanation directly in ChatGPT.",
  },
  {
    question: "What should I do if someone is bullying me?",
    answer:
      "You deserve to feel safe. If possible, talk to a trusted adult, teacher, counsellor, or appropriate school authority. For online bullying, preserve relevant evidence where safe and use the platform's reporting tools. If you are in immediate danger in India, call 112.",
  },
  {
    question: "How can I report a serious child-safety concern?",
    answer:
      "For immediate danger in India, call 112. Child Helpline 1098 is another resource for children who need care and protection. You can also explore the National Commission for Protection of Child Rights website. Reach a trusted adult where possible.",
  },
  {
    question: "Will my concern draft be sent to my school?",
    answer:
      "No. The concern form saves a draft in this browser only. It does not send anything to your school, the police, or another authority. You must independently choose an appropriate official reporting channel.",
  },
  {
    question: "What if I feel stressed about exams?",
    answer:
      "Break your work into manageable tasks, take reasonable breaks, and talk to someone you trust. You can also explore counselling support through your institution or official mental-health resources such as Tele-MANAS.",
  },
  {
    question: "Is Ask JanSahara a real AI chatbot?",
    answer:
      "This section uses predefined answers to common questions. It is not connected to a live AI service, cannot monitor emergencies, and cannot contact authorities on your behalf.",
  },
];

const quickHelp = [
  {
    icon: "🚨",
    title: "Emergency Services",
    description:
      "If someone is in immediate danger in India, call the emergency number.",
    button: "Call 112",
    link: "tel:112",
  },
  {
    icon: "🧒",
    title: "Child Helpline",
    description:
      "Children who need care and protection can seek assistance through Child Helpline 1098.",
    button: "Call 1098",
    link: "tel:1098",
  },
  {
    icon: "📖",
    title: "Education Information",
    description:
      "Explore government education information, policies, and resources.",
    button: "Visit Education Portal",
    link: "https://www.education.gov.in/",
  },
];

export default function EducationSupport() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [studyRequest, setStudyRequest] = useState("");

  const [schoolLevel, setSchoolLevel] = useState("");
  const [complaintType, setComplaintType] = useState("");
  const [complaintDetails, setComplaintDetails] = useState("");
  const [complaintMessage, setComplaintMessage] = useState("");

  const [expandedRight, setExpandedRight] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [copyMessage, setCopyMessage] = useState("");

  function handleStudySubmit(event) {
    event.preventDefault();

    const prompt = [
      "Help me study this topic step by step.",
      `Class/Level: ${selectedClass}`,
      `Subject: ${selectedSubject}`,
      `Topic: ${topic.trim()}`,
      "Explain in student-friendly language, provide examples, and give practice questions.",
    ].join("\n");

    setStudyRequest(prompt);
    setCopyMessage("");

    try {
      localStorage.setItem("jansahara-study-request", prompt);
    } catch {
      // The request remains available in component state.
    }
  }

  async function handleCopyStudyRequest() {
    try {
      await navigator.clipboard.writeText(studyRequest);
      setCopyMessage("Study request copied! You can now paste it wherever you need.");
    } catch {
      setCopyMessage(
        "Automatic copying is unavailable. Select the text in the box and copy it manually."
      );
    }
  }

  function handleComplaintSubmit(event) {
    event.preventDefault();

    if (!schoolLevel || !complaintType || !complaintDetails.trim()) {
      setComplaintMessage("Please complete all fields before saving.");
      return;
    }

    const report = {
      schoolLevel,
      complaintType,
      complaintDetails: complaintDetails.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const previous = JSON.parse(
        localStorage.getItem("jansahara-student-reports") || "[]"
      );

      if (!Array.isArray(previous)) {
        throw new Error("Invalid saved data");
      }

      localStorage.setItem(
        "jansahara-student-reports",
        JSON.stringify([report, ...previous])
      );

      setComplaintMessage(
        "Draft saved in this browser only. Nothing has been sent to your school or any authority. Anyone with access to this browser profile may be able to see locally saved drafts."
      );
    } catch {
      setComplaintMessage(
        "Your browser could not save the draft. Nothing has been sent to any authority."
      );
    }
  }

  return (
    <main className="support-page education-page">
      {/* HERO */}
      <section className="support-hero education-hero">
        <span className="support-eyebrow">
          LEARN · GROW · STAY SAFE
        </span>

        <h1>
          Your Future Starts
          <br />
          <span>With the Right Support 📚</span>
        </h1>

        <p>
          From understanding difficult subjects to finding help with
          bullying, school concerns, and student wellbeing — every
          student deserves support.
        </p>

        <div className="education-hero-actions">
          <a href="#study-help" className="support-primary-btn">
            📖 Get Study Help
          </a>

          <a href="#student-safety" className="education-outline-btn">
            🛡️ Student Safety
          </a>
        </div>

        <p className="support-note">
          A supportive space for school students and college learners.
        </p>
      </section>

      {/* STUDY HELP */}
      <section className="support-content" id="study-help">
        <div className="support-section-heading">
          <span>YOUR PERSONAL LEARNING SPACE</span>
          <h2>What Do You Need Help With? ✨</h2>
          <p>
            Select your class, choose a subject, and tell us which topic
            you want to understand.
          </p>
        </div>

        <div className="education-form-card">
          <form onSubmit={handleStudySubmit}>
            <div className="education-form-grid">
              <div className="education-field">
                <label htmlFor="student-class">Your Class / Level</label>

                <select
                  id="student-class"
                  value={selectedClass}
                  onChange={(event) => {
                    setSelectedClass(event.target.value);
                    setStudyRequest("");
                    setCopyMessage("");
                  }}
                  required
                >
                  <option value="">Select your class</option>

                  {classes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="education-field">
                <label htmlFor="student-subject">Subject</label>

                <select
                  id="student-subject"
                  value={selectedSubject}
                  onChange={(event) => {
                    setSelectedSubject(event.target.value);
                    setStudyRequest("");
                    setCopyMessage("");
                  }}
                  required
                >
                  <option value="">Select a subject</option>

                  {subjects.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="education-field">
              <label htmlFor="student-topic">
                Which topic is confusing you?
              </label>

              <textarea
                id="student-topic"
                value={topic}
                onChange={(event) => {
                  setTopic(event.target.value);
                  setStudyRequest("");
                  setCopyMessage("");
                }}
                placeholder="Example: Fractions, photosynthesis, Java loops..."
                rows={4}
                maxLength={1000}
                required
              />

              <small>{topic.length}/1000 characters</small>
            </div>

            <button type="submit" className="support-primary-btn">
              Create My Study Request ✨
            </button>
          </form>

          {studyRequest && (
            <div className="education-result" role="status">
              <h3>Your study request is ready! 🎉</h3>

              <p>
                This is a prepared request, not an automatically generated
                AI answer. Copy it to use with a learning assistant.
              </p>

              <textarea
                aria-label="Your prepared study request"
                value={studyRequest}
                readOnly
                rows={5}
              />

              <button
                type="button"
                className="education-outline-btn"
                onClick={handleCopyStudyRequest}
              >
                📋 Copy Study Request
              </button>

              {copyMessage && <p>{copyMessage}</p>}
            </div>
          )}
        </div>
      </section>

      {/* STUDENT SAFETY */}
      <section className="support-content" id="student-safety">
        <div className="support-section-heading">
          <span>YOU DESERVE TO FEEL SAFE</span>
          <h2>Student Safety & Support 🛡️</h2>
          <p>
            Explore resources for harassment, bullying, school grievances,
            learning, and emotional wellbeing.
          </p>
        </div>

        <div className="support-resource-grid">
          {studentResources.map((resource) => (
            <article className="support-resource-card" key={resource.title}>
              <div className="support-card-icon">{resource.icon}</div>
              <span className="support-card-tag">{resource.tag}</span>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>

              <a
                className="support-card-btn"
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {resource.button} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* STUDENT RIGHTS */}
      <section className="support-content education-rights-section">
        <div className="support-section-heading">
          <span>KNOW YOUR RIGHTS</span>
          <h2>Every Student Deserves a Fair Chance ⚖️</h2>
          <p>
            Explore education rights, child protection, online safety,
            and possible ways to seek help.
          </p>
        </div>

        <div className="support-resource-grid">
          {studentRights.map((right, index) => (
            <article className="support-resource-card" key={right.title}>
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
                <div className="education-right-details">
                  <h4>Possible next steps</h4>

                  <ul>
                    {right.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>

                  <a
                    href={right.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {right.linkText} ↗
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="support-disclaimer">
          This section provides general awareness, not legal advice.
          Laws and reporting procedures depend on the circumstances.
          Consult the relevant official authority for guidance.
        </p>
      </section>

      {/* SCHOOL / COLLEGE CONCERN FORM */}
      <section className="support-content">
        <div className="support-section-heading">
          <span>SPEAK UP SAFELY</span>
          <h2>School & College Concern Form 📝</h2>
          <p>
            Prepare a draft to organise your concern before using the
            appropriate official reporting channel.
          </p>
        </div>

        <div className="education-form-card">
          <form onSubmit={handleComplaintSubmit}>
            <div className="education-form-grid">
              <div className="education-field">
                <label htmlFor="school-level">School / College Level</label>

                <select
                  id="school-level"
                  value={schoolLevel}
                  onChange={(event) => {
                    setSchoolLevel(event.target.value);
                    setComplaintMessage("");
                  }}
                  required
                >
                  <option value="">Select level</option>
                  <option value="Primary School">Primary School</option>
                  <option value="Middle School">Middle School</option>
                  <option value="Secondary School">Secondary School</option>
                  <option value="Senior Secondary School">
                    Senior Secondary School
                  </option>
                  <option value="College / University">
                    College / University
                  </option>
                </select>
              </div>

              <div className="education-field">
                <label htmlFor="complaint-type">Type of Concern</label>

                <select
                  id="complaint-type"
                  value={complaintType}
                  onChange={(event) => {
                    setComplaintType(event.target.value);
                    setComplaintMessage("");
                  }}
                  required
                >
                  <option value="">Select a concern</option>
                  <option value="Bullying">Bullying</option>
                  <option value="Harassment">Harassment</option>
                  <option value="Discrimination">Discrimination</option>
                  <option value="Teacher or staff conduct">
                    Teacher or staff conduct
                  </option>
                  <option value="School facilities">School facilities</option>
                  <option value="Academic concern">Academic concern</option>
                  <option value="Other">Other concern</option>
                </select>
              </div>
            </div>

            <div className="education-field">
              <label htmlFor="complaint-details">
                Describe your concern
              </label>

              <textarea
                id="complaint-details"
                value={complaintDetails}
                onChange={(event) => {
                  setComplaintDetails(event.target.value);
                  setComplaintMessage("");
                }}
                placeholder="Describe the issue without including names, addresses, passwords, or unnecessary identifying details."
                rows={5}
                maxLength={2000}
                required
              />

              <small>{complaintDetails.length}/2000 characters</small>
            </div>

            <p className="support-note">
              Privacy reminder: this draft is stored in your browser and
              may be accessible to someone who uses the same browser profile.
              Avoid entering unnecessary sensitive personal information.
            </p>

            <button type="submit" className="support-primary-btn">
              Save Private Draft
            </button>
          </form>

          {complaintMessage && (
            <div className="education-result" role="status">
              <p>{complaintMessage}</p>
            </div>
          )}
        </div>
      </section>

      {/* ASK JANSAHARA FAQ */}
      <section className="support-content education-faq-section">
        <div className="support-section-heading">
          <span>QUESTIONS? WE CAN HELP</span>
          <h2>Ask JanSahara 💬</h2>
          <p>
            Select a question to explore general guidance and possible next
            steps.
          </p>
        </div>

        <div className="education-faq-container">
          {studentFAQs.map((faq, index) => (
            <article className="education-faq-item" key={faq.question}>
              <button
                type="button"
                className="education-faq-question"
                onClick={() =>
                  setSelectedQuestion(selectedQuestion === index ? null : index)
                }
                aria-expanded={selectedQuestion === index}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">
                  {selectedQuestion === index ? "−" : "+"}
                </span>
              </button>

              {selectedQuestion === index && (
                <div className="education-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="support-note">
          These are predefined answers, not a live AI assistant. JanSahara
          cannot monitor emergencies or send complaints on your behalf.
        </p>
      </section>

      {/* QUICK HELP */}
      <section className="support-content">
        <div className="support-section-heading">
          <span>HELP WHEN IT MATTERS</span>
          <h2>Quick Help & Important Resources 📞</h2>
          <p>
            Keep these resources in mind when you or another student needs
            support.
          </p>
        </div>

        <div className="support-resource-grid">
          {quickHelp.map((item) => (
            <article className="support-resource-card" key={item.title}>
              <div className="support-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <a
                className="support-card-btn"
                href={item.link}
                target={item.link.startsWith("tel:") ? undefined : "_blank"}
                rel={
                  item.link.startsWith("tel:")
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {item.button} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL SAFETY BANNER */}
      <section className="support-info-banner">
        <div>
          <span className="support-eyebrow">YOU ARE NOT ALONE</span>
          <h2>Your Safety Matters. Always. 💜</h2>
          <p>
            If you are in immediate danger in India, call 112. Children who
            need care and protection can also try Child Helpline 1098.
            If possible, reach a trusted adult or appropriate support service.
          </p>
        </div>

        <a href="tel:112" className="support-emergency-btn">
          Emergency: 112
        </a>
      </section>

      <p className="support-disclaimer">
        JanSahara provides general information and resource links. It is not
        an emergency response service, legal adviser, school authority, or
        live complaint-submission system. Verify official channels before
        sharing information or taking action.
      </p>
    </main>
  );
}