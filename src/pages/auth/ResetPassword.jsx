import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import girl2 from "../../assets/girl2.png";

function ResetPassword() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/login");
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <img src={girl2} alt="Fashion Girl" />
      </div>

      <div className="login-right">

        <div className="login-card">

          <h1 className="logo">FASCO</h1>

          <h2>Reset Password</h2>

          <form onSubmit={handleSubmit}>

            <div className="password-input">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                required
              />

              <span
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>

            </div>

            <input
              type="password"
              placeholder="Confirm Password"
              required
            />

            <button
              className="signin-btn"
              type="submit"
            >
              Reset Password
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ResetPassword;