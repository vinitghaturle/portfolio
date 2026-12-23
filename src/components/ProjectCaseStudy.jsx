import { WORK_ITEMS } from '../data/portfolioData';

export function ProjectCaseStudy({ project, onBack, onSelectProject }) {
  const cs = project.caseStudy;
  const currentIndex = WORK_ITEMS.findIndex((item) => item.slug === project.slug);
  const nextProject = WORK_ITEMS[(currentIndex + 1) % WORK_ITEMS.length];

  return (
    <>
      <a
        className="back"
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
      >
        ← Back
      </a>

      <article className="letter">
        <header className="col">
          <div className="lt-head">
            <div>
              <h1>{project.title}</h1>
              <p className="lede">{cs.lede}</p>
            </div>
            <div className="lt-slot">
              <div className="lt-stamp" aria-hidden="true">
                {cs.stamp}
              </div>
            </div>
          </div>

          <dl className="facts">
            {cs.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a href={fact.href} target="_blank" rel="noopener noreferrer">
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {cs.note && <p className="note">{cs.note}</p>}

          <div className="photo">
            <img src={project.image} alt={project.title} />
          </div>
        </header>

        <section className="col why">
          <div>
            <h2>{cs.whyTitle}</h2>
            {cs.whyParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="body"
                style={index === 0 ? { marginTop: '16px' } : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="earn">
            {cs.metrics.map((metric) => (
              <div key={metric.label}>
                <span>{metric.label}</span>
                <b>{metric.value}</b>
                <p>{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="col">
          <div className="head">
            <h2>{cs.challengesTitle}</h2>
            <p className="body">{cs.challengesIntro}</p>
          </div>
          <ol className="problems after">
            {cs.challenges.map((challenge, index) => (
              <li key={challenge.title}>
                <span className="num">{index + 1}</span>
                <div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="col">
          <div className="head">
            <h2>{cs.flowTitle}</h2>
          </div>
          <ul className="flow after">
            {cs.flow.map((step) => (
              <li key={step.label} className={step.key ? 'key' : undefined}>
                <span>{step.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="col">
          <div className="head">
            <h2>{cs.cardsTitle}</h2>
          </div>
          <div className="grid3 after">
            {cs.cards.map((card, index) => (
              <div className="card" key={card.title}>
                <span className="num">{index + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>

          <div className="sub">
            <h3>{cs.logTitle}</h3>
            <dl className="log">
              {cs.log.map((entry) => (
                <div key={entry.key}>
                  <dt>{entry.key}</dt>
                  <dd>{entry.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="col">
          <div className="head">
            <h2>{cs.outcomesTitle}</h2>
          </div>
          <ol className="measure after">
            {cs.outcomes.map((outcome, index) => (
              <li key={outcome}>
                <span className="num">{index + 1}</span>
                <span>{outcome}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="nextp">
          <span className="nextp-label">Next project</span>
          <a
            className="name"
            href={`#/project/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(nextProject.slug);
            }}
          >
            {nextProject.title} →
          </a>
          <div className="nextp-actions">
            <a
              className="nextp-link"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open repository / live link ↗
            </a>
            <a
              className="nextp-link"
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              All projects
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
