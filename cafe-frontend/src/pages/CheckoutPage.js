import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CheckoutPage({ tableName }) {

    const {
        cart,
        totalAmount,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem
      } = useCart();

  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [orderType, setOrderType] = useState("DINE_IN");

  const [error, setError] = useState("");

  const placeOrder = (e) => {

    e.preventDefault();

    if (cart.length === 0) {
      setError("Please add food items first.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const orderNumber =
      "CAFE-" + Date.now();

    const order = {

      orderNumber,

      customerName,

      mobile,

      tableName: orderType === "DINE_IN"
        ? tableName
        : "Takeaway",

      orderType,

      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
      })),

      totalAmount,

      orderStatus: "ORDER_PLACED",

      paymentStatus: "PENDING",

      createdAt: new Date().toISOString()

    };

    const existingOrders = JSON.parse(
      localStorage.getItem("cafeOrders") || "[]"
    );

    existingOrders.push(order);

    localStorage.setItem(
      "cafeOrders",
      JSON.stringify(existingOrders)
    );

    clearCart();

    navigate("/tracking/" + orderNumber);

  };

  if (cart.length === 0) {

    return (

      <div className="container empty-cart">

        <h3>Your cart is empty!</h3>

        <button
          className="primary-button"
          onClick={() => navigate("/")}
        >
          Explore Menu
        </button>

      </div>

    );

  }

  return (

    <div className="container checkout-container">

      <h2>Complete Your Order</h2>

      <p>Enter your details to confirm your order.</p>

      <div className="row g-4">

        <div className="col-lg-7">

          <form
            className="checkout-card"
            onSubmit={placeOrder}
          >

            <h4>Customer Details</h4>

            <label>Full Name</label>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter your name"
              value={customerName}
              onChange={(e) =>
                setCustomerName(e.target.value)
              }
              required
            />

            <label>Mobile Number</label>

            <input
              type="tel"
              className="form-control mb-3"
              placeholder="10-digit mobile number"
              maxLength="10"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, ""))
              }
              required
            />

            <label>Table Number</label>

            <input
              type="text"
              className="form-control mb-3"
              value={tableName || "Not detected"}
              disabled
            />

            <h4 className="mt-4">Order Type</h4>

            <div className="order-type-options">

              <label className="order-option">

                <input
                  type="radio"
                  name="orderType"
                  value="DINE_IN"
                  checked={orderType === "DINE_IN"}
                  onChange={(e) =>
                    setOrderType(e.target.value)
                  }
                />

                Dine-in

              </label>

              <label className="order-option">

                <input
                  type="radio"
                  name="orderType"
                  value="TAKEAWAY"
                  checked={orderType === "TAKEAWAY"}
                  onChange={(e) =>
                    setOrderType(e.target.value)
                  }
                />

                Takeaway

              </label>

            </div>

            {error && (

              <div className="alert alert-danger mt-3">
                {error}
              </div>

            )}

            <button
              type="submit"
              className="primary-button w-100 mt-4"
            >

              Confirm Order

            </button>

          </form>

        </div>

        <div className="col-lg-5">

          <div className="checkout-card">

            <h4>Order Summary</h4>

            {cart.map((item) => (

              <div
                className="summary-item"
                key={item.id}
              >

                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>

              </div>

            ))}

            <hr />

            <div className="summary-total">

              <span>Total Amount</span>

              <strong>₹{totalAmount.toFixed(2)}</strong>

            </div>

            <p className="small text-muted mt-3">
              Payment will be available after your order
              is ready and the final bill is generated.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default CheckoutPage;