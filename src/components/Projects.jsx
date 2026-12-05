import useInView from '../hooks/useInView'
import assetUrl from '../assetUrl'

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
    type: 'Full-Stack Project',
    featured: true,
    title: 'Mood Melodies',
    tagline: 'Music that follows your mood.',
    desc: 'Mood Melodies is a full-stack music recommendation web application that uses MediaPipe FaceLandmarker for browser-based facial expression analysis to estimate a user’s mood and recommend matching music from the Jamendo catalog.',
    video: {
      src: '/videos/mood-melodies.mp4',
      title: 'Mood Melodies promotional video',
    },
    outcomesHeading: 'Key Features',
    twoColOutcomes: true,
    outcomes: [
      'Facial Expression Detection — Uses MediaPipe FaceLandmarker in the browser via WebAssembly',
      'Mood Recognition — Estimates mood from facial expression blendshape signals',
      'Mood-Based Music Recommendations — Recommends tracks for detected or selected moods via Jamendo API',
      'Music Player — Provides audio playback controls and interactive queue management',
      'Manual Mood Selection — Allows instant manual mood switching without requiring a camera',
      'Responsive User Interface — Interactive SCSS interface across Listen, Insights, History, and Settings',
    ],
    tech: [
      'React 19',
      'Vite',
      'SCSS',
      'MediaPipe FaceLandmarker',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'Redis',
      'Jamendo API',
    ],
    revealClass: 'reveal-right',
    links: {
      live: 'https://mood-melodies-pi.vercel.app/',
      github: 'https://github.com/chandan-sharma07/Mood-Melodies',
    },
  },
  {
    num: '03',
    type: 'Full-Stack Mobile',
    featured: true,
    title: 'HabitFlow',
    tagline: 'Track less. Understand more. Recover better.',
    desc: 'HabitFlow is a mobile habit-tracking application designed to help users build consistency, monitor progress, understand behavioral patterns, and recover from missed habits.',
    video: {
      src: '/videos/habitflow.mp4',
      poster: '/images/habitflow-poster.jpg',
      title: 'HabitFlow promotional video',
    },
    outcomesHeading: 'Key Features',
    twoColOutcomes: true,
    outcomes: [
      'Daily and Weekly Habit Tracking — Supports binary, quantity, and duration habits across daily or selected-weekday schedules',
      'Habit Streaks and Progress Analytics — Computes current and longest streaks with neutral skips and minimum-target support',
      'AI-Powered Habit Pattern Insights using Gemini — Pairs deterministic pattern detection with read-only Gemini explanations',
      'Recovery Suggestions with user approval — Proposes actionable habit adjustments that require explicit user approval or dismissal',
      'Weekly Habit Reviews — Provides a 7-day completion matrix, per-habit completion rates, and weekly highlights',
      'Reminders and Notification Preferences — Configures per-habit reminder times, quiet hours, and category-level push toggles',
    ],
    tech: [
      'Expo',
      'React Native',
      'TypeScript',
      'Expo Router',
      'NativeWind',
      'TanStack Query',
      'Zustand',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Gemini API',
    ],
    revealClass: 'reveal-left',
    links: {
      github: 'https://github.com/chandan-sharma07/habitflow',
    },
  },
  {
    num: '04',
    type: 'Frontend Project',
    title: 'Apex Gurukul School Website',
    desc: 'A responsive 7-page school website built with React.js, featuring client-side routing, modular component architecture, and cross-device responsive design.',
    outcomes: [
      'Delivered a 7-page website with client-side routing using React Router DOM',
      'Built a reusable, component-based UI system with React-Bootstrap across all breakpoints',
      'Deployed on Vercel with high performance and accessibility',
    ],
    tech: ['React.js', 'React Router DOM', 'React-Bootstrap'],
    revealClass: 'reveal-right',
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
          {PROJECTS.map(({
            num,
            type,
            featured,
            title,
            tagline,
            desc,
            video,
            outcomesHeading,
            twoColOutcomes,
            outcomes,
            tech,
            revealClass,
            links,
          }) => (
            <div
              key={num}
              className={`project-card${featured ? ' project-card--featured' : ''} ${revealClass}${visible ? ' visible' : ''}`}
            >
              <div className="project-left-panel">
                <div className="project-num">{num}</div>
                <div className="project-type">{type}</div>
              </div>
              <div className="project-right-panel">
                <div className="project-header-row">
                  <div className="project-title-group">
                    <h3 className="project-title">{title}</h3>
                    {tagline && <p className="project-tagline">{tagline}</p>}
                  </div>
                  {featured && (
                    <span className="project-featured-badge">
                      <i className="fas fa-star" aria-hidden="true" /> Featured Project
                    </span>
                  )}
                </div>
                <p className="project-desc">{desc}</p>
                {video && (
                  <div className="project-video-wrap">
                    <video
                      className="project-video"
                      controls
                      preload="metadata"
                      loading="lazy"
                      playsInline
                      poster={video.poster ? assetUrl(video.poster) : undefined}
                      width={1920}
                      height={1080}
                      aria-label={video.title}
                    >
                      <source src={assetUrl(video.src)} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
                <div className="project-outcomes-wrap">
                  <h4 className="project-outcomes-heading">
                    {outcomesHeading || 'Key Implementation & Outcomes'}
                  </h4>
                  <ul className={`project-outcomes${twoColOutcomes ? ' project-outcomes--grid' : ''}`}>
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
                      className={`btn ${featured ? 'btn-primary' : 'btn-outline'} btn-sm`}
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
