import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle,
  Clock, 
  ChefHat,
  PackageCheck,
  HopOff
} from "lucide-react";

function TrackingPage() {

  const { orderNumber } = useParams();

  const [order, setOrder] = useState(null);

  useEffect(() => {

    const orders = JSON.parse(
      localStorage.getItem("cafeOrders") || "[]"
    );

    const foundOrder = orders.find(
      (item) => item.orderNumber === orderNumber
    );

    setOrder(foundOrder || null);

  }, [orderNumber]);

  if (!order) {

    return (

      <div className="container text-center py-5">

        <h3>Order Not Found</h3>

        <Link to="/" className="primary-button">
          Back to Menu
        </Link>

      </div>

    );

  }


  const steps = [
    {
      status: "ORDER_PLACED",
      title: "Order Placed",
      description: "Your order is confirmed."
    },
    {
      status: "PREPARING",
      title: "Preparing",
      description: "Our kitchen is preparing your food."
    },
    {
      status: "READY",
      title: "Ready",
      description: "Your food is ready."
    }
  ];

  const currentIndex = steps.findIndex(
    (step) => step.status === order.orderStatus
  );

  return (

    <div className="container tracking-container">

      <div className="tracking-card">

        <div className="text-center">

          <div className="success-icon">
            <CheckCircle size={45} />
          </div>

          <h2>Thank You, {order.customerName}!</h2>

          <p>Your order has been successfully placed.</p>

          <h5>Order ID: {order.orderNumber}</h5>

          <span className="table-label">
            {order.tableName}
          </span>

        </div>

        <hr />

        <h4>Order Status</h4>

        <div className="tracking-steps">

          {steps.map((step, index) => {

            const completed = index <= currentIndex;

            const Icon =
              index === 0
                ? CheckCircle
                : index === 1
                ? ChefHat
                : PackageCheck;

            return (

              <div
                className={
                  completed
                    ? "tracking-step completed"
                    : "tracking-step"
                }
                key={step.status}
              >

                <div className="step-icon">

                  <Icon size={22} />

                </div>

                <div>

                  <h5>{step.title}</h5>

                  <p>{step.description}</p>

                </div>

              </div>

            );

          })}

        </div>

        <div className="bill-summary">

          <h4>Order Summary</h4>

          {order.items.map((item) => (

            <div className="summary-item" key={item.id}>

              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>₹{item.subtotal.toFixed(2)}</strong>

            </div>

          ))}

          <hr />

          <div className="summary-total">

            <span>Total</span>

            <strong>₹{order.totalAmount.toFixed(2)}</strong>

          </div>

          <div className="mt-3">

            <span>Payment: </span>

            <strong>
              {order.paymentStatus}
            </strong>

          </div>

        </div>

        <div className="alert alert-info mt-4">

          {order.orderStatus === "ORDER_PLACED"
            ? "Your order is confirmed and waiting for preparation."
            : order.orderStatus === "PREPARING"
            ? "Your food is currently being prepared."
            : "Your food is ready. Enjoy your meal!"}

        </div>

        <Link to="/" className="primary-button d-block text-center">
          Back to Menu
        </Link>

      </div>

    </div>

  );

}

export default TrackingPage;