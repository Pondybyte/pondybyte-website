const highlights = [
  'Modern development',
  'Business-focused solutions',
  'Responsive experiences',
  'Practical technology',
];

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-art" data-reveal aria-label="PondyByte logo artwork">
          <span className="about-orbit about-orbit-one" />
          <span className="about-orbit about-orbit-two" />
          <img src="/assets/plogo.png" alt="PondyByte mark" loading="lazy" />
          <span className="about-art-caption">LOCAL ROOTS / OPEN HORIZONS</span>
          <span className="about-art-number">PB—26</span>
        </div>
        <div className="about-copy" data-reveal>
          <span className="eyebrow">05 / A LITTLE ABOUT US</span>
          <h2>Small studio.<br /><em>Big ideas.</em></h2>
          <p>
            PondyByte is a digital solutions studio focused on helping businesses establish a stronger online
            presence through modern websites and practical automation.
          </p>
          <ul className="about-highlights">
            {highlights.map((highlight) => <li key={highlight}><span>↗</span>{highlight}</li>)}
          </ul>
          <div className="about-location"><span>⌖</span> PUDUCHERRY, INDIA <i /> WORKING BEYOND BORDERS</div>
        </div>
      </div>
    </section>
  );
}

export default About;
