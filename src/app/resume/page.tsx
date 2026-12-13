import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, SkillItem } from '../../config/site';
import TechIcon, { hasTechIcon } from '../../components/common/TechIcon';

export const metadata: Metadata = {
  title: 'Resume — Front-End Developer',
  description: siteConfig.metaDescription,
  alternates: {
    canonical: 'https://mostafa-wahba.vercel.app/resume',
  },
  openGraph: {
    title: `Resume | ${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.metaDescription,
    url: 'https://mostafa-wahba.vercel.app/resume',
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Resume | ${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.metaDescription,
    images: ['/logo.png'],
  },
};

const SKILL_CATEGORIES = [
  'Frontend',
  'State',
  'Styling',
  'WordPress',
  'Backend & APIs',
  'Testing',
  'Optimization',
  'Tools',
] as const;

export default function ResumePage() {
  const { personalInfo, stats, skills, experience, education } = siteConfig;

  const groupedSkills: { category: string; items: SkillItem[] }[] = SKILL_CATEGORIES.map(
    (category) => ({
      category,
      items: skills.filter((s) => s.tag === category),
    })
  ).filter((group) => group.items.length > 0);

  return (
    <section className="about resume-compact at-top" aria-labelledby="resume-title">
      {/* Page Title Starts */}
      <section className="title-section text-left text-sm-center revealator-slideup revealator-once revealator-delay1 no-transform revealator-within">
        <h1 id="resume-title">ABOUT <span>ME</span></h1>
        <span className="title-bg" aria-hidden="true">Resume</span>
      </section>
      {/* Page Title Ends */}

      {/* Main Content Starts */}
      <section className="main-content revealator-slideup revealator-once revealator-delay1 no-transform revealator-partially-above revealator-within">
        <div className="container">
          {/* Top Section: Summary + Personal Info (Left) | Stats + Buttons (Right) */}
          <div className="row align-items-center g-4">
            <article className="col-12 col-lg-7" aria-label="Personal Information">
              <h2 className="text-uppercase custom-title mb-2 ft-wt-600 h3">personal info</h2>

              <div className="d-block d-sm-none mb-3 text-center">
                <div className="main-img-mobile mx-auto">
                  <Image
                    src={siteConfig.avatar}
                    alt={siteConfig.name}
                    className="main-img-mobile-photo"
                    title={siteConfig.name}
                    priority
                    width={200}
                    height={200}
                  />
                </div>
              </div>

              <p className="resume-summary open-sans-font">{siteConfig.shortBio}</p>

              <ul className="about-list resume-info-grid list-unstyled open-sans-font">
                <li>
                  <span className="title">Location :</span>{' '}
                  <strong className="value">{personalInfo.address}</strong>
                </li>
                <li>
                  <span className="title">Nationality :</span>{' '}
                  <strong className="value">{personalInfo.nationality}</strong>
                </li>
                <li>
                  <span className="title">Availability :</span>{' '}
                  <strong className="value">{personalInfo.availability}</strong>
                </li>
                <li>
                  <span className="title">Languages :</span>{' '}
                  <strong className="value">{personalInfo.languages}</strong>
                </li>
                <li>
                  <span className="title">Phone :</span>{' '}
                  <span className="value">
                    <a
                      href={`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`}
                      className="resume-info-link"
                      aria-label={`Call ${personalInfo.phone}`}
                    >
                      {personalInfo.phone}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="title">Email :</span>{' '}
                  <span className="value">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="resume-info-link"
                      aria-label={`Email ${personalInfo.email}`}
                    >
                      {personalInfo.email}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="title">LinkedIn :</span>{' '}
                  <span className="value">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resume-info-link"
                      aria-label="Visit LinkedIn profile"
                    >
                      mostafa-wahba-dev
                    </a>
                  </span>
                </li>
                <li>
                  <span className="title">GitHub :</span>{' '}
                  <span className="value">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resume-info-link"
                      aria-label="Visit GitHub profile"
                    >
                      mustafa1912
                    </a>
                  </span>
                </li>
              </ul>
            </article>

            {/* Right Column: Stats + Action Buttons */}
            <aside className="col-12 col-lg-5 mt-3 mt-lg-0" aria-label="Professional Statistics and Actions">
              <div className="row">
                {stats.map((stat, idx) => (
                  <div key={idx} className="col-6 mb-3">
                    <div className="box-stats with-margin">
                      <span className="top"></span>
                      <span className="bottom"></span>
                      <span className="right"></span>
                      <span className="left"></span>
                      <h3 className="poppins-font position-relative">{stat.value}</h3>
                      <p className="open-sans-font m-0 position-relative text-uppercase">
                        {stat.label.split(' ')[0]}{' '}
                        <span className="d-block">{stat.label.split(' ').slice(1).join(' ')}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="resume-cta-row">
                <a
                  className="button"
                  href="/Mostafa_Wahba_Frontend_Developer_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mostafa_Wahba_Frontend_Developer_CV.pdf"
                  aria-label="Download my Curriculum Vitae in PDF format"
                >
                  <span className="button-text">Download CV</span>
                  <span className="button-icon fa fa-download" aria-hidden="true"></span>
                </a>
                <Link
                  className="button"
                  href="/contact"
                  aria-label="Contact Me"
                >
                  <span className="button-text">Contact Me</span>
                  <span className="button-icon fa fa-paper-plane" aria-hidden="true"></span>
                </Link>
              </div>
            </aside>
          </div>

          <hr className="separator" />

          {/* Skills Section Starts (1 card per category) */}
          <section className="row" aria-labelledby="skills-heading">
            <div className="col-12">
              <h2 id="skills-heading" className="text-uppercase mb-3 text-left text-sm-center custom-title ft-wt-600 h3">
                MY SKILLS
              </h2>
            </div>
            <div className="col-12">
              <div className="skills-cat-grid">
                {groupedSkills.map(({ category, items }) => (
                  <article key={category} className="skill-card skill-cat-card visible">
                    <h3 className="skill-cat-title poppins-font">{category}</h3>
                    <div className="skill-chip-list">
                      {items.map((skill) => (
                        <span key={skill.label} className="skill-chip">
                          {hasTechIcon(skill.label) && (
                            <TechIcon name={skill.label} size={15} className="skill-chip-icon" />
                          )}
                          <span>{skill.label}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          {/* Skills Section Ends */}

          <hr className="separator" />

          {/* Experience Section Starts (2 cards per row: col-12 col-lg-6) */}
          <section className="row" aria-labelledby="experience-heading">
            <div className="col-12">
              <h2 id="experience-heading" className="text-uppercase mb-3 text-left text-sm-center custom-title ft-wt-600 h3">
                EXPERIENCE
              </h2>
            </div>
            <div className="col-12">
              <div className="row">
                {experience.map((item, idx) => (
                  <div key={idx} className="col-12 col-lg-6 mb-3 d-flex">
                    <article className="exp-card exp-timeline-card w-100">
                      <div className="exp-card-header">
                        <div className="exp-card-heading-group">
                          <div className="exp-card-icon-box" aria-hidden="true">
                            <i className="fa fa-briefcase"></i>
                          </div>
                          <div className="exp-card-title-row">
                            <h3 className="exp-card-title poppins-font">{item.title}</h3>
                            <span className="exp-card-place">
                              <i className="fa fa-building-o" aria-hidden="true"></i>
                              <span>{item.place}</span>
                            </span>
                          </div>
                        </div>
                        <div className="exp-card-badges">
                          <span className="exp-time-badge">
                            <i className="fa fa-calendar-o" aria-hidden="true"></i>
                            {item.time}
                          </span>
                          {item.type && (
                            <span className="exp-type-badge">{item.type}</span>
                          )}
                        </div>
                      </div>

                      {item.bullets && item.bullets.length > 0 ? (
                        <ul className="exp-card-desc open-sans-font">
                          {item.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        item.description && (
                          <p className="exp-card-desc open-sans-font">{item.description}</p>
                        )
                      )}

                      {item.skills && item.skills.length > 0 && (
                        <div className="exp-card-skills" aria-label="Skills applied">
                          {item.skills.map((skill, sIdx) => (
                            <span key={sIdx} className="exp-skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>
          {/* Experience Section Ends */}

          <hr className="separator" />

          {/* Education & Certifications Section Starts (3-col desktop, 2-col tablet, 1-col mobile) */}
          <section className="row" aria-labelledby="education-heading">
            <div className="col-12">
              <h2 id="education-heading" className="text-uppercase mb-3 text-left text-sm-center custom-title ft-wt-600 h3">
                EDUCATION <span>&amp;</span> CERTIFICATIONS
              </h2>
            </div>
            <div className="col-12">
              <div className="edu-grid">
                {education.map((item, idx) => {
                  const year = item.time.match(/\d{4}/)?.[0] || item.time;
                  return (
                    <article key={idx} className="edu-card">
                      <div className="edu-card-header">
                        <div className="edu-card-icon-box" aria-hidden="true">
                          <i className="fa fa-graduation-cap"></i>
                        </div>
                        <span className="edu-time-badge">
                          <i className="fa fa-calendar-o" aria-hidden="true"></i>
                          {year}
                        </span>
                      </div>

                      <h3 className="edu-card-title poppins-font">{item.title}</h3>

                      <div className="edu-card-place">
                        <i className="fa fa-university" aria-hidden="true"></i>
                        <span>{item.place}</span>
                      </div>

                      {item.certificateUrl && (
                        <div className="edu-card-footer">
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="edu-cert-link"
                            aria-label={`View verified certificate for ${item.title}`}
                          >
                            <span>View Certificate</span>
                            <i className="fa fa-external-link" aria-hidden="true"></i>
                          </a>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
          {/* Education & Certifications Section Ends */}
        </div>
      </section>
    </section>
  );
}
