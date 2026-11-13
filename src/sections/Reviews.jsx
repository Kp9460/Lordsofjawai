import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import useReviews from "../hooks/useReviews";
import "./Reviews.css";

function Reviews() {
  const { reviews, loading, loadError } = useReviews();
  const previewReviews = reviews.slice(0, 3);
  const averageRating = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : "—";

  return (
    <section className="reviews-section section" id="reviews">
      <div className="container">

        {/* HEADER */}

        <div className="reviews-header">
          <div>
            <span className="reviews-eyebrow">
              <span></span>
              STORIES FROM OUR GUESTS
            </span>

            <h2 className="reviews-title">
              Memories That
              <br />
              <span>Last Forever.</span>
            </h2>
          </div>

          <div className="reviews-rating">
            {reviews.length > 0 && (
              <div className="reviews-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={17} fill="currentColor" />
                ))}
              </div>
            )}

            <h3>{reviews.length > 0 ? `${averageRating} / 5.0` : "No ratings yet"}</h3>
            <p>Based on {reviews.length} guest {reviews.length === 1 ? "review" : "reviews"}</p>
          </div>
        </div>

        {/* REVIEW CARDS */}

        <div className="reviews-grid">
          {previewReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
            />
          ))}
        </div>

        {!loading && previewReviews.length === 0 && (
          <p className="reviews-empty-message" role="status">
            {loadError || "Be the first guest to share your Jawai experience."}
          </p>
        )}

        {/* FOOTER */}

        <div className="reviews-footer">
          <p>Have you experienced the magic of Jawai?</p>

          <div className="reviews-footer-links">
            {reviews.length > 3 && (
              <Link to="/guest-reviews" className="reviews-link">
                <span>View all reviews</span>
                <ArrowUpRight size={18} />
              </Link>
            )}

            <Link to="/guest-reviews#write-review" className="reviews-link">
              <span>Share your experience</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Reviews;
