import React from "react";
import Navbar from "../components/Navbar.jsx";

export default function About({ currentUser, onLogout }) {
  return (
    <>
      <Navbar showUser={!!currentUser} currentUser={currentUser} onLogout={onLogout} />

      <main>
        <section className="hero">
          <p className="eyebrow">About this project</p>
          <h1>Mindful</h1>
        </section>

        <section className="checkin-card">
          <h2>What this website does</h2>
          <p>
            Mindful is a simple mental health journal website. You can log in, pick a mood
            for the day, write about what's on your mind, and add tags like #work or #sleep.
            All your entries get saved so you can look back at them later.
          </p>

          <h2>Objectives of this project</h2>
          <p>To build a website where users can log their mood daily and write journal entries.</p>
          <p>To show mood trends over time using a simple chart, instead of just a list of text.</p>
          <p>To add a breathing exercise section that anyone can use to calm down for a minute.</p>
          <p>To give users a list of nearby psychiatrists in case they want to talk to a professional.</p>

          <h2>Nearby Psychiatrists (Jaipur)</h2>
          <p>
            This is the same list shown on the main page under "Nearby Psychiatrists."
            Clicking any of these on the main page opens their location in Google Maps.
          </p>
          <ul>
            <li>
              <strong>Dr. Sanjay Jain</strong> — 140, Gopalpura Bypass Rd, Keshav Vihar, Arjun Nagar, Jaipur. Open
              Mon-Sat, 9:30 AM to 4:00 PM.
            </li>
            <li>
              <strong>Dr. Gaurav Rajender</strong> — B-2, Govind Marg, Saket Colony, Raja Park, Jaipur. Open daily,
              2:00 PM to 9:00 PM.
            </li>
            <li>
              <strong>Dr. Shri Niwash Jangir</strong> — Pink Vinayak Hospital, Dhuleshwar Garden, C Scheme, Jaipur.
              Open 24 hours.
            </li>
            <li>
              <strong>Dr. Kapil Sharma</strong> — Shobha Nursing Home, Tara Nagar, Jhotwara, Jaipur. Open Mon-Sat,
              10:00 AM-1:00 PM and 3:00 PM-7:30 PM.
            </li>
            <li>
              <strong>Dr. Vijay Choudhary</strong> — Agrasen Nagar, Kalwar Rd, Jhotwara, Jaipur. Open Mon-Sat, 5:30 PM
              to 8:00 PM.
            </li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <p></p>
      </footer>
    </>
  );
}
