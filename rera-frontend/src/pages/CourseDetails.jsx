import { Link } from "react-router-dom";

function CourseDetails() {
  return (
    <div className="page">
      <h1>RERA Certification Course Details</h1>

      <div className="card">
        <h2>Course Overview</h2>
        <p>
          This course helps students understand RERA concepts, real estate
          rules, documentation, compliance, registration process and practical
          case studies.
        </p>

        <h3>What you will get:</h3>
        <ul>
          <li>Week-wise video content</li>
          <li>Assessment after each module</li>
          <li>Progress tracking</li>
          <li>Certificate after completion</li>
          <li>Hindi, English and Punjabi language support</li>
        </ul>

        <h3>Course Fee: ₹999</h3>

        <Link to="/login">
          <button>Register Now</button>
        </Link>
      </div>
    </div>
  );
}

export default CourseDetails;
