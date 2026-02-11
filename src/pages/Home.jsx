import "./Home.css";
const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="home">
        <div className="home-overlay">
          <h1>Hey,Welcome to GMRIT</h1>
          <h2>Happy to be part of GMRIT</h2>
          <p>
            Let’s explore our college, blocks, facilities and find faculty & lab
            availability easily.
          </p>

          <p className="scroll-text">Scroll to explore ↓</p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>What You Can Do</h2>

        <div className="feature-cards">
          <div className="feature-card">
            <h3>Campus Navigation</h3>
            <p>
              Explore academic blocks, hostels, sports arenas and all facilities
              inside the campus easily.
            </p>
          </div>

          <div className="feature-card">
            <h3>Faculty Availability</h3>
            <p>
              Check whether a faculty is available before visiting their cabin
              and save your time.
            </p>
          </div>

          <div className="feature-card">
            <h3>Lab Availability</h3>
            <p>
              Know if a lab is free or occupied in advance without roaming
              around the campus.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>GMR Institute of Technology</h3>
        <p>
          Smart Campus Navigation System designed to help students, faculty, and
          visitors explore and utilize campus resources efficiently.
        </p>
        <span>© 2026 GMRIT. All rights reserved.</span>
      </footer>
    </>
  );
};

export default Home;
