import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredGoogleReviewUrls } from "../data/featuredReviews";

export default function FeaturedGoogleReviews() {
  return (
    <section aria-labelledby="featured-reviews-heading" className="section featured-reviews-section">
      <div className="site-container">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Google reviews</p>
            <h2 id="featured-reviews-heading">Five-star feedback</h2>
            <p className="section-intro">
              Hand-picked reviews from Google. Open a review to read the customer’s full words and attribution.
            </p>
          </div>
          <Link className="text-link" to="/reviews">More about reviews <ArrowRight size={16} /></Link>
        </div>
        <div className="featured-review-grid">
          {featuredGoogleReviewUrls.map((url, index) => (
            <a
              aria-label={`Read selected five-star Google review ${index + 1}`}
              className="featured-review-card"
              href={url}
              key={url}
              rel="noreferrer"
              target="_blank"
            >
              <span aria-label="5 out of 5 stars" className="featured-review-stars">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star aria-hidden="true" fill="currentColor" key={star} size={16} />
                ))}
              </span>
              <strong>Selected Google review</strong>
              <span className="featured-review-action">Read the review <ExternalLink size={15} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
