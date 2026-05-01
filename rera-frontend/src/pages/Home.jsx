import { Link } from "react-router-dom";

function Home({ t }) {
  return (
    <>
      <section className="heroPro">
        <div className="heroContent">
          <p className="badge">Online Certification Course</p>
          <h1>{t.title}</h1>
          <p>
            Master RERA rules, registration process, compliance, buyer-builder
            rights, documentation, and practical case studies through structured
            weekly learning.
          </p>

          <div className="heroActions">
            <Link to="/login">
              <button>Enroll Now</button>
            </Link>
            <Link to="/course">
              <button className="outline">View Curriculum</button>
            </Link>
          </div>

          <div className="stats">
            <div>
              <h3>4 Weeks</h3>
              <p>Structured Course</p>
            </div>
            <div>
              <h3>10+ Videos</h3>
              <p>HD Learning</p>
            </div>
            <div>
              <h3>Certificate</h3>
              <p>After Completion</p>
            </div>
          </div>
        </div>

        <div className="coursePreview">
          <div className="previewHeader">
            <span>Featured Course</span>
            <strong>₹999</strong>
          </div>

          <h2>RERA Certification Program</h2>
          <p>Video lessons, assessments, progress graph and certificate.</p>

          <ul>
            <li>✔ Week-wise video content</li>
            <li>✔ Assessment after modules</li>
            <li>✔ Student dashboard</li>
            <li>✔ Hindi, English, Punjabi support</li>
          </ul>

          <Link to="/payment">
            <button className="fullBtn">Start Learning</button>
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Why Choose This Course?</h2>

        <div className="featureGrid">
          <div className="featureCard">
            <h3>Practical Learning</h3>
            <p>
              Learn RERA concepts with real-world examples and case studies.
            </p>
          </div>

          <div className="featureCard">
            <h3>Track Progress</h3>
            <p>Separate tracking for video completion and assessment score.</p>
          </div>

          <div className="featureCard">
            <h3>Certificate</h3>
            <p>
              Download certificate after completing required course progress.
            </p>
          </div>
        </div>
      </section>

      <section className="section lightSection">
        <h2>Course Journey</h2>

        <div className="flowGrid">
          {[
            "Home",
            "Course Details",
            "OTP Login",
            "Payment",
            "Dashboard",
            "Video Content",
            "Assessment",
            "Progress Graph",
            "Certificate",
          ].map((item, index) => (
            <div className="flowItem" key={index}>
              <span>{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
