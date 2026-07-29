import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import { getEntries, addEntry, getDoctors } from "../api.js";

const MOOD_OPTIONS = [
  { key: "joy", emoji: "😊", label: "Joyful" },
  { key: "calm", emoji: "🙂", label: "Calm" },
  { key: "neutral", emoji: "😐", label: "Neutral" },
  { key: "low", emoji: "😔", label: "Low" },
  { key: "anxious", emoji: "😟", label: "Anxious" }
];

const DEFAULT_TAGS = ["#work", "#sleep", "#family"];
const MOOD_LABELS = { joy: "Joyful", calm: "Calm", neutral: "Neutral", low: "Low", anxious: "Anxious" };

export default function Journal({ currentUser, onLogout }) {
  const navigate = useNavigate();

  const [entries, setEntries] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [mood, setMood] = useState("");
  const [text, setText] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (currentUser) {
      getEntries(currentUser.email).then(setEntries);
    }
    getDoctors().then(setDoctors);
  }, [currentUser]);

  // Scroll to the right section when navigating via #checkin / #history / #directory links.
  useEffect(() => {
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  function toggleTag(tag) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  function handleSave() {
    if (text.trim() === "" || mood === "") {
      alert("Please select a mood and write something first.");
      return;
    }

    const newEntry = {
      email: currentUser.email,
      mood: mood,
      text: text,
      tags: selectedTags
    };

    addEntry(newEntry).then((data) => {
      if (data.success) {
        setEntries((prev) => [...prev, newEntry]);
        setText("");
        setMood("");
        setSelectedTags([]);
      }
    });
  }

  function computeTrendCounts() {
    const counts = { joy: 0, calm: 0, neutral: 0, low: 0, anxious: 0 };

    entries.forEach((e) => {
      if (counts[e.mood] !== undefined) {
        counts[e.mood]++;
      }
    });

    return counts;
  }

  const trendCounts = computeTrendCounts();
  const maxCount = Math.max(1, ...Object.values(trendCounts));

  return (
    <>
      <Navbar showUser={true} currentUser={currentUser} onLogout={onLogout} />

      <main>
        <section className="hero">
          <p className="eyebrow">
            <span id="today-date"></span>
          </p>
          <h1>How are you carrying today?</h1>
          <p className="hero-sub"></p>
        </section>

        <section className="checkin-card" id="checkin">
          <h2>Log your mood</h2>

          <div className="mood-scale">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.key}
                className={"mood-option" + (mood === m.key ? " selected" : "")}
                data-mood={m.key}
                onClick={() => setMood(m.key)}
              >
                <span className="mood-emoji">{m.emoji}</span>
                <span className="mood-label">{m.label}</span>
              </button>
            ))}
          </div>

          <label className="field-label" htmlFor="journal-entry">
            What's on your mind?
          </label>
          <textarea
            id="journal-entry"
            placeholder="Write freely. No one is grading this sentence."
            rows="5"
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <div className="tag-row">
            {DEFAULT_TAGS.map((tag) => (
              <span
                key={tag}
                className={"tag" + (selectedTags.includes(tag) ? " selected" : "")}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </span>
            ))}
            <span className="tag tag-add">+ add tag</span>
          </div>

          <button className="save-btn" id="save-entry" onClick={handleSave}>
            Save today's entry
          </button>
        </section>

        <section className="history-preview" id="history">
          <h2>Recent entries</h2>
          {entries.length === 0 ? (
            <p className="empty-state">Nothing here yet. Your first entry will show up once you save it.</p>
          ) : (
            entries.map((entry, i) => {
              const tagText = entry.tags && entry.tags.length > 0 ? " (" + entry.tags.join(", ") + ")" : "";
              return <p key={entry._id || i}>{entry.mood + ": " + entry.text + tagText}</p>;
            })
          )}
        </section>

        <section className="trend-section" id="trends">
          <h2>Your mood trend</h2>
          <div id="trend-bars">
            {Object.keys(MOOD_LABELS).map((key) => (
              <div className="trend-row" key={key}>
                <span className="trend-label">
                  {MOOD_LABELS[key]} ({trendCounts[key]})
                </span>
                <div className="trend-bar-wrap">
                  <div className="trend-bar" style={{ width: (trendCounts[key] / maxCount) * 100 + "%" }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="directory-section" id="directory">
          <h2>Nearby Psychiatrists in Jaipur</h2>
          {doctors.map((doctor, i) => (
            <DoctorCard key={i} doctor={doctor} />
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <p></p>
      </footer>
    </>
  );
}
