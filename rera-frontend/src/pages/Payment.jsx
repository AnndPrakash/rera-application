import { Link } from "react-router-dom";

function Payment() {
  return (
    <div className="page">
      <h1>Payment Page</h1>

      <div className="card">
        <h2>RERA Certification Course</h2>
        <p>Course Fee: ₹999</p>
        <p>Payment Mode: UPI / Card / Net Banking</p>

        <Link to="/dashboard">
          <button>Pay Now</button>
        </Link>
      </div>
    </div>
  );
}

export default Payment;
