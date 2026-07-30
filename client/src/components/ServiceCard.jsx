import { Link } from "react-router-dom";

// Formats rupee amount
const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card">
      <div className="service-card-image">
        <img
          src={service.image || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600"}
          alt={service.name}
          loading="lazy"
        />
        <span className="service-card-category">{service.category}</span>
      </div>

      <div className="service-card-body">
        <h3>{service.name}</h3>
        <p>{service.description.slice(0, 100)}...</p>

        <div className="service-card-footer">
          <div>
            <div className="service-price">{formatPrice(service.price)}</div>
            <div className="service-duration">⏱ {service.duration} min</div>
          </div>
          <Link to={`/services/${service._id}`} className="btn btn-primary btn-sm">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
