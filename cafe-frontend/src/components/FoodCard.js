import React from "react";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

function FoodCard({ item }) {

  const { addToCart } = useCart();

  return (

    <div className="food-card">

      <img
        src={item.image}
        alt={item.name}
        className="food-image"
      />

      <div className="food-content">

        <span className="food-category">
          {item.category}
        </span>

        <h5>{item.name}</h5>

        <p>{item.description}</p>

        <div className="food-bottom">

          <h5>₹{item.price.toFixed(2)}</h5>

          <button
            className="add-button"
            onClick={() => addToCart(item)}
          >

            <Plus size={18} />

            Add

          </button>

        </div>

      </div>

    </div>

  );

}

export default FoodCard;