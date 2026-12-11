import CollabForm from "@/components/CollabForm";
import EventArchive from "@/components/EventArchive";
import FmWave from "@/components/FmWave";
import { about, collab, founder, site, team, ticker } from "@/lib/site";

const tickerText = `★ ${[...ticker, ...ticker].join(" / ")} ★`;

function Dot({ color = "#ff2948" }: { color?: string }) {
  return <span style={{ color }}>.</span>;
}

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
          <a href="#founder">Founder</a>
          <a href="#team">Team</a>
          <a href="#collaborate">Collaborate</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <FmWave />
          <div>
            <div className="eyebrow">THE EVENT ARCHIVE / VOL. 01 · LUCKNOW, INDIA</div>
            <h1>
              Find your<span>Frek.</span>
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
          {tickerText}
        </div>


        <section className="section" id="archive">
          <div className="eyebrow">01 / THE CASE FILES</div>
          <h2>
            Event archive
            <Dot />
          </h2>
          <p className="muted">
            House parties, underground sounds, creative sessions and community-led experiences.
            Filter by upcoming or past, then select an event to open its case file.
          </p>
          <EventArchive />
        </section>

        <section className="section about" id="about">
          <div>
            <div className="eyebrow">02 / THE IDEA</div>
            <h2>
              Not built for
              <br />
              the algorithm.
            </h2>
            <p>{about.intro}</p>
            <p className="statement">{about.statement}</p>
          </div>
          <div>
            {about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="values">
              {about.values.map((v) => (
                <div className="value" key={v.title}>
                  <b>{v.title}</b>
                  <small>{v.label}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section founder" id="founder">
          <div>
            <div className="eyebrow">03 / A NOTE FROM THE FOUNDER</div>
            <h2>
              The person behind the <span>FREKVNCY.</span>
            </h2>
            {founder.photo && (
              <figure className="portrait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={founder.photo} alt={`${founder.name}, founder of FREKVNCY`} />
                <figcaption>{founder.name.toUpperCase()} / THE PERSON BEHIND THE FREKVNCY</figcaption>
              </figure>
            )}
          </div>
          <div className="letter">
            {founder.note.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="signoff">
              <span>{founder.signoff}</span>
              <strong>{founder.name}</strong>
              <small>
                {founder.role}, FREKVNCY · {site.location}
              </small>
            </div>
          </div>
          <blockquote className="founder-quote">
            “{founder.quote}”<cite>— {founder.name}, Founder, FREKVNCY</cite>
          </blockquote>
        </section>

        <section className="section" id="team">
          <div className="eyebrow">04 / THE PEOPLE MAKING IT HAPPEN</div>
          <h2>
            A small team.
            <br />
            <span style={{ color: "#c6ff32" }}>Big FREKVNCY.</span>
          </h2>
          <p className="muted">
            Different strengths, one shared idea: building a community that feels better experienced
            offline.
          </p>
          <div className="team">
            {team.map((m, i) => (
              <article className="member" key={m.name}>
                <div className="art" style={{ "--accent": ["#c6ff32", "#873cff", "#ff2948"][i % 3] } as React.CSSProperties}>
                  <strong>{m.initials}</strong>
                  <small>
                    {String(i + 1).padStart(2, "0")} / {m.area.toUpperCase()}
                  </small>
                </div>
                <div className="info">
                  <h3>{m.name}</h3>
                  <p>{m.description}</p>
                  <div className="bottom">
                    <span>{m.role.toUpperCase()}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="footnote">BUILT BY PEOPLE. POWERED BY CONNECTION.</p>
        </section>

        <section className="section collab" id="collaborate">
          <div>
            <div className="eyebrow">05 / OPEN TO GOOD IDEAS</div>
            <h2>
              Let&apos;s create the next thing
              <Dot />
            </h2>
            <p className="muted">{collab.intro}</p>
            <ul className="collab-types">
              {collab.types.map((t) => (
                <li key={t}>
                  {t} <span>↗</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow">SEND A COLLABORATION ENQUIRY</div>
            <CollabForm />
          </div>
        </section>

        <section className="section contact" id="contact">
          <div>
            <div className="eyebrow">06 / SAY HELLO</div>
            <h2>
              Stay in the loop
              <Dot color="#c6ff32" />
            </h2>
            <p className="muted">General questions, event enquiries or just a note—our inbox is open.</p>
          </div>
          <div className="contact-info">
            <span>FREKVNCY · {site.location.toUpperCase()}</span>
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail.toUpperCase()} ↗</a>
            {site.instagramUrl && (
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                INSTAGRAM ↗
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <strong>FREKVNCY</strong>
        <span>The city is better offline · © 2026 FREKVNCY · {site.location}</span>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail.toUpperCase()} ↗</a>
        <a href="#">BACK TO TOP ↑</a>
        <p className="credit">
          Made by{" "}
          <a href={site.credit.url} target="_blank" rel="noopener noreferrer">
            {site.credit.name}
          </a>{" "}
          with <span aria-label="love">❤️</span>
        </p>
      </footer>
    </>
  );
}
