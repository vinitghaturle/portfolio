import { useEffect, useState } from 'react';
import { ThemeToggle } from '../ThemeToggle';
import { WorkSection } from '../WorkSection';
import { WordsSection } from '../WordsSection';
import { ProjectCaseStudy } from '../ProjectCaseStudy';
import { ImageModal } from '../ImageModal';
import { FOOTER_LINKS, PROFILE_IMAGE, WORK_ITEMS } from '../../data/portfolioData';

function getInitialTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') {
    return attr;
  }
  return 'light';
}

function getSlugFromHash() {
  const match = window.location.hash.match(/^#\/project\/([^/]+)$/);
  return match ? match[1] : null;
}

export function MinimalPortfolio() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSlug, setActiveSlug] = useState(getSlugFromHash);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSlug(getSlugFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeProject = WORK_ITEMS.find((item) => item.slug === activeSlug) || null;

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Vinit G. Ghaturle`
      : 'Vinit G. Ghaturle — Software Development Engineer';
  }, [activeProject]);

  const openProject = (slug) => {
    window.location.hash = `#/project/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goHome = () => {
    window.location.hash = '#/';
    setActiveSlug(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
      <div className="grain light" aria-hidden="true" />
      <div className="grain dark" aria-hidden="true" />

      {activeProject ? (
        <ProjectCaseStudy
          project={activeProject}
          onBack={goHome}
          onSelectProject={openProject}
        />
      ) : (
        <main>
          <div className="top rv">
            <button
              type="button"
              className="me-btn"
              aria-label="View full profile photo"
              onClick={() => setProfileOpen(true)}
            >
              <img
                className="me"
                src={PROFILE_IMAGE}
                alt="Vinit G. Ghaturle"
                width="48"
                height="48"
              />
            </button>
            <ThemeToggle theme={theme} onChange={setTheme} />
          </div>

          <div className="rv" style={{ animationDelay: '.08s' }}>
            <h1>Hey, I’m Vinit</h1>
            <p className="role">a software developer and engineering student.</p>
          </div>

          <nav
            className="hero-links rv"
            aria-label="Contact and profiles"
            style={{ animationDelay: '.12s' }}
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="about rv" style={{ animationDelay: '.16s' }}>
            <p>
              Data Science &amp; CS undergraduate at{' '}
              <span className="hl a">GHRCE Nagpur</span> (Class of 2028, 8.99
              CGPA), enjoy building simple, reliable tools that help people get work done faster.
            </p>
            <p>
              Currently Organizer at <span className="hl b">GDGoC GHRCE</span>{' '}
              and Technical Team Lead at Nexus GHRCE — shipping production
              systems like{' '}
              <a
                className="hl b"
                href="#/project/apexai"
                onClick={(e) => {
                  e.preventDefault();
                  openProject('apexai');
                }}
              >
                ApexAI
              </a>{' '}
              and{' '}
              <a
                className="hl b"
                href="#/project/nexus-crm"
                onClick={(e) => {
                  e.preventDefault();
                  openProject('nexus-crm');
                }}
              >
                NEXUS CRM
              </a>
              .
            </p>
            <p>
              Targeting Software Development Engineer (SDE) roles & internships where I
              can own complex backend, distributed, and full-stack systems.
            </p>
          </div>

          <hr className="rule rv" style={{ animationDelay: '.24s' }} />

          <WorkSection onSelectProject={openProject} />

          <hr className="rule rv" style={{ animationDelay: '.36s' }} />

          <WordsSection />

          <hr className="rule rv" style={{ animationDelay: '.44s' }} />

          <div className="go rv" style={{ animationDelay: '.48s' }}>
            <a
              href="https://github.com/vinitghaturle"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile →
            </a>
          </div>
        </main>
      )}

      {profileOpen && (
        <ImageModal
          src={PROFILE_IMAGE}
          alt="Vinit G. Ghaturle"
          onClose={() => setProfileOpen(false)}
        />
      )}
    </>
  );
}
