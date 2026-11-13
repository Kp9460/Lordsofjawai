import { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquareQuote, Star, UserRound } from "lucide-react";
import { useLenis } from "lenis/react";
import { Link } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import useReviews, { submitReview } from "../hooks/useReviews";
import "./GuestReviewsPage.css";

function GuestReviewsPage() {
  const lenis = useLenis();
  const { reviews, loading, loadError, addReview } = useReviews();
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    rating: "5",
    review: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#write-review") {
      lenis?.scrollTo("#write-review");
    }
  }, [lenis]);

  const averageRating = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : "—";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    setSubmitting(true);

    try {
      const newReview = await submitReview({
        ...formData,
        name: formData.name.trim(),
        location: formData.location.trim(),
        rating: Number(formData.rating),
        review: formData.review.trim(),
      });

      addReview(newReview);
      setFormData({ name: "", location: "", rating: "5", review: "" });
      setStatus({ type: "success", message: "Thank you! Your review has been shared." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Could not submit your review." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="guest-reviews-page">
      <section className="guest-reviews-hero">
        <div className="container">
          <Link className="guest-reviews-back" to="/">
            <ArrowUpRight size={16} className="guest-reviews-back-icon" /> Back to home
          </Link>

          <div className="guest-reviews-heading">
            <div>
              <span className="guest-reviews-eyebrow"><span /> STORIES FROM OUR GUESTS</span>
              <h1>Every Journey<br /><span>Leaves a Story.</span></h1>
              <p>Read about the moments, wildlife and people that make Jawai unforgettable.</p>
            </div>

            <div className="guest-reviews-summary" aria-label={`${averageRating} out of 5 from ${reviews.length} reviews`}>
              {reviews.length > 0 && (
                <div className="guest-reviews-summary-stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill="currentColor" />)}
                </div>
              )}
              <strong>{reviews.length > 0 ? <>{averageRating}<span> / 5.0</span></> : "No ratings yet"}</strong>
              <p>{reviews.length} guest {reviews.length === 1 ? "story" : "stories"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="guest-reviews-list section" aria-labelledby="guest-reviews-list-title">
        <div className="container">
          <div className="guest-reviews-list-heading">
            <div>
              <span className="guest-reviews-kicker">THE JAWAI EXPERIENCE</span>
              <h2 id="guest-reviews-list-title">Guest reviews</h2>
            </div>
            <a className="guest-reviews-write-link" href="#write-review">
              Write a review <ArrowUpRight size={17} />
            </a>
          </div>

          {loadError && <p className="guest-reviews-notice" role="status">{loadError}</p>}
          {loading && <p className="guest-reviews-notice" role="status">Loading guest reviews…</p>}

          {reviews.length > 0 ? (
            <div className="guest-reviews-grid">
              {reviews.map((review) => <ReviewCard key={review.id} review={review} />)}
            </div>
          ) : !loading && !loadError && (
            <div className="guest-reviews-empty">
              <MessageSquareQuote size={28} />
              <h3>Be the first to share your story.</h3>
              <p>Your Jawai experience could help another traveller plan their visit.</p>
            </div>
          )}
        </div>
      </section>

      <section className="guest-review-form-section section" id="write-review" aria-labelledby="write-review-title">
        <div className="container guest-review-form-layout">
          <div className="guest-review-form-intro">
            <span className="guest-reviews-eyebrow"><span /> YOUR STORY MATTERS</span>
            <h2 id="write-review-title">Tell us about<br /><span>your Jawai.</span></h2>
            <p>Share a favourite moment from your visit. Your review will appear here for future guests to read.</p>
          </div>

          <form className="guest-review-form" onSubmit={handleSubmit}>
            <div className="guest-review-form-title">
              <UserRound size={20} />
              <div>
                <h3>Write a guest review</h3>
                <p>All fields are required except your location.</p>
              </div>
            </div>

            <div className="guest-review-form-row">
              <div className="guest-review-field">
                <label htmlFor="guest-review-name">Your name</label>
                <input id="guest-review-name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Ananya Shah" minLength={2} maxLength={80} required />
              </div>
              <div className="guest-review-field">
                <label htmlFor="guest-review-location">City or country <span>(optional)</span></label>
                <input id="guest-review-location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Mumbai, India" maxLength={80} />
              </div>
            </div>

            <div className="guest-review-field guest-review-rating-field">
              <label htmlFor="guest-review-rating">Your rating</label>
              <div className="guest-review-rating-control">
                <div className="guest-review-rating-stars" aria-hidden="true">
                  {Array.from({ length: Number(formData.rating) }, (_, index) => <Star key={index} size={17} fill="currentColor" />)}
                </div>
                <select id="guest-review-rating" name="rating" value={formData.rating} onChange={handleChange}>
                  <option value="5">5 — Excellent</option>
                  <option value="4">4 — Very good</option>
                  <option value="3">3 — Good</option>
                  <option value="2">2 — Fair</option>
                  <option value="1">1 — Needs improvement</option>
                </select>
              </div>
            </div>

            <div className="guest-review-field">
              <label htmlFor="guest-review-text">Your experience</label>
              <textarea id="guest-review-text" name="review" value={formData.review} onChange={handleChange} placeholder="What made your visit memorable?" minLength={10} maxLength={1000} rows={5} required />
              <span className="guest-review-character-count">{formData.review.length}/1000</span>
            </div>

            {status.message && <p className={`guest-review-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>}

            <button className="guest-review-submit" type="submit" disabled={submitting}>
              {submitting ? "Sharing your review…" : "Share your review"}
              {!submitting && <ArrowUpRight size={18} />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default GuestReviewsPage;
