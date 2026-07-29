import React from "react";
import StarRating from "./StarRating.jsx";

export default function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <div className="article-card-body">
        <p className="article-source">{article.source}</p>
        <h3>{article.title}</h3>
        <StarRating rating={article.rating} />
        <p className="article-description">{article.description}</p>
        <a
          className="save-btn article-read-more"
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read more
        </a>
      </div>
    </div>
  );
}
