import axios from "axios";

const api = axios.create({

  baseURL:
    process.env.REACT_APP_API_URL ||
    "http://localhost:8081",

  headers: {
    "Content-Type": "application/json"
  }

});

export const validateTable = (token) => {

  return api.get(
    `/api/tables/validate/${encodeURIComponent(token)}`
  );

};

export const getMenu = () => {

  return api.get("/api/menu");

};

export const createOrder = (orderData) => {

  return api.post("/api/orders", orderData);

};

export const getOrder = (orderId) => {

  return api.get(`/api/orders/${orderId}`);

};

export default api;