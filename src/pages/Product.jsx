import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import MiniCart from "../components/MiniCart";
import "./Product.css";

import {
  FaHeart,
  FaStar,
  FaEye,
  FaShareAlt,
  FaMinus,
  FaPlus,
  FaAward,
  FaShieldAlt,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

import slide1 from "../assets/slide1.png";
import slide3 from "../assets/slide3.png";
import slide4 from "../assets/slide4.png";
import slide5 from "../assets/slide5.png";
import slide6 from "../assets/slide6.png";
import slide7 from "../assets/slide7.png";
import shop6 from "../assets/shop6.png";

import card from "../assets/card.png";
import slider from "../assets/slider.png";

import image from "../assets/image.png";
import image1 from "../assets/image (1).png";
import image2 from "../assets/image (2).png";

import leftman from "../assets/leftman.png";
import rightgirl from "../assets/rightgirl.png";

/* =====================================================
   PRODUCTS
   No productsData.js required.
===================================================== */

const products = [
  {
    id: 1,
    name: "Denim Jacket",
    price: 39,
    oldPrice: 60,
    image: shop6,
  },
  {
    id: 2,
    name: "Classic Fashion",
    price: 45,
    oldPrice: 65,
    image: slide1,
  },
  {
    id: 3,
    name: "Casual Outfit",
    price: 49,
    oldPrice: 70,
    image: slide3,
  },
  {
    id: 4,
    name: "Modern Jacket",
    price: 55,
    oldPrice: 80,
    image: slide4,
  },
  {
    id: 5,
    name: "Elegant Style",
    price: 42,
    oldPrice: 60,
    image: slide5,
  },
  {
    id: 6,
    name: "Street Fashion",
    price: 50,
    oldPrice: 75,
    image: slide6,
  },
  {
    id: 7,
    name: "Premium Outfit",
    price: 59,
    oldPrice: 85,
    image: slide7,
  },
];

function Product() {
  const { id } = useParams();

  /* =====================================================
     FIND PRODUCT
  ===================================================== */

  const product = products.find(
    (item) => item.id === Number(id)
  );

  /* =====================================================
     MINI CART
  ===================================================== */

  const [cartOpen, setCartOpen] = useState(false);
  const [cartProduct, setCartProduct] = useState(null);

  /* =====================================================
     PRODUCT OPTIONS
  ===================================================== */

  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] =
    useState("#8eb9d1");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  /* =====================================================
     PRODUCT IMAGE
  ===================================================== */

  const productImages = product
    ? [
        product.image,
        slide1,
        slide3,
        slide4,
        slide5,
        slide6,
        slide7,
      ]
    : [];

  const [activeImage, setActiveImage] = useState(
    product ? product.image : null
  );

  /* =====================================================
     SALE COUNTDOWN

     Starts at:
     00 Days : 05 Hours : 59 Minutes : 47 Seconds

     It decreases every second.
  ===================================================== */

  const [saleTime, setSaleTime] = useState(
    5 * 60 * 60 + 59 * 60 + 47
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setSaleTime((previousTime) => {
        if (previousTime <= 0) {
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  /* =====================================================
     FORMAT COUNTDOWN
  ===================================================== */

  const days = Math.floor(
    saleTime / (24 * 60 * 60)
  );

  const hours = Math.floor(
    (saleTime % (24 * 60 * 60)) / (60 * 60)
  );

  const minutes = Math.floor(
    (saleTime % (60 * 60)) / 60
  );

  const seconds = saleTime % 60;

  const formatNumber = (number) => {
    return String(number).padStart(2, "0");
  };

  /* =====================================================
     QUANTITY
  ===================================================== */

  const increaseQuantity = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((previous) =>
      previous > 1 ? previous - 1 : 1
    );
  };

  /* =====================================================
     ADD TO CART
  ===================================================== */

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
    };

    setCartProduct(cartItem);
    setCartOpen(true);

    localStorage.setItem(
      "fascoCartProduct",
      JSON.stringify(cartItem)
    );
  };

  /* =====================================================
     PRODUCT NOT FOUND
  ===================================================== */

  if (!product) {
    return (
      <main className="product-page">
        <header className="shop-navbar">
          <div className="shop-navbar-logo">
            FASCO
          </div>

          <nav className="shop-navbar-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/products">Products</Link>
          </nav>
        </header>

        <div className="container text-center py-5">
          <h1>Product Not Found</h1>

          <p>
            Sorry, this product does not exist.
          </p>

          <Link
            to="/shop"
            className="btn btn-dark px-5 py-3"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <main className="product-page">

      {/* =================================================
          NAVBAR
      ================================================= */}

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

          <Link
            to="/products"
            className="active"
          >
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

              <path
                d="M5 21c.7-3.8 3-6 7-6s6.3 2.2 7 6"
              />
            </svg>
          </button>

          {/* FAVORITE */}

          <button
            type="button"
            aria-label="Favorites"
            className={
              isFavorite
                ? "favorite-active"
                : ""
            }
            onClick={() =>
              setIsFavorite((previous) => !previous)
            }
          >
            <FaHeart />
          </button>

          {/* SHOPPING BAG */}

          <button
            type="button"
            aria-label="Shopping bag"
            onClick={() => setCartOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M5 8h14l-1 12H6L5 8z" />

              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
          </button>

        </div>
      </header>

      {/* =================================================
          BREADCRUMB
      ================================================= */}

      <div className="container py-4">

        <div className="product-breadcrumb">

          <Link to="/">
            Home
          </Link>

          <span>/</span>

          <Link to="/shop">
            Fashion
          </Link>

          <span>/</span>

          <span>
            {product.name}
          </span>

        </div>

      </div>

      {/* =================================================
          PRODUCT SECTION
      ================================================= */}

      <section className="container product-section">

        <div className="row g-5">

          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div className="col-lg-6">

            <div className="product-gallery">

              {/* THUMBNAILS */}

              <div className="product-thumbnails">

                {productImages.map(
                  (productImage, index) => (
                    <button
                      type="button"
                      key={`${productImage}-${index}`}
                      className={`product-thumbnail ${
                        activeImage === productImage
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setActiveImage(productImage)
                      }
                      aria-label={`View image ${
                        index + 1
                      }`}
                    >
                      <img
                        src={productImage}
                        alt={`${product.name} ${
                          index + 1
                        }`}
                      />
                    </button>
                  )
                )}

              </div>

              {/* MAIN IMAGE */}

              <div className="product-main-image">

                <img
                  src={activeImage}
                  alt={product.name}
                  className="product-main-photo"
                />

              </div>

            </div>

          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div className="col-lg-6">

            <div className="product-details">

              {/* BRAND */}

              <p className="product-brand">
                FASCO
              </p>

              {/* TITLE */}

              <div className="product-title-row">

                <h1>
                  {product.name}
                </h1>

                <button
                  type="button"
                  className={`product-wishlist ${
                    isFavorite
                      ? "favorite-active"
                      : ""
                  }`}
                  onClick={() =>
                    setIsFavorite((previous) => !previous)
                  }
                  aria-label="Add to wishlist"
                >
                  <FaHeart />
                </button>

              </div>

              {/* RATING */}

              <div className="product-rating-row">

                <div className="product-rating">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <span>
                  3 Reviews
                </span>

              </div>

              {/* PRICE */}

              <div className="product-price-row">

                <span className="product-current-price">
                  ${product.price.toFixed(2)}
                </span>

                <del>
                  ${product.oldPrice.toFixed(2)}
                </del>

                <span className="sale-badge">
                  SALE
                </span>

              </div>

              {/* VIEWERS */}

              <div className="product-viewers">

                <FaEye />

                <span>
                  24 people are viewing this right now
                </span>

              </div>

              {/* =================================================
                  COUNTDOWN
              ================================================= */}

              <div className="product-sale-box">

                <p>
                  Hurry up! Sale ends in:
                </p>

                <div className="sale-countdown">

                  <strong>
                    {formatNumber(days)}
                  </strong>

                  <span>:</span>

                  <strong>
                    {formatNumber(hours)}
                  </strong>

                  <span>:</span>

                  <strong>
                    {formatNumber(minutes)}
                  </strong>

                  <span>:</span>

                  <strong>
                    {formatNumber(seconds)}
                  </strong>

                </div>

              </div>

              {/* STOCK */}

              <div className="product-stock">

                <span className="stock-line"></span>

                <p>
                  Only{" "}
                  <strong>9 item(s)</strong>{" "}
                  left in stock
                </p>

              </div>

              {/* SIZE */}

              <div className="product-option">

                <h5>
                  Size:{" "}
                  <span>
                    {selectedSize}
                  </span>
                </h5>

                <div className="product-size-options">

                  {[
                    "M",
                    "L",
                    "XL",
                    "XXL",
                  ].map((size) => (

                    <button
                      type="button"
                      key={size}
                      className={
                        selectedSize === size
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        setSelectedSize(size)
                      }
                    >
                      {size}
                    </button>

                  ))}

                </div>

              </div>

              {/* COLOR */}

              <div className="product-option">

                <h5>
                  Color
                </h5>

                <div className="product-color-options">

                  {[
                    "#8eb9d1",
                    "#17222d",
                    "#e3cfd0",
                  ].map((color) => (

                    <button
                      type="button"
                      key={color}
                      aria-label={`Choose color ${color}`}
                      className={
                        selectedColor === color
                          ? "selected"
                          : ""
                      }
                      style={{
                        backgroundColor: color,
                      }}
                      onClick={() =>
                        setSelectedColor(color)
                      }
                    />

                  ))}

                </div>

              </div>

              {/* =================================================
                  QUANTITY + ADD TO CART
              ================================================= */}

              <div className="product-buy-row">

                <div className="quantity-control">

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

                <button
                  type="button"
                  className="add-to-cart-button"
                  onClick={handleAddToCart}
                >
                  Add to cart
                </button>

              </div>

              {/* DELIVERY */}

              <div className="product-info-links">

                <div>

                  <span className="info-icon">
                    🚚
                  </span>

                  <span>
                    Estimated Delivery: Aug 03
                  </span>

                </div>

                <div>

                  <span className="info-icon">
                    ↩
                  </span>

                  <span>
                    Free Shipping & Returns on orders over $75
                  </span>

                </div>

              </div>

              {/* PAYMENT */}

              <div className="secure-checkout">

                <img
                  src={card}
                  alt="Payment methods"
                  className="payment-cards"
                />

                <p>
                  Guaranteed safe & secure checkout
                </p>

              </div>

              {/* ACTIONS */}

              <div className="product-actions">

                <button type="button">
                  ♡ Compare
                </button>

                <button type="button">

                  <FaShareAlt />

                  <span>
                    Share
                  </span>

                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          BACK TO SHOP
      ================================================= */}

      <div className="container text-center py-5">

        <Link
          to="/shop"
          className="btn btn-dark px-5 py-3"
        >
          Back to Shop
        </Link>

      </div>

      {/* =================================================
          PEAKY BLINDERS / PROMOTION
      ================================================= */}

      <section className="peaky-section">

        <img
          src={slider}
          alt="Fashion promotion"
          className="peaky-full-image"
        />

      </section>

      {/* =================================================
          FEATURES
      ================================================= */}

      <section className="features-section">

        <div className="features-row">

          <div className="feature-box">

            <FaAward className="feature-icon" />

            <div>
              <h5>
                High Quality
              </h5>

              <p>
                Crafted from top materials
              </p>
            </div>

          </div>

          <div className="feature-box">

            <FaShieldAlt className="feature-icon" />

            <div>
              <h5>
                Warranty Protection
              </h5>

              <p>
                Over 2 years
              </p>
            </div>

          </div>

          <div className="feature-box">

            <FaShippingFast className="feature-icon" />

            <div>
              <h5>
                Free Shipping
              </h5>

              <p>
                Order over $150
              </p>
            </div>

          </div>

          <div className="feature-box">

            <FaHeadset className="feature-icon" />

            <div>
              <h5>
                24 / 7 Support
              </h5>

              <p>
                Dedicated support
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          DEALS
      ================================================= */}

      <section className="deals">

        <div className="deals-content">

          <h2>
            People Also Loved
          </h2>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
            Scelerisque duis ultrices
            sollicitudin aliquam sem.
          </p>

          <button
            type="button"
            className="buy-btn"
          >
            Buy Now
          </button>

          <h4 className="timer-title">
            Hurry, Before It's Too Late!
          </h4>

          <div className="timer">

            <div className="time-box">
              <h3>02</h3>
              <span>Days</span>
            </div>

            <div className="time-box">
              <h3>06</h3>
              <span>Hr</span>
            </div>

            <div className="time-box">
              <h3>05</h3>
              <span>Mins</span>
            </div>

            <div className="time-box">
              <h3>30</h3>
              <span>Sec</span>
            </div>

          </div>

        </div>

        <div className="deals-images">

          <div className="deals-card first-card">
            <img
              src={image}
              alt="Fashion"
            />
          </div>

          <div className="deals-card second-card">
            <img
              src={image1}
              alt="Fashion"
            />
          </div>

          <div className="deals-card third-card">
            <img
              src={image2}
              alt="Fashion"
            />
          </div>

        </div>

      </section>

      {/* =================================================
          NEWSLETTER
      ================================================= */}

      <section className="newsletter">

        <div className="container">

          <div className="row align-items-end justify-content-center">

            {/* LEFT IMAGE */}

            <div className="col-12 col-md-3 text-center order-2 order-md-1">

              <img
                src={leftman}
                alt="Fashion"
                className="newsletter-image img-fluid"
              />

            </div>

            {/* CONTENT */}

            <div className="col-12 col-md-6 order-1 order-md-2">

              <div className="newsletter-content text-center">

                <h2>
                  Subscribe to Our Newsletter
                </h2>

                <p>
                  Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit.
                  Scelerisque duis ultrices
                  sollicitudin aliquam sem.
                </p>

                <form
                  className="newsletter-form"
                  onSubmit={(event) =>
                    event.preventDefault()
                  }
                >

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

            {/* RIGHT IMAGE */}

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

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="fasco-footer">

        <div className="container">

          <div className="footer-top">

            <h2 className="footer-logo">
              FASCO
            </h2>

            <nav className="footer-nav">

              <a href="#">
                Support Center
              </a>

              <a href="#">
                Invoicing
              </a>

              <a href="#">
                Contract
              </a>

              <a href="#">
                Careers
              </a>

              <a href="#">
                Blog
              </a>

              <a href="#">
                FAQ
              </a>

            </nav>

          </div>

          <div className="footer-bottom">

            <p>
              Copyright © 2024 FASCO.
              All Rights Reserved.
            </p>

          </div>

        </div>

      </footer>

      {/* =================================================
          MINI CART
      ================================================= */}

      <MiniCart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        product={cartProduct}
        quantity={quantity}
        setQuantity={setQuantity}
      />

    </main>
  );
}

export default Product;