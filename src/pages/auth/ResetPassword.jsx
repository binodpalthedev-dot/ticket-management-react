import { Link } from "react-router-dom";

const ResetPassword = () => {
  return (
    <div className="login-page bg-body-tertiary">
      <div className="login-box">

        <div className="login-logo">
          <b>Reset</b>Password
        </div>

        <div className="card">
          <div className="card-body login-card-body">
            <p className="login-box-msg">
              Enter new password
            </p>

            <form>
              <div className="input-group mb-3">
                <input type="password" className="form-control" placeholder="New Password" />
                <div className="input-group-text">
                  <span className="fas fa-lock"></span>
                </div>
              </div>

              <div className="input-group mb-3">
                <input type="password" className="form-control" placeholder="Confirm Password" />
                <div className="input-group-text">
                  <span className="fas fa-lock"></span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Reset Password
              </button>
            </form>

            <p className="mt-3 mb-0">
              <Link to="/login">Back to Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ResetPassword;