import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMinus,
  FaPlus,
  FaTimes,
  FaArrowLeft,
  FaShieldAlt,
} from "react-icons/fa";

import "./Cart.css";

import leftman from "../assets/leftman.png";
import rightgirl from "../assets/rightgirl.png";


function Cart() {
  // ==========================================
  // LOAD PRODUCT FROM LOCAL STORAGE
  // ==========================================

  const [product, setProduct] = useState(() => {
    const savedProduct =
      localStorage.getItem("fascoCartProduct");

    return savedProduct
      ? JSON.parse(savedProduct)
      : null;
  });

  // ==========================================
  // QUANTITY
  // ==========================================

  const [quantity, setQuantity] = useState(
    product?.quantity || 1
  );

  // ==========================================
  // QUANTITY FUNCTIONS
  // ==========================================

  const decreaseQuantity = () => {
    setQuantity((previous) => {
      const newQuantity =
        previous > 1 ? previous - 1 : 1;

      updateLocalStorage(newQuantity);

      return newQuantity;
    });
  };

  const increaseQuantity = () => {
    setQuantity((previous) => {
      const newQuantity = previous + 1;

      updateLocalStorage(newQuantity);

      return newQuantity;
    });
  };

  // ==========================================
  // UPDATE LOCAL STORAGE
  // ==========================================

  const updateLocalStorage = (newQuantity) => {
    const savedProduct =
      localStorage.getItem("fascoCartProduct");

    if (!savedProduct) return;

    const updatedProduct = {
      ...JSON.parse(savedProduct),
      quantity: newQuantity,
    };

    localStorage.setItem(
      "fascoCartProduct",
      JSON.stringify(updatedProduct)
    );
  };

  // ==========================================
  // REMOVE PRODUCT
  // ==========================================

  const removeProduct = () => {
    localStorage.removeItem("fascoCartProduct");

    setProduct(null);
    setQuantity(1);
  };

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (!product) {
    return (
      <main className="cart-page">

        {/* NAVBAR */}
        <header className="shop-navbar">

          <div className="shop-navbar-logo">
            FASCO
          </div>

          <nav className="shop-navbar-links">

            <Link to="/">
              Home
            </Link>

            <Link to="/shop">
              Shop
            </Link>

            <Link to="/products">
              Products
            </Link>

            <a href="#">
              Pages
              <span className="pages-arrow">
                ⌄
              </span>
            </a>

          </nav>

        </header>

        {/* EMPTY CART */}
        <section className="empty-cart-section">

          <div className="container">

            <div className="empty-cart">

              <h1>
                Your Cart Is Empty
              </h1>

              <p>
                You haven't added any products to
                your shopping cart yet.
              </p>

              <Link
                to="/shop"
                className="cart-shop-button"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        </section>

      </main>
    );
  }

  // ==========================================
  // PRICE CALCULATIONS
  // ==========================================

  const price = Number(product.price) || 0;

  const subtotal = price * quantity;

  const shipping =
    subtotal >= 75 ? 0 : 10;

  const total = subtotal + shipping;

  // ==========================================
  // CART PAGE
  // ==========================================

  return (
    <main className="cart-page">

      {/* ======================================
          NAVBAR
      ====================================== */}

      <header className="shop-navbar">

        <div className="shop-navbar-logo">
          FASCO
        </div>

        <nav className="shop-navbar-links">

          <Link to="/">
            Home
          </Link>

          <Link
            to="/shop"
            className="active"
          >
            Shop
          </Link>

          <Link to="/products">
            Products
          </Link>

          <a href="#">
            Pages
            <span className="pages-arrow">
              ⌄
            </span>
          </a>

        </nav>

        <div className="shop-navbar-icons">

          {/* SEARCH */}
          <button
            type="button"
            aria-label="Search"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
              />

              <path d="M16.5 16.5L21 21" />
            </svg>
          </button>

          {/* ACCOUNT */}
          <button
            type="button"
            aria-label="Account"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle
                cx="12"
                cy="8"
                r="3.5"
              />

              <path d="M5 21c.7-3.8 3-6 7-6s6.3 2.2 7 6" />
            </svg>
          </button>

          {/* FAVORITE */}
          <button
            type="button"
            aria-label="Favorites"
          >
            ♡
          </button>

          {/* CART */}
          <Link
            to="/cart"
            className="cart-navbar-icon"
            aria-label="Shopping cart"
          >
            🛍
          </Link>

        </div>

      </header>


      {/* ======================================
          PAGE HEADING
      ====================================== */}

      <section className="cart-heading">

        <div className="container">

          <div className="cart-breadcrumb">

            <Link to="/">
              Home
            </Link>

            <span>/</span>

            <span>
              Shopping Cart
            </span>

          </div>

          <h1>
            Shopping Cart
          </h1>

        </div>

      </section>


      {/* ======================================
          FREE SHIPPING MESSAGE
      ====================================== */}

      <section className="cart-shipping-message">

        <div className="container">

          {subtotal < 75 ? (
            <p>
              Buy{" "}
              <strong>
                ${(75 - subtotal).toFixed(2)}
              </strong>{" "}
              more to get{" "}
              <strong>
                FREE SHIPPING
              </strong>
            </p>
          ) : (
            <p className="free-shipping">
              🎉 You have qualified for{" "}
              <strong>
                FREE SHIPPING!
              </strong>
            </p>
          )}

        </div>

      </section>


      {/* ======================================
          CART CONTENT
      ====================================== */}

      <section className="container cart-content">

        <div className="row g-5">

          {/* ==================================
              LEFT SIDE
          ================================== */}

          <div className="col-lg-8">

            {/* TABLE HEADER */}

            <div className="cart-table-header">

              <span>
                Product
              </span>

              <span>
                Price
              </span>

              <span>
                Quantity
              </span>

              <span>
                Total
              </span>

            </div>


            {/* PRODUCT */}
            
            <div className="cart-product-row">

              {/* PRODUCT */}

              <div className="cart-product-info">

                <div className="cart-product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>

                <div>

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    Color:{" "}
                    {product.color || "Red"}
                  </p>

                  <p>
                    Size:{" "}
                    {product.size || "M"}
                  </p>

                  <button
                    type="button"
                    className="cart-remove"
                    onClick={removeProduct}
                  >
                    <FaTimes />
                    Remove
                  </button>

                </div>

              </div>


              {/* PRICE */}

              <div className="cart-price">

                ${price.toFixed(2)}

              </div>


              {/* QUANTITY */}

              <div className="cart-quantity">

                <button
                  type="button"
                  onClick={decreaseQuantity}
                  aria-label="Decrease quantity"
                >
                  <FaMinus />
                </button>

                <span>
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  aria-label="Increase quantity"
                >
                  <FaPlus />
                </button>

              </div>


              {/* TOTAL */}

              <div className="cart-item-total">

                ${(price * quantity).toFixed(2)}

              </div>

            </div>


            {/* CONTINUE SHOPPING */}

            <Link
              to="/shop"
              className="continue-shopping"
            >
              <FaArrowLeft />
              Continue Shopping
            </Link>

          </div>


          {/* ==================================
              RIGHT SIDE - SUMMARY
          ================================== */}

          <div className="col-lg-4">

            <div className="cart-summary">

              <h2>
                Cart Totals
              </h2>


              {/* SUBTOTAL */}

              <div className="summary-row">

                <span>
                  Subtotal
                </span>

                <strong>
                  ${subtotal.toFixed(2)}
                </strong>

              </div>


              {/* SHIPPING */}

              <div className="summary-row">

                <span>
                  Shipping
                </span>

                <strong>
                  {shipping === 0
                    ? "Free"
                    : `$${shipping.toFixed(2)}`}
                </strong>

              </div>


              {/* DIVIDER */}

              <div className="summary-divider"></div>


              {/* TOTAL */}

              <div className="summary-total">

                <span>
                  Total
                </span>

                <strong>
                  ${total.toFixed(2)}
                </strong>

              </div>


              {/* CHECKBOX */}

              <div className="cart-agreement">

                <input
                  type="checkbox"
                  id="cartTerms"
                />

                <label htmlFor="cartTerms">
                  I agree with the terms and
                  conditions.
                </label>

              </div>


              {/* CHECKOUT */}

              <Link

               to="/checkout"

              className="cart-checkout-button"

            >

               Checkout

               </Link>


              {/* SECURITY */}

              <div className="cart-security">

                <FaShieldAlt />

                <div>

                  <strong>
                    Secure Checkout
                  </strong>

                  <p>
                    Your payment information is
                    protected.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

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

export default Cart;