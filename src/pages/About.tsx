import { Compass, Target } from 'lucide-react';
import { useLang } from '../i18n';
import { values, process } from '../data/content';
import { CtaBand, PageHero, SectionHead } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';

export default function About() {
  const { t, tr } = useLang();
  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} lead={t.about.lead} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container split">
          <Reveal className="media-frame" style={{ aspectRatio: '16 / 10' }}>
            <Img src="/images/brand/banner" alt="MORVEX — Engineering the Future" sizes="(max-width: 920px) 100vw, 50vw" />
          </Reveal>
          <Reveal style={{ display: 'grid', gap: 18 }}>
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>{t.about.storyTitle}</h2>
            <p className="lead" style={{ fontSize: 17 }}>
              {t.about.story1}
            </p>
            <p className="lead" style={{ fontSize: 17 }}>
              {t.about.story2}
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container grid grid-2">
          <Reveal className="card value-card">
            <span className="icon-box">
              <Compass />
            </span>
            <h3 style={{ fontSize: '1.4rem' }}>{t.about.visionTitle}</h3>
            <p style={{ fontSize: 16 }}>{t.about.vision}</p>
          </Reveal>
          <Reveal className="card value-card" delay={100}>
            <span className="icon-box">
              <Target />
            </span>
            <h3 style={{ fontSize: '1.4rem' }}>{t.about.missionTitle}</h3>
            <p style={{ fontSize: 16 }}>{t.about.mission}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t.about.valuesEyebrow} title={t.about.valuesTitle} />
          <div className="grid grid-3">
            {values.map((v, i) => (
              <Reveal key={v.title.en} delay={(i % 3) * 80} className="card value-card">
                <span className="muted" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  0{i + 1}
                </span>
                <h3>{tr(v.title)}</h3>
                <p>{tr(v.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} lead={t.home.processLead} />
          <div className="process">
            {process.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) * 70} className="card process__step">
                <span className="n">{s.n}</span>
                <h3>{tr(s.title)}</h3>
                <p>{tr(s.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
