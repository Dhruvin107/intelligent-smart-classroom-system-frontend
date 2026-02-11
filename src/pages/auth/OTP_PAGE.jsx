import React, { useState } from "react";
import "../../styles/auth/OTP_PAGE.css";
import { useNavigate } from "react-router-dom";

const OTP_PAGE = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Get the email stored from Forgot Password
  const email = localStorage.getItem("resetEmail");

  if (!email) {
    // If email is missing, redirect to forgot password
    navigate("/forgot-password");
  }

  // Handle input change
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Focus next input
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  // Submit OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");
    if (enteredOtp.length < 4) {
      setError("❌ Please enter all 4 digits of OTP");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "http://localhost:5000/api/auth/verify-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp: enteredOtp }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("✅ OTP Verified Successfully!");
        navigate("/change-password"); // Navigate to Set Password page
      } else {
        setError(data.message || "Invalid OTP ❌");
      }
    } catch (err) {
      console.error(err);
      setError("Server Error ❌");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "http://localhost:5000/api/auth/resend-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("🔄 New OTP sent successfully!");
        setOtp(["", "", "", ""]); // Clear inputs
      } else {
        setError(data.message || "Failed to resend OTP ❌");
      }
    } catch (err) {
      console.error(err);
      setError("Server Error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-box">
        <h2>🔑 OTP Verification</h2>
        <p>Enter the 4-digit OTP sent to your registered email.</p>

        <form onSubmit={handleSubmit}>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
                autoComplete="one-time-code"
              />
            ))}
          </div>

          {error && <p className="otp-error">{error}</p>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div className="otp-footer">
          <p>
            Didn't receive OTP? <span onClick={handleResend}>Resend OTP</span>
          </p>
          <p>
            Back to <a href="/login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTP_PAGE;
