import EventArchive from "@/components/EventArchive";

const CONTACT_EMAIL = "frequency@gmail.com";

export default function Home() {
  return (
    <>
      <header>
        <a className="logo" href="#">
          FREKVNCY
        </a>
        <nav>
          <a href="#">Home</a>
          <a href="#archive">Archive</a>
          <a href="#about">About</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <div className="eyebrow">THE EVENT ARCHIVE / VOL. 01 · LUCKNOW, INDIA</div>
            <h1>
              Find your<span>Freq.</span>
            </h1>
            <p>
              Every gathering has a story. Explore the nights, the music, the people and the
              unexpected connections that make FREKVNCY what it is. Less screen time. More life
              happening.
            </p>
            <a className="cta" href="#archive">
              EXPLORE THE ARCHIVE ↗
            </a>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          ★ PEOPLE OVER SCREENS / MUSIC WITHOUT BOUNDARIES / STRANGERS TO STORIES ★ CREATIVE
          FREEDOM / THE CITY IS BETTER OFFLINE ★ PEOPLE OVER SCREENS / MUSIC WITHOUT BOUNDARIES
        </div>

        <section className="section" id="archive">
          <div className="eyebrow">01 / THE CASE FILES</div>
          <h2>
            Event archive<span style={{ color: "#ff2948" }}>.</span>
          </h2>
          <p className="muted">
            House parties, underground sounds, creative sessions and community-led experiences.
            Filter by upcoming or past, then select an event to open its case file.
          </p>
          <EventArchive />
        </section>

        <section className="section about" id="about">
          <div>
            <div className="eyebrow">02 / BEHIND THE SCENES</div>
            <h2>
              Not built for
              <br />
              the algorithm.
            </h2>
          </div>
          <div>
            <p>
              FREKVNCY is an independent offline social community in Lucknow, creating spaces for
              people to meet beyond the usual nightlife routine.
            </p>
            <p>
              “I wanted to build a space where people could walk in as strangers and leave with
              stories, connections and memories.” — Mugdha Roy, Founder
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <strong>FREKVNCY / EVENT ARCHIVE</strong>
        <span>The city is better offline · © 2026 FREKVNCY · Lucknow, India</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL.toUpperCase()} ↗</a>
        <a href="#">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
