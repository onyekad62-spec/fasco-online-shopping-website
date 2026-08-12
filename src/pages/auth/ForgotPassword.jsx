import "./Login.css";
import { useNavigate } from "react-router-dom";
import girl2 from "../../assets/girl2.png";

function ForgotPassword() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/confirmation");
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <img src={girl2} alt="Fashion Girl" />
      </div>

      <div className="login-right">

        <div className="login-card">

          <h1 className="logo">FASCO</h1>

          <h2>Forgot Password?</h2>

          <p className="text-muted mb-4">
            Enter your email address to receive a verification code.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <button
              className="signin-btn"
              type="submit"
            >
              Send Code
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;