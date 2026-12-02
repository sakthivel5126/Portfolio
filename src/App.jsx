import { useCallback, useState } from 'react';
import { GraduationCap } from 'lucide-react';

import Navbar        from './components/layout/Navbar';
import Preloader     from './components/ui/Preloader';
import ScrollProgress from './components/ui/ScrollProgress';
import Hero          from './components/home/Hero';
import SectionHeading from './components/ui/SectionHeading';
import ScrollReveal  from './components/ui/ScrollReveal';
import SkillCategoryCard  from './components/about/SkillCategoryCard';
import EducationCard      from './components/about/EducationCard';
import HorizontalTimeline from './components/about/HorizontalTimeline';
import CertificationCarousel from './components/about/CertificationCarousel';
import ProfessionalLinks  from './components/about/ProfessionalLinks';
import ProjectCarousel from './components/projects/ProjectCarousel';
import Timeline           from './components/about/Timeline';
import ResumeViewer       from './components/about/ResumeViewer';
import ContactForm   from './components/contact/ContactForm';

import { profile }       from './data/profile';
import { education }     from './data/education';
import { skillCategories } from './data/skills';
import { projects }      from './data/projects';
import { certifications, experience } from './data/certifications';

import s  from './App.module.css';
import layout from './styles/shared.module.css';

let hasPreloaderFinished = false;

function App() {
  const [showPreloader, setShowPreloader] = useState(() => !hasPreloaderFinished);

  const handlePreloaderComplete = useCallback(() => {
    hasPreloaderFinished = true;
    setShowPreloader(false);
  }, []);

  return (
    <div className={s.page}>
      <Preloader isActive={showPreloader} onComplete={handlePreloaderComplete} />
      <ScrollProgress />
      <Navbar />

      <main className={s.main}>

        {/* ── HERO / LANDING ── */}
        <Hero />

        {/* ── ABOUT ME ── */}
        <section id="about" className={s.sectionWhite}>
          <div className={layout.container}>
            <SectionHeading
              label="About"
              title="Get to Know Me"
              align="center"
            />

            <ScrollReveal>
              <div className={layout.card} style={{ marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.0625rem', lineHeight: 1.85, color: 'var(--color-muted)' }}>
                  {profile.bio}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div
                className={layout.card}
                style={{ borderLeft: '4px solid var(--color-accent)', background: 'var(--color-surface)' }}
              >
                <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>
                  {profile.objective}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className={s.sectionSurface}>
          <div className={layout.container}>
            <SectionHeading
              label="Expertise"
              title="Skills"
              subtitle="Proficiency across languages, frameworks, and tools."
              align="center"
            />
            <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              {skillCategories.map((cat, i) => (
                <SkillCategoryCard key={cat.id} category={cat} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section id="education" className={s.sectionWhite}>
          <div className={layout.container}>
            <SectionHeading
              label="Education"
              title="Academic Background"
              subtitle="My educational journey and foundations."
              align="center"
            />
            <HorizontalTimeline
              items={education}
              icon={GraduationCap}
              minWidth="52.5rem"
              renderCard={(item) => <EducationCard item={item} />}
            />
          </div>
        </section>

        {/* ── TRAINING & CERTIFICATIONS ── */}
        <section id="credentials" className={s.sectionSurface}>
          <div className={layout.container}>
            <SectionHeading
              label="Credentials"
              title="Training & Certifications"
              subtitle="In-plant training programs and industry certifications."
              align="center"
            />

            <div className={s.credentialsBlock}>
              <h3 className={s.subsectionTitle}>Training Undergone</h3>
              <p className={s.subsectionSubtitle}>In-plant training and learning programs completed.</p>
              <Timeline items={experience} />
            </div>

            <div className={s.credentialsBlock}>
              <h3 className={s.subsectionTitle}>Certifications</h3>
              <p className={s.subsectionSubtitle}>Industry-recognised certifications.</p>
              <CertificationCarousel certifications={certifications} />
            </div>
          </div>
        </section>

        {/* ── PROFESSIONAL LINKS ── */}
        <section id="links" className={s.sectionWhite}>
          <div className={layout.container}>
            <SectionHeading
              label="Connect"
              title="Professional Links"
              subtitle="Find me on these platforms."
              align="center"
            />
            <ProfessionalLinks />
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className={s.sectionSurface}>
          <div className={layout.containerNarrow}>
            <SectionHeading
              label="Work"
              title="Projects"
              subtitle="Applications and tools I've built — from concept to deployment."
              align="center"
            />
            <ScrollReveal>
              <ProjectCarousel projects={projects} />
            </ScrollReveal>
          </div>
        </section>

        {/* ── RESUME ── */}
        <section id="resume" className={s.sectionWhite}>
          <div className={layout.containerNarrow}>
            <SectionHeading
              label="Resume"
              title="Resume"
              subtitle="View my resume and read a quick overview."
              align="center"
            />

            <ScrollReveal>
              <div className={layout.card} style={{ maxWidth: '48rem', margin: '0 auto' }}>
                <div className={s.resumeHeader}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {profile.name}
                    </h2>
                    <p style={{ marginTop: '0.25rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                      {[profile.email, profile.phone, profile.location].filter(Boolean).join(' | ')}
                    </p>
                  </div>
                  <ResumeViewer resumePath={profile.resumePath} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                      Summary
                    </h3>
                    <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{profile.bio}</p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>
                      Objective
                    </h3>
                    <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{profile.objective}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className={s.sectionSurface}>
          <div className={layout.container}>
            <ScrollReveal>
              <div style={{ maxWidth: '42rem', margin: '0 auto 3rem', textAlign: 'center' }}>
                <span style={{ display: 'inline-block', marginBottom: '0.75rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
                  Contact
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--color-primary)' }}>
                  Get in touch
                </h2>
                <p style={{ marginTop: '0.75rem', fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>
                  Have a question or opportunity? Send a message and I&apos;ll respond soon.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className={`${layout.card} ${s.contactPanel}`}>
                <div className={s.contactInfoCard}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                    Let&apos;s Connect
                  </h3>
                  <p style={{ marginTop: '1rem', fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>
                    I&apos;m open to collaborations, opportunities, and meaningful conversations.
                  </p>
                </div>
                <ContactForm embedded />
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>

     
    </div>
  );
}

export default App;
