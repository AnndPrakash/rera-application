import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

function StudentDashboard() {
  const progressData = [
    { week: "Week 1", video: 80, assessment: 60 },
    { week: "Week 2", video: 65, assessment: 50 },
    { week: "Week 3", video: 90, assessment: 75 },
    { week: "Week 4", video: 100, assessment: 85 },
  ];

  return (
    <div className="dashboardPage">
      <div className="dashboardHeader">
        <div>
          <p className="badge">Student Learning Dashboard</p>
          <h1>Welcome back, Student 👋</h1>
          <p>
            Track your RERA course videos, assessments and certificate status.
          </p>
        </div>

        <Link to="/content">
          <button>Continue Learning</button>
        </Link>
      </div>

      <div className="dashboardGrid">
        <div className="dashboardCard">
          <h3>Video Completion</h3>
          <p className="bigText">84%</p>
          <span>Based on watched lessons</span>
        </div>

        <div className="dashboardCard">
          <h3>Assessment Score</h3>
          <p className="bigText">68%</p>
          <span>Average quiz performance</span>
        </div>

        <div className="dashboardCard">
          <h3>Certificate Status</h3>
          <p className="bigText">Pending</p>
          <span>Complete 80% course to unlock</span>
        </div>
      </div>

      <div className="dashboardLayout">
        <div className="card graphCard">
          <h2>Video vs Assessment Progress</h2>

          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="video" name="Video %" />
              <Line type="monotone" dataKey="assessment" name="Assessment %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>Next Steps</h2>
          <ul className="taskList">
            <li>Watch Week 3 video</li>
            <li>Complete Week 3 assessment</li>
            <li>Check progress graph</li>
            <li>Download certificate after completion</li>
          </ul>

          <div className="buttons">
            <Link to="/assessment">
              <button>Take Assessment</button>
            </Link>

            <Link to="/certificate">
              <button className="outline">Certificate</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
