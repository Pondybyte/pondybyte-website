import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Process from './components/Process.jsx';
import Pricing from './components/Pricing.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import FloatingActions from './components/FloatingActions.jsx';

const Scene3D = lazy(() => import('./components/Scene3D.jsx'));

export function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <span className="fallback-orbit fallback-orbit-one" />
      <span className="fallback-orbit fallback-orbit-two" />
      <span className="fallback-core">PB</span>
      <span className="fallback-glint" />
    </div>
  );
}

class SceneBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Unable to initialize the 3D hero scene.', error);
  }

  render() {
    if (this.state.failed) return <SceneFallback />;
    return this.props.children;
  }
}

function canRenderScene() {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smallScreen = window.matchMedia('(max-width: 700px)').matches;
  const limitedMemory = Number(navigator.deviceMemory) > 0 && navigator.deviceMemory <= 4;
  const limitedCpu = Number(navigator.hardwareConcurrency) > 0 && navigator.hardwareConcurrency <= 4;
  return !reducedMotion && !smallScreen && !limitedMemory && !limitedCpu;
}

function App() {
  const pageRef = useRef(null);
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    setShowScene(canRenderScene());
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const entrance = gsap.timeline();
      entrance
        .fromTo(
          '.site-header',
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power3.out' },
        )
        .fromTo(
          ['.hero-eyebrow', '.hero h1', '.hero-intro', '.hero-actions', '.hero-visual'],
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out' },
          '-=0.35',
        );

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <Navbar />
      <FloatingActions />
      <main>
        <Hero
          scene={
            showScene ? (
              <SceneBoundary>
                <Suspense fallback={<SceneFallback />}>
                  <Scene3D />
                </Suspense>
              </SceneBoundary>
            ) : (
              <SceneFallback />
            )
          }
        />
        <div className="intro-band" data-reveal>
          <div className="container intro-grid">
            <span className="eyebrow">A BETTER KIND OF DIGITAL</span>
            <p>
              Thoughtful websites and practical automation that help your business
              <em> make its next move.</em>
            </p>
            <span className="intro-aside">CLEAR BY DESIGN.<br />USEFUL BY NATURE.</span>
          </div>
        </div>
        <Services />
        <Portfolio />
        <Process />
        <Pricing />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div>
            <a className="brand footer-brand" href="#home" aria-label="PondyByte home">
              <img src="/assets/plogo.png" alt="" />
              <span>Pondy<span className="brand-accent">Byte</span><sup>®</sup></span>
            </a>
            <p>Build Smarter. Grow Faster.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} PONDYBYTE. ALL RIGHTS RESERVED.</span>
          <span>INDEPENDENT DIGITAL SOLUTIONS · PUDUCHERRY, INDIA</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
