import { Link } from "react-router-dom";

function WeekContent() {
  const weeks = [
    "Week 1 - Introduction to RERA",
    "Week 2 - Registration Process",
    "Week 3 - Buyer and Builder Rights",
    "Week 4 - Compliance and Case Studies",
  ];

  return (
    <div className="page">
      <h1>Week-wise Course Content</h1>

      <div className="contentList">
        {weeks.map((week, index) => (
          <div className="card" key={index}>
            <h2>{week}</h2>
            <p>Video Duration: 45 minutes</p>
            <button>Watch Video</button>
          </div>
        ))}
      </div>

      <Link to="/assessment">
        <button>Go to Assessment</button>
      </Link>
    </div>
  );
}

export default WeekContent;
