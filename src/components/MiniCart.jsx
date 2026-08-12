import React from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes, FaMinus, FaPlus } from "react-icons/fa";
import "./MiniCart.css";

function MiniCart({
  isOpen,
  onClose,
  product,
  quantity,
  setQuantity,
}) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const price = product?.price || 39;
  const subtotal = price * quantity;

  const shippingLimit = 75;
  const remaining = Math.max(0, shippingLimit - subtotal);

  const handleViewCart = () => {
    onClose();
    navigate("/cart");
  };

  const handleCheckout = () => {
    onClose();
    navigate("/cart");
  };

  return (
    <>
      {/* DARK OVERLAY */}
      <div
        className="mini-cart-overlay"
        onClick={onClose}
      ></div>

      {/* MINI CART */}
      <aside className="mini-cart">

        {/* HEADER */}
        <div className="mini-cart-header">

          <div>
            <h2>Shopping Cart</h2>

            {remaining > 0 ? (
              <p>
                Buy{" "}
                <strong>
                  ${remaining.toFixed(2)}
                </strong>{" "}
                More And Get{" "}
                <strong>Free Shipping</strong>
              </p>
            ) : (
              <p className="free-shipping-text">
                You have{" "}
                <strong>Free Shipping!</strong>
              </p>
            )}
          </div>

          <button
            type="button"
            className="mini-cart-close"
            onClick={onClose}
            aria-label="Close shopping cart"
          >
            <FaTimes />
          </button>

        </div>

        {/* CART PRODUCT */}
        {product ? (
          <div className="mini-cart-product">

            {/* PRODUCT IMAGE */}
            <div className="mini-cart-image">

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            {/* PRODUCT DETAILS */}
            <div className="mini-cart-details">

              <h4>
                {product.name}
              </h4>

              <p className="mini-cart-color">
                Color: {product.color || "Red"}
              </p>

              <div className="mini-cart-price">
                ${price.toFixed(2)}
              </div>

              {/* QUANTITY */}
              <div className="mini-cart-quantity">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(
                      Math.max(1, quantity - 1)
                    )
                  }
                  aria-label="Decrease quantity"
                >
                  <FaMinus />
                </button>

                <span>
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  aria-label="Increase quantity"
                >
                  <FaPlus />
                </button>

              </div>

            </div>

          </div>
        ) : (
          <div className="mini-cart-empty">
            <p>Your cart is empty.</p>
          </div>
        )}

        {/* SHIPPING OPTION */}
        <div className="mini-cart-shipping-option">

          <input
            type="checkbox"
            id="freeShipping"
          />

          <label htmlFor="freeShipping">
            $10.00
          </label>

          <span>
            Free Shipping
          </span>

        </div>

        {/* SUBTOTAL */}
        <div className="mini-cart-subtotal">

          <span>
            Subtotal
          </span>

          <strong>
            ${subtotal.toFixed(2)}
          </strong>

        </div>

        {/* CHECKOUT */}
        <button
          type="button"
          className="mini-cart-checkout"
          onClick={handleCheckout}
        >
          Checkout
        </button>

        {/* VIEW CART */}
        <button
          type="button"
          className="mini-cart-view-cart"
          onClick={handleViewCart}
        >
          View Cart
        </button>

      </aside>
    </>
  );
}

export default MiniCart;