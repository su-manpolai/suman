import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Coffee } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar({ tableName }) {

  const { totalItems } = useCart();

  return (

    <nav className="navbar navbar-expand-lg cafe-navbar">

      <div className="container">

        <Link to="/" className="navbar-brand cafe-logo">

          <Coffee size={28} />

          <span> Cafe Aroma</span>

        </Link>

        <div className="d-flex align-items-center gap-3">

          <span className="table-label">
            {tableName || "Guest"}
          </span>

          <Link to="/checkout" className="cart-button">

            <ShoppingBag size={20} />

            <span>Cart ({totalItems})</span>

          </Link>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;