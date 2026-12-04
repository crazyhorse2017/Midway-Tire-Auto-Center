import { ArrowRight, CalendarDays, CarFront, Clock3, Phone, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import FeaturedGoogleReviews from "../components/FeaturedGoogleReviews";
import Reveal from "../components/Reveal";
import { business, publishedPromotions } from "../data/business";
import { serviceCategories } from "../data/services";

const faqs = [
  {
    question: "Do you accept walk-ins?",
    answer:
      "The current business website says walk-ins are accepted for quick services and recommends appointments to reduce wait time. Call to ask about availability.",
  },
  {
    question: "How do I request service?",
    answer:
      "Use the Schedule service button to open the shop’s existing service-request form. The shop will need to confirm availability; submitting the form is not a confirmed appointment.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "The current service form states cash or credit/debit cards and no checks. Contact the shop to confirm its current payment policy.",
  },
];

export default function HomePage() {
  return (
    <>
      <Seo
        title={`${business.name} | Rockville, Maryland`}
        description="Find auto repair and tire service information for Midway Tire & Auto Center in Rockville, Maryland. Call the shop or request service through its existing form."
        path="/"
      />
      <main>
        <section className="home-hero">
          <div className="hero-decoration" aria-hidden="true" />
          <div className="site-container hero-content">
            <p className="eyebrow eyebrow-on-dark">Auto repair &amp; tires · Rockville, MD</p>
            <h1>Tires and auto service,<br /><span>right here in Rockville.</span></h1>
            <p className="hero-copy">
              Explore the services listed by Midway Tire &amp; Auto Center, find the shop, or send a service request.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/appointment">
                <CalendarDays size={18} /> Schedule service
              </Link>
              <a className="button button-outline" href={business.phoneLink}>
                <Phone size={18} /> Call now
              </a>
            </div>
            <p className="request-caveat">
              Online submissions go to the shop’s existing service form. The shop confirms availability directly.
            </p>
          </div>
          <div className="hero-bottom">
            <div className="site-container hero-hours">
              <span><Clock3 size={17} /> Mon–Fri 8 AM–6 PM</span>
              <span>Saturday 8 AM–3 PM</span>
              <span>Sunday closed</span>
              <a href={business.mapsUrl} target="_blank" rel="noreferrer">Directions <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <FeaturedGoogleReviews />

        <section aria-labelledby="services-heading" className="section section-services">
          <div className="site-container">
            <Reveal className="section-title-row">
              <div>
                <p className="eyebrow">Service directory</p>
                <h2 id="services-heading">How can we help?</h2>
                <p className="section-intro">
                  These services are listed by the shop. Call to confirm availability for your vehicle.
                </p>
              </div>
              <Link className="text-link" to="/services">See all services <ArrowRight size={16} /></Link>
            </Reveal>
            <div className="service-grid">
              {serviceCategories.slice(0, 4).map((service) => (
                <article className="service-card" key={service.name}>
                  <span className="service-card-icon"><Wrench size={20} /></span>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
            <div className="inline-cta">
              <CarFront size={22} />
              <p>Have a specific vehicle or repair in mind?</p>
              <Link className="text-link" to="/appointment">Send a service request <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="offers-heading" className="section offers-section">
          <div className="site-container offers-layout">
            <div>
              <p className="eyebrow">Published offers</p>
              <h2 id="offers-heading">Current website promotions</h2>
              <p className="section-intro">
                These offers are published on the existing business website. Call to confirm availability, terms, and expiration.
              </p>
            </div>
            <ul className="offer-list">
              {publishedPromotions.map((promotion) => <li key={promotion}>{promotion}</li>)}
            </ul>
          </div>
        </section>

        <section aria-labelledby="visit-heading" className="section">
          <div className="site-container visit-panel">
            <div>
              <p className="eyebrow">Visit or call</p>
              <h2 id="visit-heading">Questions about your vehicle?</h2>
              <p className="section-intro">Call the shop to discuss service availability and next steps.</p>
            </div>
            <div className="visit-actions">
              <a className="button button-primary" href={business.phoneLink}><Phone size={17} /> {business.phone}</a>
              <Link className="button button-secondary" to="/contact">Contact &amp; hours <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="section faq-section">
          <div className="site-container faq-layout">
            <div>
              <p className="eyebrow">Before you visit</p>
              <h2 id="faq-heading">Useful information</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
