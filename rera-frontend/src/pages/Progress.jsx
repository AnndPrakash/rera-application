import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { Link } from "react-router-dom";

function Progress() {
  const data = [
    { week: "Week 1", video: 80, assessment: 60 },
    { week: "Week 2", video: 90, assessment: 70 },
    { week: "Week 3", video: 75, assessment: 65 },
    { week: "Week 4", video: 100, assessment: 85 },
  ];

  return (
    <div className="page">
      <h1>Progress Graph</h1>

      <div className="card graphBox">
        <LineChart width={700} height={350} data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line type="monotone" dataKey="video" name="Video Progress %" />
          <Line
            type="monotone"
            dataKey="assessment"
            name="Assessment Progress %"
          />
        </LineChart>
      </div>

      <Link to="/certificate">
        <button>Download Certificate</button>
      </Link>
    </div>
  );
}

export default Progress;
