import { ArrowRight, CircleHelp, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { business, publishedPromotions } from "../data/business";

export default function TiresPage() {
  return (
    <main className="page-main">
      <Seo
        title={`Tires & Wheels | ${business.name}`}
        description="Tire services, rotations, and wheel alignment information for Midway Tire & Auto Center in Rockville, Maryland."
        path="/tires"
      />
      <div className="site-container page-content">
        <p className="eyebrow">Tires &amp; wheels</p>
        <h1>Tire service information</h1>
        <p className="page-lead">
          The shop’s current website lists tire service, alignment, and tire rotations. Contact the team to check sizing, availability, pricing, and appointment timing for your vehicle.
        </p>
        <div className="tire-info-grid">
          <article className="info-card">
            <h2>Tires</h2>
            <p>Ask the shop about tire options and availability for your vehicle before making a trip.</p>
          </article>
          <article className="info-card">
            <h2>Rotations</h2>
            <p>The existing website advertises lifetime tire rotations with a tire purchase. Call to confirm the current offer and its terms.</p>
          </article>
          <article className="info-card">
            <h2>Alignment &amp; wheel service</h2>
            <p>Alignment and wheel-bearing work appear in the current service listings. Contact the shop to discuss your concern.</p>
          </article>
        </div>
        <aside className="offer-notice">
          <CircleHelp size={21} />
          <div>
            <h2>Offers can change</h2>
            <p>{publishedPromotions[2]}. This offer is published on the existing website; contact the shop to confirm current availability and terms.</p>
          </div>
        </aside>
        <div className="page-actions">
          <a className="button button-primary" href={business.phoneLink}><Phone size={17} /> Ask about tires</a>
          <Link className="button button-secondary" to="/appointment">Open service request form <ArrowRight size={16} /></Link>
        </div>
      </div>
    </main>
  );
}
