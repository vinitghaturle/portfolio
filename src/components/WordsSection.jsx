import { EXPERIENCE_AND_HIGHLIGHTS } from '../data/portfolioData';

export function WordsSection() {
  return (
    <section className="rv" style={{ animationDelay: '.4s' }}>
      <h2>Experience &amp; background</h2>
      <ul className="words">
        {EXPERIENCE_AND_HIGHLIGHTS.map((item) => (
          <li key={item.title}>
            <blockquote>
              <p>{item.body}</p>
              <cite>
                <b>{item.title}</b> · {item.period}
              </cite>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
