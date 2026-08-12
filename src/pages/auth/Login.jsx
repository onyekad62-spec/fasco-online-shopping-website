import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";

import girl2 from "../../assets/girl2.png";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");

    navigate("/");
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}

      <div className="login-left">

        <img src={girl2} alt="Fashion Girl" />

      </div>

      {/* RIGHT SIDE */}

      <div className="login-right">

        <div className="login-card">

          <h1 className="logo">
            FASCO
          </h1>

          <h2>
            Sign In To FASCO
          </h2>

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

          <form onSubmit={handleLogin}>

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
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>

            </div>

            <div className="login-options">

              <label>

                <input type="checkbox" />

                Remember Me

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            <button
              className="signin-btn"
              type="submit"
            >
              Sign In
            </button>

          </form>

          <p className="signup-text">

            Don't have an account?

            <Link to="/register">
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;