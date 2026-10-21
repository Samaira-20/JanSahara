export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h2>
            JanSahara <span>💜</span>
          </h2>

          <p>A little help. A little hope. A safer tomorrow.</p>
        </div>

        <div className="footer-links">
          <button
            type="button"
            onClick={() => navigate("home")}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigate("support")}
          >
            Support
          </button>

          <button
            type="button"
            onClick={() => navigate("nearby")}
          >
            Nearby Help
          </button>

          <button
            type="button"
            onClick={() => navigate("contacts")}
          >
            Trusted Contacts
          </button>

          <button
            type="button"
            onClick={() => navigate("incident")}
          >
            Report an Incident
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} JanSahara
        </span>

        <span>Made with care 💜</span>

        <span>Emergency in India: 112</span>
      </div>
    </footer>
  );
}