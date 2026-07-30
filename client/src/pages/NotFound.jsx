import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <div style={{ fontSize: "6rem", marginBottom: "1rem" }}>404</div>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "2rem",
            marginBottom: "1rem",
            color: "var(--dark-gray)",
          }}
        >
          Page Not Found
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem", fontSize: "1.05rem" }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link to="/" className="btn btn-primary">
            Go to Home
          </Link>
          <Link to="/services" className="btn btn-outline">
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
