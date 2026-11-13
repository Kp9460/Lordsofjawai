import { Star, Quote } from "lucide-react";
import "./ReviewCard.css";

function ReviewCard({ review }) {
  return (
    <article className="review-card">

      <div className="review-card-top">
        <Quote size={30} className="review-quote-icon" />

        <div className="review-stars">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star
              key={index}
              size={15}
              fill="currentColor"
            />
          ))}
        </div>
      </div>

      <p className="review-text">
        "{review.review}"
      </p>

      <div className="review-divider"></div>

      <div className="review-author">
        <div className="review-avatar">
          {review.initials}
        </div>

        <div className="review-author-info">
          <h3>{review.name}</h3>
          <span>{review.location}</span>
        </div>

        <span className="review-date">
          {review.date}
        </span>
      </div>

    </article>
  );
}

export default ReviewCard;