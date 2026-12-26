const plans = [
  {
    number: '01 / ESSENTIAL',
    name: 'Starter',
    regular: '₹5,999',
    amount: '₹4,999',
    term: '/ first year',
    launchOffer: true,
    intro: 'A polished online home for your business.',
    inclusions: [
      'Responsive business website',
      'Core pages and contact details',
      'Google Maps and WhatsApp links',
      'Email enquiry link or agreed form setup',
      'Domain allowance up to ₹1,500',
      'First-year hosting and SSL',
    ],
    renewal: 'Renewal from ₹2,999/year',
  },
  {
    number: '02 / CONNECTED',
    name: 'Business',
    regular: '₹10,999',
    amount: '₹9,999',
    term: '/ first year',
    launchOffer: true,
    intro: 'For teams that want enquiries organized.',
    inclusions: [
      'Everything in Starter',
      'Backend enquiry API',
      'Database-backed enquiry storage',
      'Basic admin dashboard',
      'Email notifications',
      'Backup arrangement by scope',
    ],
    renewal: 'Renewal from ₹5,999/year',
    featured: true,
  },
  {
    number: '03 / BESPOKE',
    name: 'Growth',
    amount: 'Custom quotation',
    term: '',
    intro: 'Purpose-built features for more involved needs.',
    inclusions: [
      'Advanced enquiry management',
      'Custom dashboards and reports',
      'Workflow automation',
      'Third-party integrations',
      'Scope-based implementation',
      'Agreed support arrangement',
    ],
    renewal: 'Quoted to requirements',
  },
];

function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">04 / WAYS TO START</span>
            <h2>Clear scope.<br /><em>Clear investment.</em></h2>
          </div>
          <p>A starting point for small businesses. We confirm the requirements and infrastructure costs before you approve a project.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`price-card${plan.featured ? ' is-featured' : ''}`} key={plan.name} data-reveal>
              {plan.launchOffer && <span className="featured-label">LAUNCH OFFER</span>}
              <div className="price-card-top"><span>{plan.number}</span><i /></div>
              <h3>{plan.name}</h3>
              {plan.regular && (
                <div className="price-regular">
                  <span>Regular price</span>
                  <del>{plan.regular}</del>
                </div>
              )}
              <div className={`price-amount${plan.term ? '' : ' is-custom'}`}>
                {plan.amount} {plan.term && <small>{plan.term}</small>}
              </div>
              <p className="price-intro">{plan.intro}</p>
              <ul>
                {plan.inclusions.map((inclusion) => <li key={inclusion}>{inclusion}</li>)}
              </ul>
              <div className="price-card-bottom">
                <span>{plan.renewal}</span>
                <a href="#contact">Discuss ↗</a>
              </div>
            </article>
          ))}
        </div>
        <p className="launch-note">Special launch pricing available for our first two customers only.</p>
        <p className="pricing-note">
          All prices are starting estimates, not a final quotation. Domain and infrastructure allowances are capped.
          Any additional usage, paid third-party service or work outside the agreed scope will be discussed and
          approved before purchase.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
