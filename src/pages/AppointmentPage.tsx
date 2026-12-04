import { ArrowLeft, Clock3, Info, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { business } from "../data/business";

export default function AppointmentPage() {
  return (
    <main className="page-main appointment-main">
      <Seo
        title={`Request Service | ${business.name}`}
        description="Open the existing Midway Tire & Auto Center service request form. The shop will follow up to confirm availability."
        path="/appointment"
      />
      <section className="appointment-hero">
        <div className="site-container appointment-hero-inner">
          <Link className="appointment-back-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
          <p className="eyebrow eyebrow-on-dark">Request service</p>
          <h1>Tell us what your vehicle needs.</h1>
          <p className="appointment-hero-copy">
            Share a few details and your preferred time. The shop will follow up to confirm availability.
          </p>
          <a className="button button-outline" href={business.phoneLink}>
            <Phone size={17} /> Call {business.phone}
          </a>
        </div>
      </section>
      <div className="site-container appointment-content">
        <div className="appointment-overview-grid">
          <section className="appointment-info">
            <h2>Request, then confirmation</h2>
            <div className="provider-notice">
              <Info size={19} />
              <p>Submitting this form is a service request, not a confirmed appointment.</p>
            </div>
          </section>
          <section className="appointment-info">
            <h2>Visit or call</h2>
            <a href={business.phoneLink}><Phone size={17} /> {business.phone}</a>
            <a href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={17} /> {business.address}</a>
          </section>
          <section className="appointment-info">
            <h2>Shop hours</h2>
            {business.hours.map((item) => (
              <p className="appointment-hours" key={item.days}>
                <Clock3 size={16} />
                <span><strong>{item.days}</strong>{item.hours}</span>
              </p>
            ))}
          </section>
        </div>

        <section className="booking-form-card" aria-label="Midway Tire service request form">
          <div className="booking-form-heading">
            <div>
              <p className="eyebrow">Service request</p>
              <h2>Vehicle &amp; service details</h2>
              <p>Complete the form below and the shop will follow up with you.</p>
            </div>
            <a className="button button-secondary booking-open-link" href={business.bookingUrl} target="_blank" rel="noreferrer">
              Open in a new tab
            </a>
          </div>
          <iframe
            className="booking-iframe"
            src={business.bookingUrl}
            title="Midway Tire and Auto Center service request form"
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </section>
        <p className="provider-fallback">
          If the form does not display, <a href={business.bookingUrl} target="_blank" rel="noreferrer">open it in a new tab</a> or call <a href={business.phoneLink}>{business.phone}</a>.
        </p>
      </div>
    </main>
  );
}
