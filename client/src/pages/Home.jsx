import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import ServiceCard from "../components/ServiceCard.jsx";
import Loader from "../components/Loader.jsx";

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/services")
      .then((res) => setServices(res.data.data.slice(0, 3))) // Show first 3
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ── Hero ────────────────────────────────────── */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">🌿 Senior Wellness Platform</span>
            <h1>
              Move Better. <span>Live Stronger.</span> Age Gracefully.
            </h1>
            <p>
              KineticAge offers personalized physiotherapy, mobility assessment,
              and wellness sessions designed specifically for seniors. Book your
              slot in minutes — no waiting, no hassle.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-accent btn-lg">
                Explore Services
              </Link>
              <Link
                to="/register"
                className="btn btn-lg"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  color: "white",
                  border: "2px solid rgba(255,255,255,0.4)",
                  backdropFilter: "blur(8px)",
                }}
              >
                Get Started Free
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <h3>500+</h3>
                <p>Sessions Completed</p>
              </div>
              <div className="hero-stat">
                <h3>6</h3>
                <p>Specialist Services</p>
              </div>
              <div className="hero-stat">
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────── */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
            <p>Book a wellness session in just 4 simple steps</p>
            <div className="underline"></div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            {[
              { step: "1", icon: "🔍", title: "Browse Services", desc: "Explore our range of senior wellness and mobility programs." },
              { step: "2", icon: "📅", title: "Choose a Slot", desc: "Pick a convenient date and time from available slots." },
              { step: "3", icon: "💳", title: "Pay Securely", desc: "Pay online or choose Cash on Delivery — your choice." },
              { step: "4", icon: "✅", title: "Get Confirmed", desc: "Receive instant booking confirmation and visit us." },
            ].map((item) => (
              <div key={item.step} style={{ textAlign: "center", padding: "1.5rem" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    background: "var(--primary)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem",
                    fontSize: "1.8rem",
                  }}
                >
                  {item.icon}
                </div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                  {item.title}
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Services ────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Tailored wellness programs for senior health and mobility</p>
            <div className="underline"></div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="services-grid">
                {services.map((s) => (
                  <ServiceCard key={s._id} service={s} />
                ))}
              </div>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <Link to="/services" className="btn btn-primary btn-lg">
                  View All Services
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--primary-dark), var(--primary))",
          padding: "4rem 0",
          color: "white",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", marginBottom: "1rem" }}>
            Ready to Start Your Wellness Journey?
          </h2>
          <p style={{ opacity: 0.9, fontSize: "1.05rem", marginBottom: "2rem" }}>
            Join hundreds of seniors who have improved their mobility and quality of life with KineticAge.
          </p>
          <Link to="/services" className="btn btn-accent btn-lg">
            Book Your First Session
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
