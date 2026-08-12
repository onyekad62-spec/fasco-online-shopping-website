import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Product from "../pages/Product";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Confirmation from "../pages/auth/Confirmation";
import ResetPassword from "../pages/auth/ResetPassword";

const AppRoutes = () => {
  return (
    <Routes>

      
      <Route path="/" element={<Home />} />

      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />
      <Route
        path="/confirmation"
        element={<Confirmation />}
      />
      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      
      <Route path="/shop" element={<Shop />} />

      <Route
        path="/products"
        element={<Product />}
      />


      
      <Route
        path="/product/:id"
        element={<Product />}
      />

      
      <Route path="/cart" element={<Cart />} />

      
      <Route
        path="/checkout"
        element={<Checkout />}
      />

    </Routes>
  );
};

export default AppRoutes;