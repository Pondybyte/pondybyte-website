function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">06 / HAVE SOMETHING IN MIND?</span>
          <h2>Let&apos;s build<br />something <em>meaningful.</em></h2>
          <p>Tell us what your business needs. We&apos;ll take it from there, one clear conversation at a time.</p>
          <div className="contact-coordinates">PONDYBYTE® <span>·</span> DIGITAL SOLUTIONS <span>·</span> PUDUCHERRY</div>
        </div>
        <div className="contact-panel" data-reveal>
          <span className="panel-index">YOUR NEXT STEP STARTS HERE ↘</span>
          <a className="contact-link" href="mailto:pondybyte@gmail.com">
            <span><small>EMAIL US</small>pondybyte@gmail.com</span><b aria-hidden="true">↗</b>
          </a>
          <a className="contact-link" href="tel:+918270405433">
            <span><small>CALL US</small>+91 82704 05433</span><b aria-hidden="true">↗</b>
          </a>
          <a
            className="whatsapp-link"
            href="https://wa.me/918270405433?text=Hi%20PondyByte%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Start a WhatsApp conversation</span><b aria-hidden="true">↗</b>
          </a>
          <span className="panel-location">Based in Puducherry, India. Working with businesses near and far.</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
