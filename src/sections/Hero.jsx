const Hero = () => {
  return (
    <section className="home" id="home">
      <div className="home-text">
        <h1>Hello, I&apos;m Ramesh 👋</h1>
        <p>
          B.Tech Electronics and Communication graduate from{' '}
          <span className="highlight">DVR & Dr. HS MIC College of Technology</span>
        </p>
        <p>
          Passionate <span className="highlight">Python Full Stack Developer</span> focused on building scalable and user-friendly applications.
        </p>
        <p>Skilled in Python, web development, and modern web technologies.</p>
      </div>
      <div className="profile-img">
        <img src="/profile.jpg" alt="Ramesh Tanuri" />
      </div>
    </section>
  )
}

export default Hero