// Central place for all backend calls. Uses relative "/api" paths so the
// Vite dev proxy (see vite.config.js) or same-origin production build both
// work without extra config. Set VITE_API_URL only if the API is hosted
// on a different origin in production.
const BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options) {
  const res = await fetch(BASE + path, options);
  const data = await res.json();
  return data;
}

export function login(name, email) {
  return request("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });
}

export function getDoctors() {
  return request("/api/doctors");
}

export function addEntry(entry) {
  return request("/api/entries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry)
  });
}

export function getEntries(email) {
  return request("/api/entries/" + encodeURIComponent(email));
}

export function getBooks() {
  return request("/api/books");
}

export function addBook(book) {
  return request("/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book)
  });
}

export function updateBook(id, fields) {
  return request("/api/books/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields)
  });
}

export function deleteBook(id) {
  return request("/api/books/" + id, { method: "DELETE" });
}
