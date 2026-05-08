import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../../api/interceptor";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
        await api.post('auth/forgot-password', { email });
        setSent(true);
    } catch (error) {
        console.error('Error:', error.response?.data?.message || error.message);
    } finally {
        setLoading(false);
    }
};

  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light"
      style={{ minHeight: "100vh" }}
    >
      <div className="w-100" style={{ maxWidth: "420px" }}>

        {/* Brand */}
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center bg-primary rounded-3 mb-3"
            style={{ width: "52px", height: "52px" }}
          >
            <i className="fas fa-key text-white fs-5"></i>
          </div>
          <h4 className="fw-bold mb-0">Forgot Password?</h4>
          <p className="text-muted small">
            No worries, we'll send you reset instructions.
          </p>
        </div>

        {/* Card */}
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-4">

            {/* Success State */}
            {sent ? (
              <div className="text-center py-3">
                <div
                  className="d-inline-flex align-items-center justify-content-center bg-success-subtle rounded-circle mb-3"
                  style={{ width: "64px", height: "64px" }}
                >
                  <i className="fas fa-circle-check text-success fs-3"></i>
                </div>
                <h6 className="fw-bold mb-1">Check your email</h6>
                <p className="text-muted small mb-4">
                  We've sent a password reset link to <strong>{email}</strong>
                </p>
                <Link to="/login" className="btn btn-outline-secondary rounded-3 w-100">
                  <i className="fas fa-arrow-left me-2"></i>Back to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                {/* Email */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 rounded-start-3">
                      <i className="fas fa-envelope text-muted"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control border-start-0 rounded-end-3"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 rounded-3 py-2 fw-semibold text-white mb-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane me-2"></i>Send Reset Link
                    </>
                  )}
                </button>

                {/* Back to Login */}
                <Link
                  to="/login"
                  className="btn btn-outline-secondary w-100 rounded-3 py-2"
                >
                  <i className="fas fa-arrow-left me-2"></i>Back to Login
                </Link>

              </form>
            )}

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-muted small mt-4">
          © 2026 TaskManager. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default ForgotPassword;