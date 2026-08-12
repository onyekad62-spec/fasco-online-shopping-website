import "./Testimonials.css";

import costumer1 from "../assets/costumer1.png";
import costumer2 from "../assets/costumer2.png";

function Testimonials() {
  return (
    <section className="testimonials">

  <div className="container">

    {/* HEADING */}
    <div className="testimonial-heading">
      <h2>What Our Customers Say</h2>

      <p>
        Our customers love what we do.
      </p>
    </div>

    {/* TESTIMONIAL */}
    <div className="row justify-content-center align-items-center g-0">

      {/* MAIN TESTIMONIAL */}
      <div className="col-12 col-xl-9">

        <div className="testimonial-card">

          {/* Small customer image */}
          <img
            src={costumer1}
            alt="Customer One"
            className="customer-small"
          />

          {/* Main customer image */}
          <img
            src={costumer2}
            alt="Customer Two"
            className="customer-large"
          />

          {/* Testimonial content */}
          <div className="testimonial-content">

            <p>
              You won't regret it. I would like to personally thank you for
              your outstanding product. Absolutely wonderful!!
            </p>

            <div className="stars">
              ★★★★★
            </div>

            <div className="line"></div>

            <h3>James K.</h3>

            <span>Traveler</span>

          </div>

          {/* Next testimonial */}
          <div className="next-card">

            <p>
              I was amazed by the way you resolved the issue. It was great.
            </p>

            <div className="line"></div>

            <h3>Anna W.</h3>

            <span>Designer</span>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
  );
}

export default Testimonials;