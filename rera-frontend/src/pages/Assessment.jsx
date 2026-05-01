import { Link } from "react-router-dom";

function Assessment() {
  return (
    <div className="page">
      <h1>Assessment</h1>

      <div className="card">
        <h2>Question 1</h2>
        <p>What is the main purpose of RERA?</p>

        <label>
          <input type="radio" name="q1" /> To regulate real estate sector
        </label>

        <label>
          <input type="radio" name="q1" /> To regulate banking sector
        </label>

        <label>
          <input type="radio" name="q1" /> To regulate education sector
        </label>

        <br />
        <br />

        <Link to="/progress">
          <button>Submit Assessment</button>
        </Link>
      </div>
    </div>
  );
}

export default Assessment;
