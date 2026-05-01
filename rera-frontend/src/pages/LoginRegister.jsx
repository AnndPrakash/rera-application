import { useState } from "react";
import { Link } from "react-router-dom";

function LoginRegister() {
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="page">
      <h1>Register / Login with OTP</h1>

      <div className="formCard">
        <label>Mobile Number</label>
        <input
          type="text"
          placeholder="Enter mobile number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        {!otpSent ? (
          <button onClick={() => setOtpSent(true)}>Send OTP</button>
        ) : (
          <>
            <label>Enter OTP</label>
            <input type="text" placeholder="Enter OTP" />

            <Link to="/payment">
              <button>Verify OTP</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginRegister;
