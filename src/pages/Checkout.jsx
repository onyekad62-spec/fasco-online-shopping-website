import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaSearch,
  FaUser,
  FaHeart,
  FaShoppingBag,
  FaLock,
  FaChevronDown,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
} from "react-icons/fa";

import shop6 from "../assets/shop6.png";
import "./Checkout.css";

import leftman from "../assets/leftman.png";
import rightgirl from "../assets/rightgirl.png";


function Checkout() {
  const [product, setProduct] = useState(null);

  const [paymentMethod, setPaymentMethod] = useState("card");

  const [formData, setFormData] = useState({
    email: "",
    country: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    cardNumber: "",
    expiryDate: "",
    securityCode: "",
    cardHolder: "",
  });

  const [saveInformation, setSaveInformation] = useState(false);

  // ==============================
  // LOAD PRODUCT FROM CART
  // ==============================

  useEffect(() => {
    const savedProduct = localStorage.getItem("fascoCartProduct");

    if (savedProduct) {
      try {
        setProduct(JSON.parse(savedProduct));
      } catch (error) {
        console.error("Unable to load cart product:", error);
      }
    }
  }, []);

  // ==============================
  // FORM CHANGE
  // ==============================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==============================
  // PRICE
  // ==============================

  const price = Number(product?.price) || 39;

  const subtotal = price;

  const shipping = subtotal >= 75 ? 0 : 10;

  const total = subtotal + shipping;

  // ==============================
  // PAY NOW
  // ==============================

  const handlePayNow = (event) => {
    event.preventDefault();

    alert(
      "Your checkout is ready. Payment processing will be connected later."
    );
  };

  // ==============================
  // EMPTY CART
  // ==============================

  if (!product) {
    return (
      <main className="checkout-page">

        {/* NAVBAR */}
        <header className="shop-navbar">

          <div className="shop-navbar-logo">
            FASCO
          </div>

          <nav className="shop-navbar-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/products">Products</Link>

            <a href="#!">
              Pages
              <span className="pages-arrow">⌄</span>
            </a>
          </nav>

          <div className="shop-navbar-icons">

            <button type="button">
              <FaSearch />
            </button>

            <button type="button">
              <FaUser />
            </button>

            <button type="button">
              <FaHeart />
            </button>

            <button type="button">
              <FaShoppingBag />
            </button>

          </div>

        </header>

        <div className="container py-5">

          <div className="checkout-empty">

            <h1>Your cart is empty</h1>

            <p>
              Add a product to your cart before checking out.
            </p>

            <Link
              to="/shop"
              className="btn btn-dark px-5 py-3"
            >
              Continue Shopping
            </Link>

          </div>

        </div>

      </main>
    );
  }

  // ==============================
  // MAIN CHECKOUT
  // ==============================

  return (
    <main className="checkout-page">

      {/* =================================
          NAVBAR
      ================================= */}

      <header className="shop-navbar">

        <div className="shop-navbar-logo">
          FASCO
        </div>

        <nav className="shop-navbar-links">

          <Link to="/">Home</Link>

          <Link to="/shop">Shop</Link>

          <Link to="/products">Products</Link>

          <a href="#!">
            Pages
            <span className="pages-arrow">⌄</span>
          </a>

        </nav>

        <div className="shop-navbar-icons">

          <button type="button" aria-label="Search">
            <FaSearch />
          </button>

          <button type="button" aria-label="Account">
            <FaUser />
          </button>

          <button type="button" aria-label="Wishlist">
            <FaHeart />
          </button>

          <button type="button" aria-label="Shopping Bag">
            <FaShoppingBag />
          </button>

        </div>

      </header>


      {/* =================================
          CHECKOUT TITLE
      ================================= */}

      <section className="checkout-heading">

        <div className="container">

          <h1>
            FASCO Demo Checkout
          </h1>

        </div>

      </section>


      {/* =================================
          MAIN CHECKOUT
      ================================= */}

      <form
        onSubmit={handlePayNow}
        className="container checkout-container"
      >

        <div className="row g-5">

          {/* =================================
              LEFT COLUMN
          ================================= */}

          <div className="col-lg-7 checkout-left">

            {/* ==============================
                CONTACT
            ============================== */}

            <section className="checkout-section">

              <div className="section-title-row">

                <h2>Contact</h2>

                <p>
                  Already have an account?{" "}
                  <a href="#!">Create Account</a>
                </p>

              </div>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control checkout-input"
                placeholder="Email Address"
                required
              />

            </section>


            {/* ==============================
                DELIVERY
            ============================== */}

            <section className="checkout-section">

              <h2>Delivery</h2>

              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="form-select checkout-input mb-3"
                required
              >

                <option value="">
                  Country / Region
                </option>

                <option value="Nigeria">
                  Nigeria
                </option>

                <option value="United States">
                  United States
                </option>

                <option value="United Kingdom">
                  United Kingdom
                </option>

                <option value="Canada">
                  Canada
                </option>

              </select>


              <div className="row g-3 mb-3">

                <div className="col-md-6">

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-control checkout-input"
                    placeholder="First Name"
                    required
                  />

                </div>

                <div className="col-md-6">

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-control checkout-input"
                    placeholder="Last Name"
                    required
                  />

                </div>

              </div>


              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control checkout-input mb-3"
                placeholder="Address"
                required
              />


              <input
                type="text"
                name="apartment"
                value={formData.apartment}
                onChange={handleChange}
                className="form-control checkout-input mb-3"
                placeholder="Apartment, suite, etc. (optional)"
              />


              <div className="row g-3">

                <div className="col-md-4">

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="form-control checkout-input"
                    placeholder="City"
                    required
                  />

                </div>

                <div className="col-md-4">

                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="form-control checkout-input"
                    placeholder="State"
                    required
                  />

                </div>

                <div className="col-md-4">

                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="form-control checkout-input"
                    placeholder="Postal Code"
                    required
                  />

                </div>

              </div>


              <div className="form-check checkout-checkbox mt-4">

                <input
                  type="checkbox"
                  id="saveInformation"
                  className="form-check-input"
                  checked={saveInformation}
                  onChange={(event) =>
                    setSaveInformation(event.target.checked)
                  }
                />

                <label
                  htmlFor="saveInformation"
                  className="form-check-label"
                >
                  Save this information for next time
                </label>

              </div>

            </section>


            {/* ==============================
                PAYMENT
            ============================== */}

            <section className="checkout-section payment-section">

              <div className="payment-heading">

                <h2>Payment</h2>

                <p>
                  All transactions are secure and encrypted.
                </p>

              </div>


              {/* CARD */}

              <div
                className={`payment-option ${
                  paymentMethod === "card" ? "selected" : ""
                }`}
              >

                <button
                  type="button"
                  className="payment-option-header"
                  onClick={() => setPaymentMethod("card")}
                >

                  <div className="payment-option-left">

                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                    />

                    <span>
                      Credit / Debit Card
                    </span>

                  </div>


                  <div className="payment-logos">

                    <FaCcVisa className="visa-logo" />

                    <FaCcMastercard className="mastercard-logo" />

                    <FaCcAmex className="amex-logo" />

                  </div>


                  <FaChevronDown
                    className={`payment-arrow ${
                      paymentMethod === "card" ? "rotate" : ""
                    }`}
                  />

                </button>


                {paymentMethod === "card" && (

                  <div className="payment-fields">

                    <div className="position-relative mb-3">

                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className="form-control checkout-input"
                        placeholder="Card Number"
                        maxLength="19"
                        required
                      />

                      <FaLock className="card-lock-icon" />

                    </div>


                    <div className="row g-3 mb-3">

                      <div className="col-md-6">

                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          className="form-control checkout-input"
                          placeholder="Expiration Date"
                          maxLength="5"
                          required
                        />

                      </div>

                      <div className="col-md-6">

                        <input
                          type="text"
                          name="securityCode"
                          value={formData.securityCode}
                          onChange={handleChange}
                          className="form-control checkout-input"
                          placeholder="Security Code"
                          maxLength="4"
                          required
                        />

                      </div>

                    </div>


                    <input
                      type="text"
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleChange}
                      className="form-control checkout-input mb-3"
                      placeholder="Card Holder Name"
                      required
                    />


                    <div className="form-check checkout-checkbox">

                      <input
                        type="checkbox"
                        id="saveCard"
                        className="form-check-input"
                      />

                      <label
                        htmlFor="saveCard"
                        className="form-check-label"
                      >
                        Save this information for future
                      </label>

                    </div>

                  </div>

                )}

              </div>


              {/* PAYPAL */}

              <div
                className={`payment-option ${
                  paymentMethod === "paypal" ? "selected" : ""
                }`}
              >

                <button
                  type="button"
                  className="payment-option-header"
                  onClick={() => setPaymentMethod("paypal")}
                >

                  <div className="payment-option-left">

                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "paypal"}
                      onChange={() => setPaymentMethod("paypal")}
                    />

                    <span>PayPal</span>

                  </div>

                  <FaCcPaypal className="paypal-card-logo" />

                </button>


                {paymentMethod === "paypal" && (

                  <div className="paypal-message">

                    After clicking Pay Now, you will be
                    redirected to PayPal to complete your
                    payment securely.

                  </div>

                )}

              </div>


              {/* ACCEPTED PAYMENT */}

              <div className="accepted-payment-methods">

                <span>We accept</span>

                <FaCcVisa />

                <FaCcMastercard />

                <FaCcAmex />

                <FaCcPaypal />

              </div>


              {/* PAY NOW */}

              <button
                type="submit"
                className="pay-now-button"
              >
                Pay Now
              </button>


              <div className="secure-payment-text">

                <FaLock />

                <span>
                  Secure encrypted payment
                </span>

              </div>

            </section>

          </div>


          {/* =================================
              RIGHT COLUMN
          ================================= */}

          <div className="col-lg-5">

            <aside className="checkout-summary">

              {/* PRODUCT */}

              <div className="checkout-product">

                <div className="checkout-product-image">

                  <img
                    src={product.image || shop6}
                    alt={product.name}
                  />

                </div>


                <div className="checkout-product-details">

                  <h3>
                    {product.name || "Denim Jacket"}
                  </h3>

                  <p>
                    {product.color || "Red"}
                  </p>

                </div>


                {/* PRICE ON FAR RIGHT */}

                <strong className="checkout-product-price">

                  ${price.toFixed(2)}

                </strong>

              </div>


              {/* DISCOUNT */}

              <div className="checkout-discount">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Discount code"
                />

                <button
                  type="button"
                  className="apply-button"
                >
                  Apply
                </button>

              </div>


              {/* SUMMARY */}

              <div className="checkout-summary-lines">

                <div className="summary-line">

                  <span>
                    Subtotal
                  </span>

                  <strong>
                    ${subtotal.toFixed(2)}
                  </strong>

                </div>


                <div className="summary-line">

                  <span>
                    Shipping
                  </span>

                  <strong>
                    {shipping === 0
                      ? "Free"
                      : `$${shipping.toFixed(2)}`
                    }
                  </strong>

                </div>


                <div className="summary-line total-line">

                  <span>
                    Total
                  </span>

                  <strong>
                    ${total.toFixed(2)}
                  </strong>

                </div>

              </div>

            </aside>

          </div>

        </div>

      </form>


      {/* =================================
          FOOTER
      ================================= */}

      <footer className="checkout-footer">

        <div className="container">

          <div className="checkout-footer-content">

            <p>
              Copyright © 2024 FASCO. All Rights Reserved.
            </p>

          </div>

        </div>

      </footer>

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

      <footer className="fasco-footer">
  <div className="container">

    <div className="footer-top">

      <h2 className="footer-logo">
        FASCO
      </h2>

      <nav className="footer-nav">
        <a href="#">Support Center</a>
        <a href="#">Invoicing</a>
        <a href="#">Contract</a>
        <a href="#">Careers</a>
        <a href="#">Blog</a>
        <a href="#">FAQ</a>
      </nav>

    </div>

    <div className="footer-bottom">
      <p>
        Copyright © 2024 FASCO. All Rights Reserved.
      </p>
    </div>

  </div>
</footer>

    </main>
  );
}

export default Checkout;