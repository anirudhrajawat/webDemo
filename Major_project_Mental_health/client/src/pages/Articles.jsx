import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ArticleCard from "../components/ArticleCard.jsx";

// Curated list of real, reputable mental health articles.
// Ratings are editorial picks reflecting how clear and useful each resource is.
const ARTICLES = [
  {
    id: 1,
    title: "Depression",
    source: "National Institute of Mental Health (NIMH)",
    rating: 4.8,
    description:
      "A clear, trustworthy overview of depression from a leading US research institute. Covers what depression is, common signs and symptoms, and how it differs from everyday sadness. Explains the genetic, biological, and environmental factors that can play a role. Outlines available treatments including therapy, medication, and brain stimulation. Also links to further NIMH resources on related conditions. A solid starting point if you or someone you know is trying to understand depression.",
    link: "https://www.nimh.nih.gov/health/topics/depression"
  },
  {
    id: 2,
    title: "Anxiety Disorders — Symptoms and Causes",
    source: "Mayo Clinic",
    rating: 4.7,
    description:
      "Mayo Clinic's medically reviewed guide to anxiety disorders, written in plain, accessible language. Explains the difference between normal worry and a diagnosable anxiety disorder. Walks through common symptoms like racing heart, restlessness, and difficulty concentrating. Covers risk factors, complications, and when it's time to see a doctor. Includes guidance on questions to ask during a medical appointment. A dependable reference for recognizing anxiety in yourself or a loved one.",
    link: "https://www.mayoclinic.org/diseases-conditions/anxiety/symptoms-causes/syc-20350961"
  },
  {
    id: 3,
    title: "Mental Disorders — Fact Sheet",
    source: "World Health Organization (WHO)",
    rating: 4.6,
    description:
      "A global perspective on mental health from the World Health Organization. Summarizes how common mental disorders are worldwide and which conditions affect the most people. Covers anxiety, depression, bipolar disorder, PTSD, schizophrenia, and eating disorders at a high level. Discusses risk factors, the treatment gap around the world, and why access to care still falls short for many. Useful for understanding mental health as a public health issue, not just an individual one.",
    link: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders"
  },
  {
    id: 4,
    title: "Stress Management: Techniques and Strategies",
    source: "HelpGuide.org",
    rating: 4.5,
    description:
      "A practical, non-clinical guide to managing everyday stress before it builds up. Introduces the well-known '4 A's' framework — avoid, alter, adapt, accept — for handling stressful situations. Offers concrete techniques you can try the same day, not just abstract advice. Talks about identifying your personal stress triggers and responses. Written for a general audience, no background knowledge required. A good pick if stress feels manageable but you want better tools for it.",
    link: "https://www.helpguide.org/mental-health/stress/stress-management"
  },
  {
    id: 5,
    title: "Benefits of Mindfulness",
    source: "HelpGuide.org",
    rating: 4.6,
    description:
      "Explains what mindfulness actually means beyond the buzzword, and where the practice comes from. Details the research-backed benefits: lower stress, better focus, and improved emotional regulation. Describes how mindfulness meditation works and how to start practicing it on your own. Notes that it can complement, not replace, professional care when needed. Good pairing with the breathing and check-in habits this app already encourages. A gentle read for anyone curious about slowing down.",
    link: "https://www.helpguide.org/mental-health/stress/benefits-of-mindfulness"
  },
  {
    id: 6,
    title: "How to Sleep Better: Tips to Improve Sleep Quality",
    source: "HelpGuide.org",
    rating: 4.5,
    description:
      "Connects sleep quality directly to mood, focus, and mental health — not just physical energy. Introduces 'sleep hygiene' habits that are simple to start applying tonight. Covers your circadian rhythm, consistent wake times, and evening wind-down routines. Addresses common sleep disruptors like screens, caffeine, and irregular schedules. Written in a friendly, non-judgmental tone rather than a strict checklist. Especially relevant if low mood entries in your journal tend to follow bad sleep.",
    link: "https://www.helpguide.org/wellness/sleep/getting-better-sleep"
  }
];

export default function Articles({ currentUser, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  return (
    <>
      <Navbar showUser={true} currentUser={currentUser} onLogout={onLogout} />

      <main>
        <section className="hero">
          <p className="eyebrow">Mental Health Library</p>
          <h1>Articles worth reading</h1>
          <p className="hero-sub">
            
          </p>
        </section>
      </main>

      <section className="article-grid">
        {ARTICLES.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </section>

      <footer className="site-footer">
        <p></p>
      </footer>
    </>
  );
}
