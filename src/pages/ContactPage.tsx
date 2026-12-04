import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import Seo from "../components/Seo";
import { business } from "../data/business";

export default function ContactPage() {
  return (
    <main className="page-main">
      <Seo
        title={`Contact & Hours | ${business.name}`}
        description="Contact Midway Tire & Auto Center in Rockville, Maryland. Find the published phone number, email, address, and opening hours."
        path="/contact"
      />
      <div className="site-container page-content">
        <p className="eyebrow">Contact</p>
        <h1>Contact the shop</h1>
        <p className="page-lead">Call or email with questions about your vehicle, service availability, or the information listed below.</p>
        <div className="contact-grid">
          <section className="info-card">
            <Phone className="contact-icon" size={23} />
            <h2>Phone</h2>
            <a href={business.phoneLink}>{business.phone}</a>
          </section>
          <section className="info-card">
            <Mail className="contact-icon" size={23} />
            <h2>Email</h2>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </section>
          <section className="info-card">
            <MapPin className="contact-icon" size={23} />
            <h2>Address</h2>
            <p>{business.address}</p>
            <a href={business.mapsUrl} target="_blank" rel="noreferrer">Directions on Google Maps</a>
          </section>
          <section className="info-card">
            <Clock3 className="contact-icon" size={23} />
            <h2>Hours published online</h2>
            <dl className="hours-list">
              {business.hours.map(({ days, hours }) => (
                <div key={days}><dt>{days}</dt><dd>{hours}</dd></div>
              ))}
            </dl>
          </section>
        </div>
        <p className="verification-note">
          Contact details and hours above reflect the business website at the time of this redesign. The published address format varies across that site; please confirm the correct street address with the business.
        </p>
      </div>
    </main>
  );
}
