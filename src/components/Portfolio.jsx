import projects from '../data/projects.js';

function Portfolio() {
  return (
    <section className="section portfolio-section" id="work">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">02 / SELECTED WORK</span>
            <h2>Selected Work.<br /><em>Real Possibilities.</em></h2>
          </div>
          <p>A considered digital concept for a coastal stay in Puducherry, created to bring a sense of place to every part of the guest experience.</p>
        </div>
        {projects.map((project) => (
          <article className="project-card" key={project.name} data-reveal>
            <div className="browser-wrap" aria-label="Illustrated browser preview of the Coastal Haven Guesthouse concept">
              <div className="browser-window">
                <div className="browser-chrome">
                  <div className="browser-dots"><i /><i /><i /></div>
                  <span>coastalhaven.in</span>
                  <b aria-hidden="true">↗</b>
                </div>
                <div className="browser-content">
                  <div className="preview-nav">
                    <span>Coastal Haven</span>
                    <small>STAY <i>·</i> DISCOVER <i>·</i> CONTACT</small>
                    <b>BOOK YOUR STAY ↗</b>
                  </div>
                  <div className="preview-scene">
                    <span className="preview-kicker">A SLOWER KIND OF STAY · PUDUCHERRY</span>
                    <h3>Find your space<br />by the <em>sea.</em></h3>
                    <span className="preview-link">EXPLORE THE STAY <b>↗</b></span>
                    <span className="preview-sun" />
                    <span className="preview-arch preview-arch-one" />
                    <span className="preview-arch preview-arch-two" />
                    <span className="preview-coast" />
                    <span className="preview-palm preview-palm-one">⌁</span>
                    <span className="preview-palm preview-palm-two">⌁</span>
                  </div>
                  <div className="preview-foot"><span>YOUR COASTAL HIDEAWAY</span><span>11°56&apos;N 79°50&apos;E</span></div>
                </div>
              </div>
              <span className="browser-shadow" aria-hidden="true" />
              <span className="project-index">PROJECT / 001</span>
            </div>
            <div className="project-details">
              <span className="project-label"><i /> {project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech" aria-label="Technologies used">
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <a className="button button-primary" href={project.href} target="_blank" rel="noopener noreferrer">
                View Live Demo <span aria-hidden="true">↗</span>
              </a>
              <small className="concept-note">A fictional concept project — not a real client project.</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
