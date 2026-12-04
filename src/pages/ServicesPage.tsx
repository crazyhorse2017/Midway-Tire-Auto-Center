import { ArrowRight, Phone, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { business } from "../data/business";
import { serviceCategories } from "../data/services";

export default function ServicesPage() {
  return (
    <main className="page-main">
      <Seo
        title={`Auto Services | ${business.name}`}
        description="Browse the repair and maintenance categories listed by Midway Tire & Auto Center in Rockville, MD. Call to confirm service availability."
        path="/services"
      />
      <div className="site-container page-content">
        <p className="eyebrow">Services</p>
        <h1>Auto service in Rockville</h1>
        <p className="page-lead">
          The services below are listed by the shop. Call to confirm availability for your vehicle and discuss timing.
        </p>
        <div className="service-grid service-grid-full">
          {serviceCategories.map((service) => (
            <article className="service-card" key={service.name}>
              <span className="service-card-icon"><Wrench size={20} /></span>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <Link className="text-link" to="/appointment">Request service <ArrowRight size={15} /></Link>
            </article>
          ))}
        </div>
        <div className="page-callout">
          <div>
            <h2>Not sure which service you need?</h2>
            <p>Call the shop and describe what you’re experiencing.</p>
          </div>
          <a className="button button-primary" href={business.phoneLink}><Phone size={17} /> {business.phone}</a>
        </div>
      </div>
    </main>
  );
}
