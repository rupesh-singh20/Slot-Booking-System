import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader.jsx";

const formatPrice = (p) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(p);

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/services/${id}`)
      .then((res) => setService(res.data.data))
      .catch(() => setError("Service not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader fullPage />;

  if (error)
    return (
      <div className="container section">
        <div className="alert alert-error">{error}</div>
      </div>
    );

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
            {service.category}
          </span>
          <h1>{service.name}</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              alignItems: "start",
            }}
          >
            {/* Image */}
            <div>
              <img
                src={service.image || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800"}
                alt={service.name}
                style={{
                  width: "100%",
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "var(--shadow-lg)",
                  maxHeight: 400,
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Details */}
            <div>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  color: "var(--text)",
                  marginBottom: "2rem",
                }}
              >
                {service.description}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                {[
                  { label: "⏱ Duration", value: `${service.duration} minutes` },
                  { label: "💰 Price", value: formatPrice(service.price) },
                  { label: "📂 Category", value: service.category },
                  { label: "✅ Status", value: service.isActive ? "Available" : "Not Available" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      background: "var(--off-white)",
                      padding: "1rem",
                      borderRadius: "var(--radius-md)",
                    }}
                  >
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>
                      {item.label}
                    </div>
                    <div style={{ fontWeight: 700, color: "var(--dark-gray)" }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <button
                className="btn btn-primary btn-lg btn-block"
                onClick={() => navigate(`/book/${service._id}/slots`)}
              >
                Book This Session →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetails;
