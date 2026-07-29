import React from "react";

export default function BookCard({ book, onToggleRead, onDelete }) {
  return (
    <div className="book-card">
      <img
        className="book-card-image"
        src={book.image || "https://placehold.co/400x300?text=Book"}
        alt={book.name}
        onError={(e) => {
          e.currentTarget.src = "https://placehold.co/400x300?text=Book";
        }}
      />
      <div className="book-card-body">
        {book.alreadyRead && <span className="book-badge">Already read</span>}
        <h3>{book.name}</h3>
        <p className="book-card-price">₹{book.price}</p>
        <p className="book-card-description">{book.description}</p>

        <div className="book-read-row">
          <input
            type="checkbox"
            id={"read-" + book._id}
            checked={!!book.alreadyRead}
            onChange={() => onToggleRead(book)}
          />
          <label htmlFor={"read-" + book._id}>Already read</label>
        </div>

        <button className="delete-book-btn" onClick={() => onDelete(book)}>
          Remove
        </button>
      </div>
    </div>
  );
}
