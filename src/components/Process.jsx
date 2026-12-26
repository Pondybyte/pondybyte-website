const steps = [
  ['01', 'Discover', 'Understand the business and its requirements.'],
  ['02', 'Plan', 'Define the structure, features and design.'],
  ['03', 'Build', 'Develop and test the website or solution.'],
  ['04', 'Launch', 'Deploy and support the final product.'],
];

function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">03 / HOW WE WORK</span>
            <h2>From idea to<br /><em>digital experience.</em></h2>
          </div>
          <p>Good work starts with listening. We keep the scope clear, the decisions practical and the process open from the first conversation to launch.</p>
        </div>
        <div className="process-track">
          {steps.map(([number, title, description]) => (
            <article className="process-step" key={number} data-reveal>
              <span className="step-number">{number}</span>
              <span className="step-node" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
