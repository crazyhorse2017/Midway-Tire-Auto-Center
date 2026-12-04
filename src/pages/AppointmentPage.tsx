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
      <div className="site-container page-content appointment-content">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
        <p className="eyebrow">Request service</p>
        <h1>Send a service request</h1>
        <p className="page-lead">
          Tell the shop about your vehicle and what it needs. You can include the problem, preferred date, and preferred time below.
        </p>
        <div className="appointment-layout">
          <aside className="appointment-sidebar" aria-label="Shop service information">
            <section className="appointment-info">
              <h2>Before you submit</h2>
              <div className="provider-notice">
                <Info size={19} />
                <p>
                  Submitting a request does not confirm an appointment; the shop must follow up about availability.
                </p>
              </div>
            </section>
            <section className="appointment-info">
              <h2>Shop information</h2>
              <a href={business.phoneLink}><Phone size={17} /> {business.phone}</a>
              <a href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={17} /> {business.address}</a>
            </section>
            <section className="appointment-info">
              <h2>Hours</h2>
              {business.hours.map((item) => (
                <p className="appointment-hours" key={item.days}>
                  <Clock3 size={16} />
                  <span><strong>{item.days}</strong>{item.hours}</span>
                </p>
              ))}
            </section>
          </aside>

          <section className="booking-form-card" aria-label="Midway Tire service request form">
            <div className="booking-form-heading">
              <div>
                <p className="eyebrow">Secure request</p>
                <h2>Vehicle &amp; service details</h2>
              </div>
              <a className="booking-open-link" href={business.bookingUrl} target="_blank" rel="noreferrer">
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
        </div>
        <p className="provider-fallback">
          If the form does not display, <a href={business.bookingUrl} target="_blank" rel="noreferrer">open it in a new tab</a> or call <a href={business.phoneLink}>{business.phone}</a>.
        </p>
      </div>
    </main>
  );
}
