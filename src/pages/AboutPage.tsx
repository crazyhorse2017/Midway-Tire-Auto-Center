import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { business } from "../data/business";

export default function AboutPage() {
  return (
    <main className="page-main">
      <Seo
        title={`About | ${business.name}`}
        description="Contact and location information for Midway Tire & Auto Center, an auto service business listed in Rockville, Maryland."
        path="/about"
      />
      <div className="site-container page-content">
        <p className="eyebrow">About</p>
        <h1>Midway Tire &amp; Auto Center</h1>
        <p className="page-lead">
          Midway Tire &amp; Auto Center is an auto service business in Rockville, Maryland. The shop lists tire service, repairs, diagnostics, and maintenance. Call to ask about your vehicle and confirm availability.
        </p>
        <section className="about-contact">
          <div>
            <span className="service-card-icon"><MapPin size={20} /></span>
            <h2>Find the shop</h2>
            <p>{business.address}</p>
            <a className="text-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Open directions <ArrowRight size={15} /></a>
          </div>
          <div>
            <span className="service-card-icon"><Phone size={20} /></span>
            <h2>Ask a question</h2>
            <p>Call the team to discuss service options or current business information.</p>
            <a className="text-link" href={business.phoneLink}>{business.phone} <ArrowRight size={15} /></a>
          </div>
        </section>
        <p className="verification-note">
          Staff biographies, certifications, and years in business are not included here because those details have not been independently confirmed for this redesign.
        </p>
        <Link className="button button-primary" to="/contact">Contact details <ArrowRight size={16} /></Link>
      </div>
    </main>
  );
}
