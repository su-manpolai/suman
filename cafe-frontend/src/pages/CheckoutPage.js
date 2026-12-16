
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

  // Increase item quantity
  const handleIncrease = (itemId) => {
    increaseQuantity(itemId);
    setError("");
  };

  // Decrease item quantity
  const handleDecrease = (itemId) => {
    decreaseQuantity(itemId);
    setError("");
  };

  // Remove individual item
  const handleRemove = (itemId) => {
    removeItem(itemId);
    setError("");
  };

  // Add more items without clearing existing cart
  const handleAddMore = () => {
    navigate("/");
  };

  // Decline entire order
  const handleDeclineOrder = () => {

    const confirmDecline = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (confirmDecline) {
      clearCart();
      navigate("/");
    }
  };

  // Confirm and place order
  const placeOrder = (e) => {

    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Please add food items first.");
      return;
    }

    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (orderType === "DINE_IN" && !tableName) {
      setError("Table number not detected. Please scan the table QR code again.");
      return;
    }

    const orderNumber = "CAFE-" + Date.now();

    const order = {

      orderNumber,

      customerName: customerName.trim(),

      mobile,

      tableName: orderType === "DINE_IN"
        ? tableName
        : "Takeaway",

      orderType,

      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
        subtotal: Number(item.price) * item.quantity
      })),

      totalAmount: Number(totalAmount),

      orderStatus: "ORDER_PLACED",

      paymentStatus: "PENDING",

      createdAt: new Date().toISOString()

    };

    try {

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

    } catch (err) {

      console.error("Order placement failed:", err);

      setError("Unable to place order. Please try again.");

    }

  };

  // Empty cart
  if (cart.length === 0) {

    return (

      <div className="container empty-cart text-center py-5">

        <h3>Your cart is empty!</h3>

        <p>Add some delicious food to continue.</p>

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

    <div className="container checkout-container py-4">

      <h2>Complete Your Order</h2>

      <p>Review your items and confirm your order.</p>

      <div className="row g-4">

        {/* CUSTOMER DETAILS */}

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
              value={orderType === "DINE_IN"
                ? tableName || "Not detected"
                : "Takeaway"
              }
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

            <button
              type="button"
              className="btn btn-outline-danger w-100 mt-2"
              onClick={handleDeclineOrder}
            >
              Decline Order
            </button>

          </form>

        </div>


        {/* ORDER SUMMARY */}

        <div className="col-lg-5">

          <div className="checkout-card">

            <h4>Order Summary</h4>

            {cart.map((item) => (

              <div
                className="summary-item border-bottom py-3"
                key={item.id}
              >

                <div className="d-flex justify-content-between">

                  <strong>{item.name}</strong>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>

                <div className="d-flex justify-content-between align-items-center mt-2">

                  <div className="d-flex align-items-center gap-2">

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleDecrease(item.id)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      -
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleIncrease(item.id)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>

                  </div>

                  <strong>
                    ₹{(
                      Number(item.price) * item.quantity
                    ).toFixed(2)}
                  </strong>

                </div>

              </div>

            ))}

            {/* ADD MORE ITEMS */}

            <button
              type="button"
              className="btn btn-outline-primary w-100 mt-3"
              onClick={handleAddMore}
            >
              + Add More Items
            </button>

            <hr />

            {/* TOTAL */}

            <div className="summary-total d-flex justify-content-between">

              <span>Total Amount</span>

              <strong>
                ₹{Number(totalAmount).toFixed(2)}
              </strong>

            </div>

            <p className="small text-muted mt-3">
              Review your order carefully before confirming.
              Payment will be available after your order is
              ready and the final bill is generated.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default CheckoutPage;
