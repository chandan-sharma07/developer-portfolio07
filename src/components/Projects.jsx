import useInView from '../hooks/useInView'

const PROJECTS = [
  {
    num: '01',
    type: 'Backend Project',
    title: 'CommerceCore API',
    desc: 'A production-grade backend REST API for e-commerce workflows, built with a layered routes-services-repositories architecture across MySQL for ACID transactions and MongoDB for catalog flexibility.',
    outcomes: [
      'ACID-safe MySQL order transactions with stock validation and atomic rollback on failure',
      'JWT authentication with short-lived access tokens, rotating refresh tokens, and RBAC',
      'Redis caching on product catalog listings with query-based cache invalidation',
      'Docker Compose containerization with Jest and Supertest integration tests',
    ],
    tech: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Redis', 'JWT', 'Docker', 'Jest'],
    revealClass: 'reveal-left',
    links: {
      apiDocs: 'https://github.com/chandan-sharma07/CommerceCore-API#api-documentation',
      github: 'https://github.com/chandan-sharma07/CommerceCore-API',
    },
  },
  {
    num: '02',
    type: 'Frontend + API Project',
    title: 'Face Detection Music System',
    desc: 'A responsive full-stack web application that recommends music based on real-time facial expressions, featuring custom REST API endpoints, JWT authentication, and interactive animations.',
    outcomes: [
      'Designed REST API endpoints to process facial-expression inputs and return matched tracks',
      'Implemented JWT-based authentication covering login and signup flows for personalized sessions',
      'Built a responsive React.js interface with Framer Motion animations across devices',
    ],
    tech: ['React.js', 'REST APIs', 'JWT', 'Framer Motion'],
    revealClass: 'reveal-right',
    links: {
      live: 'https://mood-melodies-pi.vercel.app',
      github: 'https://github.com/chandan-sharma07/Mood-Melodies',
    },
  },
  {
    num: '03',
    type: 'Frontend Project',
    title: 'Apex Gurukul School Website',
    desc: 'A responsive 7-page school website built with React.js, featuring client-side routing, modular component architecture, and cross-device responsive design.',
    outcomes: [
      'Delivered a 7-page website with client-side routing using React Router DOM',
      'Built a reusable, component-based UI system with React-Bootstrap across all breakpoints',
      'Deployed on Vercel with high performance and accessibility',
    ],
    tech: ['React.js', 'React Router DOM', 'React-Bootstrap'],
    revealClass: 'reveal-left',
    links: {
      live: 'https://ninecodedot.vercel.app',
      github: 'https://github.com/chandan-sharma07/playSchool',
    },
  },
]

export default function Projects() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="projects" className="section projects-section" ref={ref}>
      <div className="container">
        <h2 className={`section-title reveal${visible ? ' visible' : ''}`}>
          Featured <span className="accent">Projects</span>
        </h2>
        <div className="projects-grid">
          {PROJECTS.map(({ num, type, title, desc, outcomes, tech, revealClass, links }) => (
            <div key={num} className={`project-card ${revealClass}${visible ? ' visible' : ''}`}>
              <div className="project-left-panel">
                <div className="project-num">{num}</div>
                <div className="project-type">{type}</div>
              </div>
              <div className="project-right-panel">
                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{desc}</p>
                <div className="project-outcomes-wrap">
                  <h4 className="project-outcomes-heading">Key Implementation &amp; Outcomes</h4>
                  <ul className="project-outcomes">
                    {outcomes.map((o, i) => (
                      <li key={i} className="outcome-item">
                        <span className="outcome-bullet" aria-hidden="true" />
                        <span className="outcome-text">{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="tech-tags">
                  {tech.map(t => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {links?.live && (
                    <a
                      href={links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <i className="fas fa-external-link-alt" /> Live Demo
                    </a>
                  )}
                  {links?.apiDocs && (
                    <a
                      href={links.apiDocs}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <i className="fas fa-file-code" /> API Docs
                    </a>
                  )}
                  {links?.github && (
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <i className="fab fa-github" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
