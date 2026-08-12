import "./NewArrivals.css";

import fine from "../assets/fine.png";
import fine1 from "../assets/fine1.png";
import fine2 from "../assets/fine2.png";
import fine3 from "../assets/fine3.png";
import fine4 from "../assets/fine4.png";
import fine5 from "../assets/fine5.png";
import slider from "../assets/slider.png";

import {
    FaAward,
    FaShieldAlt,
    FaShippingFast,
    FaHeadset,
  } from "react-icons/fa";

const products = [
  {
    id: 1,
    image: fine,
    title: "Shiny Dress",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
  {
    id: 2,
    image: fine1,
    title: "Long Dress",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
  {
    id: 3,
    image: fine2,
    title: "Full Sweater",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
  {
    id: 4,
    image: fine3,
    title: "White Dress",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
  {
    id: 5,
    image: fine4,
    title: "Colorful Dress",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
  {
    id: 6,
    image: fine5,
    title: "White Shirt",
    desc: "Al Karam Winter 2022",
    price: "$95.50",
    oldPrice: "$120.00",
  },
];

function NewArrivals() {
  return (
    <>
    <section className="new-arrivals">
      <div className="container">

        <h2>New Arrivals</h2>

        <p className="arrival-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Scelerisque duis ultrices sollicitudin aliquam sem.
          Scelerisque duis ultrices sollicitudin.
        </p>

        <div className="arrival-tabs">
          <button>Men's Fashion</button>
          <button className="active">Women's Fashion</button>
          <button>Women Accessories</button>
          <button>Men Accessories</button>
          <button>Discount Deals</button>
        </div>

        <div className="arrival-grid">
          {products.map((product) => (
            <div className="arrival-card" key={product.id}>

              <img src={product.image} alt={product.title} />

              <div className="arrival-info">

                <div className="title-rating">
                  <h4>{product.title}</h4>
                  <span>★★★★★</span>
                </div>

                <p>{product.desc}</p>

                <p className="reviews">(4.1k) Customer Reviews</p>

                <div className="price">
                  <span className="new-price">{product.price}</span>
                  <span className="old-price">{product.oldPrice}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

        <button className="view-btn">View More</button>
        
      </div>
    </section>

    <section className="peaky-section">
  <div className="container">
    <img
      src={slider}
      alt="Peaky Blinders"
      className="peaky-full-image"
    />

    <div className="features-row">

      <div className="feature-box">
        <FaAward className="feature-icon"/>
        <div>
          <h5>High Quality</h5>
          <p>Crafted from top materials</p>
        </div>
      </div>

      <div className="feature-box">
        <FaShieldAlt className="feature-icon"/>
        <div>
          <h5>Warranty Protection</h5>
          <p>Over 2 years</p>
        </div>
      </div>

      <div className="feature-box">
        <FaShippingFast className="feature-icon"/>
        <div>
          <h5>Free Shipping</h5>
          <p>Order over $150</p>
        </div>
      </div>

      <div className="feature-box">
        <FaHeadset className="feature-icon"/>
        <div>
          <h5>24 / 7 Support</h5>
          <p>Dedicated support</p>
        </div>
      </div>

    </div>
  </div>
</section>

    
  
</>


);
  
}

export default NewArrivals;