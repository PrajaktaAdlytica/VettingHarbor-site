import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Bùi Quang Nghị",
    "role": "Assurance research",
    "bio": "Defines the questions reviewers can answer from declared behavior, permissions, and changes between versions.",
    "image": "/team-portraits/bui-quang-nghi.jpg"
  },
  {
    "name": "Lâm Tuyết Nhi",
    "role": "Product & evidence design",
    "bio": "Makes the review record easier for marketplace teams and procurement reviewers to navigate.",
    "image": "/team-portraits/lam-tuyet-nhi.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-vettingharbor" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ho Chi Minh City, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the Vetting Harbor team</Heading>
          <p>A shared focus on what changes when an agent is reviewed for release.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
