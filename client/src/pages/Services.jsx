import { useEffect, useState } from "react";
import API from "../api/axios";
import ServiceCard from "../components/ServiceCard.jsx";
import Loader from "../components/Loader.jsx";

const Services = () => {
  const [services, setServices] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/services")
      .then((res) => {
        const data = res.data.data;
        setServices(data);
        setFiltered(data);
        // Extract unique categories
        const cats = ["All", ...new Set(data.map((s) => s.category))];
        setCategories(cats);
      })
      .catch(() => setError("Failed to load services. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const handleFilter = (cat) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setFiltered(services);
    } else {
      setFiltered(services.filter((s) => s.category === cat));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Our Wellness Services</h1>
          <p>Explore our range of senior-focused mobility and wellness programs</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Category Filter */}
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              marginBottom: "2rem",
              justifyContent: "center",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm ${activeCategory === cat ? "btn-primary" : "btn-outline"}`}
                onClick={() => handleFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading && <Loader />}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && (
            <>
              {filtered.length === 0 ? (
                <div className="empty-state">
                  <div className="icon">🔍</div>
                  <h3>No services found</h3>
                  <p>Try a different category.</p>
                </div>
              ) : (
                <div className="services-grid">
                  {filtered.map((service) => (
                    <ServiceCard key={service._id} service={service} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Services;
