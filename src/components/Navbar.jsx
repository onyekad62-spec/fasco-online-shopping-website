import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand fs-1 fw-bold"
          to="/"
        >
          FASCO
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav mx-auto">

            {/* Home */}
            <li className="nav-item mx-2">
              <Link
                className="nav-link"
                to="/"
              >
                Home
              </Link>
            </li>

            {/* Shop */}
            <li className="nav-item mx-2">
              <Link
                className="nav-link"
                to="/shop"
              >
                Shop
              </Link>
            </li>

            {/* Deals */}
            <li className="nav-item mx-2">
              <Link
                className="nav-link"
                to="#"
              >
                Deals
              </Link>
            </li>

            {/* New Arrivals */}
            <li className="nav-item mx-2">
              <Link
                className="nav-link"
                to="#"
              >
                New Arrivals
              </Link>
            </li>

            {/* Packages */}
            <li className="nav-item mx-2">
              <Link
                className="nav-link"
                to="#"
              >
                Packages
              </Link>
            </li>

          </ul>

          {/* Authentication */}
          <div className="d-flex align-items-center">

            <Link
              to="/login"
              className="text-dark text-decoration-none me-4"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="btn btn-dark px-4 rounded-2"
            >
              Sign Up
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;