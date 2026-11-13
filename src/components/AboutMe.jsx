import useInView from '../hooks/useInView'

export default function AboutMe() {
  const [ref, visible] = useInView(0.1)

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="container">
        <div className={`about-single-wrap reveal${visible ? ' visible' : ''}`}>
          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>
          <div className="about-single-card">
            <p className="about-lead-text">
              I am a Computer Science Engineering graduate with an interest in backend development and full-stack application development.
            </p>
            <p className="about-lead-text">
              I enjoy designing REST APIs, working with relational and NoSQL databases, implementing authentication systems, and understanding how different parts of an application communicate.
            </p>
            <p className="about-lead-text">
              Through projects like CommerceCore API and Mood Melodies, I have gained practical experience in developing backend services, integrating databases, and building complete web applications.
            </p>
            <p className="about-lead-text">
              I continuously work on improving my problem-solving skills, writing maintainable code, and understanding software engineering fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
