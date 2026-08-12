import "./Login.css";
import { useNavigate } from "react-router-dom";
import girl2 from "../../assets/girl2.png";

function Confirmation() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/reset-password");
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <img src={girl2} alt="Fashion Girl" />
      </div>

      <div className="login-right">

        <div className="login-card">

          <h1 className="logo">FASCO</h1>

          <h2>Verification Code</h2>

          <p className="text-muted mb-4">
            Enter the 6-digit code sent to your email.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter 6-digit code"
              maxLength="6"
              required
            />

            <button
              className="signin-btn"
              type="submit"
            >
              Verify Code
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Confirmation;