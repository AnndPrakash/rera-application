function AdminPanel() {
  return (
    <div className="adminPage">
      <div className="adminHeader">
        <div>
          <span className="adminBadge">Admin Dashboard</span>
          <h1>Admin Panel</h1>
          <p>Manage students, courses, certificates and course content.</p>
        </div>
        <button className="adminPrimaryBtn">+ New Course</button>
      </div>

      <div className="adminStatsGrid">
        <div className="adminStatCard">
          <span>Total Students</span>
          <h2>120</h2>
          <p>Active enrolled learners</p>
        </div>

        <div className="adminStatCard">
          <span>Total Courses</span>
          <h2>5</h2>
          <p>Published certification courses</p>
        </div>

        <div className="adminStatCard">
          <span>Certificates Issued</span>
          <h2>80</h2>
          <p>Successfully completed users</p>
        </div>
      </div>

      <div className="adminContentGrid">
        <div className="adminFormCard">
          <h2>Add Course Content</h2>
          <p>Add weekly videos and assessment details.</p>

          <div className="adminForm">
            <input type="text" placeholder="Week Title" />
            <input type="text" placeholder="Video URL" />
            <input type="text" placeholder="Assessment Title" />
            <button>Add Content</button>
          </div>
        </div>

        <div className="adminInfoCard">
          <h2>Quick Actions</h2>
          <button className="outlineBtn">View Students</button>
          <button className="outlineBtn">Manage Courses</button>
          <button className="outlineBtn">Download Reports</button>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
