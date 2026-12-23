import { useRef, useState } from 'react';
import { WORK_ITEMS } from '../data/portfolioData';

function WorkCard({ item, onSelect }) {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);

  const handleEnter = () => {
    if (item.still || !item.video) return;
    const video = videoRef.current;
    if (!video) return;

    if (!video.src) {
      video.src = item.video;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setActive(true))
        .catch(() => {
          setActive(false);
        });
    } else {
      setActive(true);
    }
  };

  const handleLeave = () => {
    if (item.still) return;
    setActive(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
  };

  const className = [item.still ? 'still' : '', active ? 'on' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <li
      className={className || undefined}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      <a
        href={`#/project/${item.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(item.slug);
        }}
      >
        <div className="shot">
          <img src={item.image} alt={item.title} loading="lazy" />
          {!item.still && item.video && (
            <video ref={videoRef} muted loop playsInline preload="none" />
          )}
        </div>
        <b>{item.title}</b>
        <span>{item.description}</span>
      </a>
    </li>
  );
}

export function WorkSection({ onSelectProject }) {
  return (
    <section className="rv" style={{ animationDelay: '.3s' }}>
      <h2>Selected projects</h2>
      <ul className="work">
        {WORK_ITEMS.map((item) => (
          <WorkCard key={item.slug} item={item} onSelect={onSelectProject} />
        ))}
      </ul>
    </section>
  );
}
