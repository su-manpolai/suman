import React, { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";

import MenuPage from "./pages/MenuPage";
import CheckoutPage from "./pages/CheckoutPage";
import TrackingPage from "./pages/TrackingPage";

import { validateTable } from "./services/api";

import "./App.css";

function AppContent() {

  const [tableName, setTableName] = useState("");

  const [loading, setLoading] = useState(true);

  const [tableError, setTableError] = useState("");

  useEffect(() => {

    const params = new URLSearchParams(
      window.location.search
    );

    const token =
      params.get("table") ||
      sessionStorage.getItem("cafeTableToken");

    if (!token) {

      setTableName("Guest");

      setLoading(false);

      return;

    }

    sessionStorage.setItem("cafeTableToken", token);

    validateTable(token)

      .then((response) => {

        setTableName(response.data.tableName);

        setTableError("");

      })

      .catch((error) => {

        console.error("Table validation failed:", error);

        setTableName("");

        setTableError(
          error.response?.data?.message ||
          "Invalid or inactive table QR code."
        );

      })

      .finally(() => {

        setLoading(false);

      });

  }, []);

  if (loading) {

    return (

      <div className="container text-center py-5">

        <h4>Loading Cafe...</h4>

        <p>Validating your table QR code.</p>

      </div>

    );

  }

  if (tableError) {

    return (

      <div className="container text-center py-5">

        <h2>Invalid Table QR Code</h2>

        <p>{tableError}</p>

      </div>

    );

  }

  return (

    <>

      <Navbar tableName={tableName} />

      <Routes>

        <Route
          path="/"
          element={<MenuPage />}
        />

        <Route
          path="/checkout"
          element={
            <CheckoutPage tableName={tableName} />
          }
        />

        <Route
          path="/tracking/:orderNumber"
          element={<TrackingPage />}
        />

      </Routes>

      <footer className="footer">

        <h5>Cafe Aroma</h5>

        <p>Fresh Food. Happy Moments.</p>

        <small>
          © 2026 Cafe Aroma. All rights reserved.
        </small>

      </footer>

    </>

  );

}

function App() {

  return (

    <BrowserRouter>

      <CartProvider>

        <AppContent />

      </CartProvider>

    </BrowserRouter>

  );

}

export default App;