import { useEffect, useState } from 'react';

function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 320);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  useEffect(() => {
    const contact = document.querySelector('#contact');
    if (!contact) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  if (!visible || contactVisible) return null;

  function backToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <div className="floating-actions" role="group" aria-label="Quick contact and navigation">
      <a
        className="floating-action"
        href="https://wa.me/918270405433"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact PondyByte on WhatsApp"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.1 11.9a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.1Z" />
          <path d="M9 8.5c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.7.5-1.1-.1-2.4-.7-3.8-1.9-1.3-1.2-2.2-2.6-2.5-3.7-.3-.9 0-1.7.3-2.1Z" />
        </svg>
        <span className="floating-tooltip" aria-hidden="true">WhatsApp</span>
      </a>
      <a
        className="floating-action"
        href="mailto:pondybyte@gmail.com"
        aria-label="Email PondyByte"
        title="Email"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="m4.5 7 7.5 5.5L19.5 7" />
        </svg>
        <span className="floating-tooltip" aria-hidden="true">Email us</span>
      </a>
      <button
        className="floating-action"
        type="button"
        onClick={backToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5" />
          <path d="m6.5 10.5 5.5-5.5 5.5 5.5" />
        </svg>
        <span className="floating-tooltip" aria-hidden="true">Back to top</span>
      </button>
    </div>
  );
}

export default FloatingActions;
