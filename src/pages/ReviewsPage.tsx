import { ExternalLink, MessageSquareQuote } from "lucide-react";
import Seo from "../components/Seo";
import { business } from "../data/business";

export default function ReviewsPage() {
  return (
    <main className="page-main">
      <Seo
        title={`Customer Reviews | ${business.name}`}
        description="Visit the Midway Tire & Auto Center Google listing to read current customer reviews."
        path="/reviews"
      />
      <div className="site-container page-content">
        <p className="eyebrow">Reviews</p>
        <h1>Read customer reviews</h1>
        <p className="page-lead">
          Customer feedback changes over time. Visit the business listing to read reviews directly from Google.
        </p>
        <a className="review-link-card" href={business.googleBusinessUrl} target="_blank" rel="noreferrer">
          <span className="review-link-icon"><MessageSquareQuote size={22} /></span>
          <span>
            <strong>Midway Tire &amp; Auto Center on Google</strong>
            <small>Opens Google Maps in a new tab. Ratings and reviews are provided by Google.</small>
          </span>
          <ExternalLink size={19} />
        </a>
      </div>
    </main>
  );
}
