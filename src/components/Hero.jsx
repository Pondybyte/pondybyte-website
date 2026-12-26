function Hero({ scene }) {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            DIGITAL SOLUTIONS STUDIO <i>·</i> PUDUCHERRY, INDIA
          </div>
          <h1>Build Smarter.<br /><em>Grow Faster.</em></h1>
          <p className="hero-intro">
            We design powerful websites and digital solutions that help businesses
            stand out, connect with customers and grow.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore Our Work <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-quiet" href="#contact">
              Let&apos;s Talk <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-caption">
            <span className="caption-line" />
            <span>WEB DEVELOPMENT<br />BUSINESS AUTOMATION</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract metallic PondyByte sculpture">
          <span className="visual-coordinate coordinate-top">PB / 001 <i>·</i> DIGITAL SYSTEMS</span>
          <div className="scene-frame">{scene}</div>
          <span className="visual-coordinate coordinate-bottom">IDEAS INTO IMPACT <i>·</i> 11°56&apos;N 79°50&apos;E</span>
          <span className="visual-stamp" aria-hidden="true"><b>PB</b><i>DESIGN<br />WITH INTENT</i></span>
        </div>
      </div>
      <div className="container hero-bottom">
        <span>WEBSITES THAT WORK</span><i />
        <span>WORKFLOWS THAT FLOW</span><i />
        <span>BUILT AROUND YOUR BUSINESS</span>
        <a href="#services" aria-label="Scroll to services">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}

export default Hero;
