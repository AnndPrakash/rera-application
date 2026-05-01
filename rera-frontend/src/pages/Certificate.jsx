function Certificate() {
  return (
    <div className="page">
      <h1>Certificate Download</h1>

      <div className="certificateBox">
        <h2>Certificate of Completion</h2>
        <p>This is certified that</p>
        <h1>Student Name</h1>
        <p>has successfully completed</p>
        <h2>RERA Certification Course</h2>
        <p>Powered by Jubisoft Technologies</p>
      </div>

      <button onClick={() => window.print()}>
        Download / Print Certificate
      </button>
    </div>
  );
}

export default Certificate;
