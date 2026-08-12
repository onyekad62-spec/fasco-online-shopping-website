import "./Newsletter.css";

import leftman from "../assets/leftman.png";
import rightgirl from "../assets/rightgirl.png";

function Newsletter() {
  return (
    <section className="newsletter">
  <div className="container">
    <div className="row align-items-end justify-content-center">

      {/* Left image */}
      <div className="col-12 col-md-3 text-center order-2 order-md-1">
        <img
          src={leftman}
          alt="Fashion"
          className="newsletter-image img-fluid"
        />
      </div>

      {/* Newsletter content */}
      <div className="col-12 col-md-6 order-1 order-md-2">
        <div className="newsletter-content text-center">

          <h2>Subscribe to Our Newsletter</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Scelerisque duis ultrices sollicitudin aliquam sem.
          </p>

          <form className="newsletter-form">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button type="submit">
              Subscribe Now
            </button>

          </form>

        </div>
      </div>

      {/* Right image */}
      <div className="col-12 col-md-3 text-center order-3">
        <img
          src={rightgirl}
          alt="Fashion"
          className="newsletter-image img-fluid"
        />
      </div>

    </div>
  </div>
</section>
  );
}

export default Newsletter;