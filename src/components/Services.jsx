const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Responsive, modern websites that make a confident first impression and help customers take the next step.',
    icon: '↗',
    tags: ['Business websites', 'Hotels & restaurants', 'Landing pages'],
  },
  {
    number: '02',
    title: 'Business Automation',
    description: 'Simplify repetitive tasks and business workflows with practical tools shaped around the way your team works.',
    icon: '⌘',
    tags: ['Enquiry workflows', 'Admin tools', 'Email notifications'],
  },
  {
    number: '03',
    title: 'Custom Web Applications',
    description: 'Build digital tools tailored to your business requirements, from internal dashboards to customer-facing experiences.',
    icon: '◇',
    tags: ['Custom tools', 'Dashboards', 'Integrations'],
  },
  {
    number: '04',
    title: 'Website Maintenance',
    description: 'Keep your website secure, updated and reliable with ongoing technical care and considered improvements.',
    icon: '◷',
    tags: ['Content updates', 'Security', 'Technical support'],
  },
];

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">01 / WHAT WE DO</span>
            <h2>Digital solutions<br /><em>built for growth.</em></h2>
          </div>
          <p>The right digital solution is the one that makes the everyday run better. We build around real business needs, not features for their own sake.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number} data-reveal>
              <div className="service-card-top">
                <span>{service.number} / SERVICE</span>
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a href="#contact" className="service-link" aria-label={`Discuss ${service.title}`}>
                Discuss this service <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
