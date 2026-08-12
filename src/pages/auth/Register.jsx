import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";

import girl2 from "../../assets/girl2.png";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");

    navigate("/");
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <img src={girl2} alt="Fashion Girl" />
      </div>

      <div className="login-right">

        <div className="login-card">

          <h1 className="logo">FASCO</h1>

          <h2>Create Account</h2>

          <button className="google-btn">
            <FcGoogle size={24} />
            Sign up with Google
          </button>

          <button className="email-btn">
            <MdOutlineEmail size={22} />
            Sign up with Email
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <div className="password-input">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>

            </div>

            <button
              className="signin-btn"
              type="submit"
            >
              Create Account
            </button>

          </form>

          <p className="signup-text">

            Already have an account?

            <Link to="/login">
              Sign In
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;