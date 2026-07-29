import React from "react";

// Renders a static 5-star rating (supports halves, e.g. 4.5).
export default function StarRating({ rating }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push("full");
    } else if (rating >= i - 0.5) {
      stars.push("half");
    } else {
      stars.push("empty");
    }
  }

  return (
    <div className="star-rating" aria-label={rating + " out of 5 stars"}>
      {stars.map((type, i) => (
        <span key={i} className={"star star-" + type}>
          ★
        </span>
      ))}
      <span className="star-rating-number">{rating.toFixed(1)}/5</span>
    </div>
  );
}
