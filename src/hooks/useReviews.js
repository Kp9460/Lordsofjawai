import { useEffect, useState } from "react";
import { apiUrl } from "../config/api";

const REVIEWS_API = apiUrl("/api/reviews");

function formatReview(review) {
  const name = review.name?.trim() || "Guest";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const createdAt = review.createdAt ? new Date(review.createdAt) : null;

  return {
    ...review,
    id: review._id || review.id,
    initials: review.initials || initials,
    date: review.date || (createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
      : "Guest review"),
    location: review.location || "Jawai, Rajasthan",
  };
}

export async function getReviews() {
  const response = await fetch(REVIEWS_API);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not load guest reviews.");
  }

  return (result.reviews || []).map(formatReview);
}

export async function submitReview(review) {
  const response = await fetch(REVIEWS_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not submit your review.");
  }

  return formatReview(result.review);
}

export default function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    getReviews()
      .then((loadedReviews) => {
        if (active) {
          setReviews((currentReviews) => {
            const loadedIds = new Set(loadedReviews.map((review) => review.id));
            return [
              ...loadedReviews,
              ...currentReviews.filter((review) => !loadedIds.has(review.id)),
            ];
          });
        }
      })
      .catch(() => {
        if (active) {
          setLoadError("Guest reviews could not be loaded. Please try again shortly.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const addReview = (review) => {
    setReviews((currentReviews) => [
      review,
      ...currentReviews.filter((existing) => existing.id !== review.id),
    ]);
  };

  return { reviews, loading, loadError, addReview };
}
