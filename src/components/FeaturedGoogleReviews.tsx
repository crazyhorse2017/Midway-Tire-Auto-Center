import { ExternalLink, Star } from "lucide-react";
import { featuredGoogleReviews } from "../data/featuredReviews";

export default function FeaturedGoogleReviews() {
  return (
    <section aria-labelledby="featured-reviews-heading" className="section featured-reviews-section">
      <div className="site-container">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Google reviews</p>
            <h2 id="featured-reviews-heading">What customers are saying</h2>
            <p className="section-intro">
              Hand-picked five-star reviews from Google.
            </p>
          </div>
        </div>
        <div className="featured-review-grid">
          {featuredGoogleReviews.map((review) => (
            <article className="featured-review-card" key={review.url}>
              <span aria-label="5 out of 5 stars" className="featured-review-stars">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star aria-hidden="true" fill="currentColor" key={star} size={16} />
                ))}
              </span>
              <blockquote className="featured-review-quote">{review.quote}</blockquote>
              <div className="featured-review-footer">
                <strong>{review.author}</strong>
                <a className="featured-review-action" href={review.url} rel="noreferrer" target="_blank">
                  Read more <ExternalLink size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
