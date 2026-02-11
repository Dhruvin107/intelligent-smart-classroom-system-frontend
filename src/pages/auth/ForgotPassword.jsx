import React, { useState } from "react";
import "../../styles/auth/ForgotPassword.css";
import { useNavigate, Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("✅ OTP Sent Successfully!");

        localStorage.setItem("resetEmail", email);

        navigate("/otp-verification");
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      alert("Server Error ❌");
      console.log(error);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-box">
        <h2>🔒 Forgot Password</h2>
        <p>Enter your registered email to reset your password</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your university email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Send OTP
          </button>
        </form>

        <div className="forgot-footer">
          <p>
            Remembered your password? <Link to="/">Login Here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
