import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import BookCard from "../components/BookCard.jsx";
import { getBooks, addBook, updateBook, deleteBook } from "../api.js";

export default function Books({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [alreadyRead, setAlreadyRead] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    getBooks().then(setBooks);
  }, []);

  function handleAddBook() {
    if (name.trim() === "") {
      alert("Please enter a book name.");
      return;
    }

    const newBook = {
      name: name.trim(),
      price: price === "" ? 0 : Number(price),
      image: image.trim(),
      description: description.trim(),
      alreadyRead: alreadyRead
    };

    addBook(newBook).then((data) => {
      if (data.success) {
        setBooks((prev) => [data.book, ...prev]);
        setName("");
        setPrice("");
        setImage("");
        setDescription("");
        setAlreadyRead(false);
      } else {
        alert(data.message || "Could not add book.");
      }
    });
  }

  function handleToggleRead(book) {
    const nextValue = !book.alreadyRead;
    setBooks((prev) => prev.map((b) => (b._id === book._id ? { ...b, alreadyRead: nextValue } : b)));
    updateBook(book._id, { alreadyRead: nextValue }).catch((err) => console.error(err));
  }

  function handleDelete(book) {
    setBooks((prev) => prev.filter((b) => b._id !== book._id));
    deleteBook(book._id).catch((err) => console.error(err));
  }

  return (
    <>
      <Navbar showUser={true} currentUser={currentUser} onLogout={onLogout} />

      <main>
        <section className="hero">
          <p className="eyebrow">Peaceful Reads</p>
          <h1>Books for a peaceful mind</h1>
          <p className="hero-sub">Keep a shelf of calming reads, and track which ones you've finished.</p>
        </section>

        <section className="checkin-card">
          <h2>Add a book</h2>

          <div className="book-form-grid">
            <div>
              <label className="field-label" htmlFor="book-name">
                Name
              </label>
              <input
                type="text"
                id="book-name"
                placeholder="e.g. The Untethered Soul"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="book-price">
                Price
              </label>
              <input
                type="number"
                id="book-price"
                placeholder="e.g. 399"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div className="field-full">
              <label className="field-label" htmlFor="book-image">
                Image URL
              </label>
              <input
                type="url"
                id="book-image"
                placeholder="https://example.com/cover.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div className="field-full">
              <label className="field-label" htmlFor="book-description">
                Description
              </label>
              <textarea
                id="book-description"
                rows="3"
                placeholder="A short description of the book..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="checkbox-row">
            <input
              type="checkbox"
              id="book-already-read"
              checked={alreadyRead}
              onChange={(e) => setAlreadyRead(e.target.checked)}
            />
            <label htmlFor="book-already-read">I've already read this</label>
          </div>

          <button className="save-btn" onClick={handleAddBook}>
            Add book
          </button>
        </section>
      </main>

      <section className="book-grid">
        {books.length === 0 ? (
          <p className="empty-state">No books yet. Add the first one above.</p>
        ) : (
          books.map((book) => (
            <BookCard key={book._id} book={book} onToggleRead={handleToggleRead} onDelete={handleDelete} />
          ))
        )}
      </section>

      <footer className="site-footer">
        <p></p>
      </footer>
    </>
  );
}
