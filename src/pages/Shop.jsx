import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Shop.css";

import {
  FaTh,
  FaList,
  FaSlidersH,
  FaHeart,
  FaStar,
  FaAward,
  FaShieldAlt,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

// =====================================================
// PRODUCT IMAGES
// =====================================================

import shop1 from "../assets/shop1.png";
import shop2 from "../assets/shop2.png";
import shop3 from "../assets/shop3.png";
import shop4 from "../assets/shop4.png";
import shop5 from "../assets/shop5.png";
import shop6 from "../assets/shop6.png";
import shop7 from "../assets/shop7.png";
import shop8 from "../assets/shop8.png";
import shop9 from "../assets/shop9.png";

// =====================================================
// OTHER IMAGES
// =====================================================

import slider from "../assets/slider.png";

import insta1 from "../assets/insta1.png";
import insta2 from "../assets/insta2.png";
import insta3 from "../assets/insta3.png";
import insta4 from "../assets/insta4.png";
import insta5 from "../assets/insta5.png";
import insta6 from "../assets/insta6.png";
import insta7 from "../assets/insta7.png";

import leftman from "../assets/leftman.png";
import rightgirl from "../assets/rightgirl.png";

// =====================================================
// PRODUCTS
// =====================================================

const products = [
  {
    id: 1,
    name: "Rounded Red Hat",
    price: "$8.00",
    image: shop1,
    colors: ["#f5d928", "#222222"],
    collection: "Best sellers",
    tags: ["Fashion", "Hats"],
    sizes: ["S", "M"],
  },
  {
    id: 2,
    name: "Linen blend Shirt",
    price: "$17.00",
    image: shop2,
    colors: ["#eeeeee", "#222222"],
    collection: "Best sellers",
    tags: ["Fashion", "Denim"],
    sizes: ["S", "M", "L"],
  },
  {
    id: 3,
    name: "Long-sleeve Coat",
    price: "$106.00",
    image: shop3,
    colors: ["#eeeeee", "#8ca47b"],
    collection: "New arrivals",
    tags: ["Fashion"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 4,
    name: "Boxy Denim Hat",
    price: "$25.00",
    image: shop4,
    colors: ["#eeeeee", "#24486f"],
    collection: "All products",
    tags: ["Fashion", "Hats", "Denim"],
    sizes: ["S", "M"],
  },
  {
    id: 5,
    name: "Linen Plain Top",
    price: "$25.00",
    image: shop5,
    colors: ["#edf2e8", "#222222"],
    collection: "New arrivals",
    tags: ["Fashion"],
    sizes: ["S", "M", "L"],
  },
  {
    id: 6,
    name: "Oversized T-shirt",
    price: "$11.00",
    oldPrice: "$14.00",
    image: shop6,
    colors: ["#ead8d8", "#d8c9d5"],
    collection: "New arrivals",
    tags: ["Fashion", "Denim"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 7,
    name: "Polarised Sunglasses",
    price: "$18.00",
    image: shop7,
    colors: ["#222222", "#b79a6a"],
    collection: "All products",
    tags: ["Fashion", "Sunglasses"],
    sizes: ["S", "M"],
  },
  {
    id: 8,
    name: "Rockstar Jacket",
    price: "$22.00",
    image: shop8,
    colors: ["#dddddd"],
    collection: "Best sellers",
    tags: ["Fashion"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 9,
    name: "Dotted Black Dress",
    price: "$20.00",
    image: shop9,
    colors: ["#23466c", "#111111"],
    collection: "New arrivals",
    tags: ["Fashion"],
    sizes: ["S", "M", "L"],
  },
];

// =====================================================
// FILTER DATA
// =====================================================

const colorFilters = [
  "#e76f61",
  "#e9892d",
  "#f1d52b",
  "#8acb63",
  "#4fc49b",
  "#42b5d5",
  "#3299d3",
  "#36b9d2",
  "#596bd1",
  "#7955d7",
  "#aa4fd4",
  "#df59bd",
  "#e45d76",
];

const priceFilters = [
  "Under $10",
  "$10 - $20",
  "$20 - $50",
  "$50 - $100",
  "$100+",
];

const brands = [
  "Minimog",
  "Retrolie Brook",
  "Lacoste",
  "Vagabond",
  "Abby",
];

const collections = [
  "All products",
  "Best sellers",
  "New arrivals",
  "Accessories",
];

const tags = [
  "Fashion",
  "Hats",
  "Sandal",
  "Belt",
  "Bags",
  "Sneaker",
  "Denim",
  "Minimog",
  "Vagabond",
  "Sunglasses",
  "Beachwear",
];

// =====================================================
// SHOP COMPONENT
// =====================================================

function Shop() {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const [selectedProductColors, setSelectedProductColors] =
    useState({});

  const [favoriteProducts, setFavoriteProducts] =
    useState([]);

  const [viewMode, setViewMode] = useState("grid");

  // ===================================================
  // PRODUCT COLOR
  // ===================================================

  const handleProductColor = (productId, colorIndex) => {
    setSelectedProductColors((previous) => ({
      ...previous,
      [productId]: colorIndex,
    }));
  };

  // ===================================================
  // FAVORITES
  // ===================================================

  const toggleFavorite = (productId) => {
    setFavoriteProducts((previous) => {
      if (previous.includes(productId)) {
        return previous.filter((id) => id !== productId);
      }

      return [...previous, productId];
    });
  };

  // ===================================================
  // FILTER PRODUCTS
  // ===================================================

  const filteredProducts = products.filter((product) => {
    const matchesSize =
      !selectedSize ||
      product.sizes.includes(selectedSize);

    const matchesColor =
      !selectedColor ||
      product.colors.includes(selectedColor);

    const matchesCollection =
      !selectedCollection ||
      product.collection === selectedCollection;

    const matchesTag =
      !selectedTag ||
      product.tags.includes(selectedTag);

    let matchesPrice = true;

    if (selectedPrice) {
      const price = Number(
        product.price.replace("$", "")
      );

      if (selectedPrice === "Under $10") {
        matchesPrice = price < 10;
      }

      if (selectedPrice === "$10 - $20") {
        matchesPrice =
          price >= 10 && price <= 20;
      }

      if (selectedPrice === "$20 - $50") {
        matchesPrice =
          price > 20 && price <= 50;
      }

      if (selectedPrice === "$50 - $100") {
        matchesPrice =
          price > 50 && price <= 100;
      }

      if (selectedPrice === "$100+") {
        matchesPrice = price > 100;
      }
    }

    return (
      matchesSize &&
      matchesColor &&
      matchesPrice &&
      matchesCollection &&
      matchesTag
    );
  });

  // ===================================================
  // CLEAR FILTERS
  // ===================================================

  const clearFilters = () => {
    setSelectedSize("");
    setSelectedColor("");
    setSelectedPrice("");
    setSelectedCollection("");
    setSelectedTag("");
  };

  const hasFilters =
    selectedSize ||
    selectedColor ||
    selectedPrice ||
    selectedCollection ||
    selectedTag;

  // ===================================================
  // RETURN
  // ===================================================

  return (
    <main className="shop-page">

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

          <Link
            to="/shop"
            className="active"
          >
            Shop
          </Link>

          <Link to="/products">
            Products
          </Link>

          <a
            href="#"
            className="pages-link"
          >
            Pages
            <span className="pages-arrow">
              ⌄
            </span>
          </a>

        </nav>

        {/* NAVBAR ICONS */}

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

          {/* FAVORITES */}

          <button
            type="button"
            aria-label="Favorites"
          >
            <FaHeart />
          </button>

          {/* SHOPPING BAG */}

          <button
            type="button"
            aria-label="Shopping bag"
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
          PAGE HEADING
      ================================================= */}

      <section className="shop-heading">

        <h1>
          Fashion
        </h1>

        <div className="shop-breadcrumb">

          <Link to="/">
            Home
          </Link>

          <span>/</span>

          <span>
            Fashion
          </span>

        </div>

      </section>

      {/* =================================================
          SHOP CONTENT
      ================================================= */}

      <section className="shop-content">

        {/* =================================================
            FILTER SIDEBAR
        ================================================= */}

        <aside className="shop-filters">

          <div className="filter-header">

            <h2>
              Filters
            </h2>

            {hasFilters && (
              <button
                type="button"
                className="clear-filter"
                onClick={clearFilters}
              >
                Clear
              </button>
            )}

          </div>

          {/* SIZE */}

          <div className="filter-section">

            <h3>
              Size
            </h3>

            <div className="size-options">

              {["S", "M", "L", "XL"].map(
                (size) => (
                  <button
                    type="button"
                    key={size}
                    className={
                      selectedSize === size
                        ? "size-button active"
                        : "size-button"
                    }
                    onClick={() =>
                      setSelectedSize(
                        selectedSize === size
                          ? ""
                          : size
                      )
                    }
                  >
                    {size}
                  </button>
                )
              )}

            </div>

          </div>

          {/* COLORS */}

          <div className="filter-section">

            <h3>
              Colors
            </h3>

            <div className="color-filter-list">

              {colorFilters.map(
                (color) => (
                  <button
                    type="button"
                    key={color}
                    aria-label={`Filter by ${color}`}
                    className={
                      selectedColor === color
                        ? "filter-color active"
                        : "filter-color"
                    }
                    style={{
                      backgroundColor: color,
                    }}
                    onClick={() =>
                      setSelectedColor(
                        selectedColor === color
                          ? ""
                          : color
                      )
                    }
                  />
                )
              )}

            </div>

          </div>

          {/* PRICES */}

          <div className="filter-section">

            <h3>
              Prices
            </h3>

            <div className="text-filter-list">

              {priceFilters.map(
                (price) => (
                  <button
                    type="button"
                    key={price}
                    className={
                      selectedPrice === price
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedPrice(
                        selectedPrice === price
                          ? ""
                          : price
                      )
                    }
                  >
                    {price}
                  </button>
                )
              )}

            </div>

          </div>

          {/* BRANDS */}

          <div className="filter-section">

            <h3>
              Brands
            </h3>

            <div className="brand-list">

              {brands.map(
                (brand) => (
                  <span key={brand}>
                    {brand}
                  </span>
                )
              )}

            </div>

          </div>

          {/* COLLECTIONS */}

          <div className="filter-section">

            <div className="filter-title-row">

              <h3>
                Collections
              </h3>

              <span>
                ⌃
              </span>

            </div>

            <div className="text-filter-list">

              {collections.map(
                (collection) => (
                  <button
                    type="button"
                    key={collection}
                    className={
                      selectedCollection === collection
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedCollection(
                        selectedCollection === collection
                          ? ""
                          : collection
                      )
                    }
                  >
                    {collection}
                  </button>
                )
              )}

            </div>

          </div>

          {/* TAGS */}

          <div className="filter-section">

            <h3>
              Tags
            </h3>

            <div className="tag-list">

              {tags.map(
                (tag) => (
                  <button
                    type="button"
                    key={tag}
                    className={
                      selectedTag === tag
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedTag(
                        selectedTag === tag
                          ? ""
                          : tag
                      )
                    }
                  >
                    {tag}
                  </button>
                )
              )}

            </div>

          </div>

        </aside>

        {/* =================================================
            PRODUCTS
        ================================================= */}

        <div className="shop-products">

          {/* PRODUCTS TOP */}

          <div className="products-top">

            <div>

              <h2>
                Best selling
              </h2>

              <p>
                {filteredProducts.length} products
              </p>

            </div>

            {/* VIEW CONTROLS */}

            <div className="view-controls">

              <button
                type="button"
                className={
                  viewMode === "grid"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setViewMode("grid")
                }
                aria-label="Grid view"
              >
                <FaTh />
              </button>

              <button
                type="button"
                className={
                  viewMode === "large"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setViewMode("large")
                }
                aria-label="Large view"
              >
                <FaList />
              </button>

              <button
                type="button"
                className={
                  viewMode === "compact"
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setViewMode("compact")
                }
                aria-label="Compact view"
              >
                <FaSlidersH />
              </button>

            </div>

          </div>

          {/* PRODUCT GRID */}

          <div
            className={`product-grid product-grid-${viewMode}`}
          >

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => {

                const selectedVariant =
                  selectedProductColors[product.id] ?? 0;

                const isFavorite =
                  favoriteProducts.includes(product.id);

                return (

                  <article
                    className="shop-product-card"
                    key={product.id}
                  >

                    {/* PRODUCT IMAGE */}

                    <div className="product-image-wrapper">

                      <Link
                        to={`/product/${product.id}`}
                        className="product-image-link"
                      >

                        <img
                          src={product.image}
                          alt={product.name}
                          className="product-image"
                        />

                      </Link>

                      {/* HEART */}

                      <button
                        type="button"
                        className={
                          isFavorite
                            ? "product-heart favorite-active"
                            : "product-heart"
                        }
                        aria-label="Add to wishlist"
                        onClick={() =>
                          toggleFavorite(product.id)
                        }
                      >
                        <FaHeart />
                      </button>

                    </div>

                    {/* PRODUCT INFORMATION */}

                    <div className="product-info">

                      {/* PRODUCT NAME */}

                      <Link
                        to={`/product/${product.id}`}
                        className="product-name-link"
                      >
                        <h3>
                          {product.name}
                        </h3>
                      </Link>

                      {/* RATING */}

                      <div className="product-rating">

                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />

                      </div>

                      {/* PRICE */}

                      <div className="product-price">

                        <span>
                          {product.price}
                        </span>

                        {product.oldPrice && (
                          <del>
                            {product.oldPrice}
                          </del>
                        )}

                      </div>

                      {/* COLORS */}

                      <div className="product-colors">

                        {product.colors.map(
                          (color, colorIndex) => (

                            <button
                              type="button"
                              key={`${product.id}-${colorIndex}`}
                              aria-label={`Choose color ${
                                colorIndex + 1
                              }`}
                              className={
                                selectedVariant === colorIndex
                                  ? "product-color selected"
                                  : "product-color"
                              }
                              style={{
                                backgroundColor: color,
                              }}
                              onClick={() =>
                                handleProductColor(
                                  product.id,
                                  colorIndex
                                )
                              }
                            />

                          )
                        )}

                      </div>

                    </div>

                  </article>

                );

              })

            ) : (

              <div className="no-products">

                <h3>
                  No products found
                </h3>

                <p>
                  Try changing your filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>

              </div>

            )}

          </div>

          {/* PAGINATION */}

          <div className="shop-pagination">

            <button type="button">
              ‹
            </button>

            <button
              type="button"
              className="active"
            >
              1
            </button>

            <button type="button">
              2
            </button>

            <button type="button">
              3
            </button>

            <button type="button">
              4
            </button>

            <button type="button">
              ›
            </button>

          </div>

        </div>

      </section>

      {/* =================================================
          PEAKY BLINDERS
      ================================================= */}

      <section className="peaky-section">

        <img
          src={slider}
          alt="Peaky Blinders"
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
          INSTAGRAM
      ================================================= */}

      <section className="instagram">

        <div className="container">

          <div className="instagram-title">

            <h2>
              Follow Us On Instagram
            </h2>

            <p>
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elit,
              sed do eiusmod tempor incididunt
              ut labore.
            </p>

          </div>

          <div className="instagram-gallery">

            <img
              src={insta1}
              alt="Instagram fashion"
            />

            <img
              src={insta2}
              alt="Instagram fashion"
            />

            <img
              src={insta3}
              alt="Instagram fashion"
            />

            <img
              src={insta4}
              alt="Instagram fashion"
            />

            <img
              src={insta5}
              alt="Instagram fashion"
            />

            <img
              src={insta6}
              alt="Instagram fashion"
            />

            <img
              src={insta7}
              alt="Instagram fashion"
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

            {/* NEWSLETTER CONTENT */}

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

    </main>
  );
}

export default Shop;