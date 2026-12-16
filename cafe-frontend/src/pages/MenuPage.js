import React, { useState } from "react";
import menuData from "../data/menuData";
import FoodCard from "../components/FoodCard";
import { Search } from "lucide-react";

function MenuPage() {

  const [category, setCategory] = useState("All");
  const [foodType, setFoodType] = useState("Veg");


  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Burger",
    "Pizza",
    "Snacks",
    "Drinks",
    "Desserts"
  ];

 

  const filteredItems = menuData.filter((item) => {

    console.log(`Food Type: ${item.foodType}`);

    const categoryMatch =
      category === "All" || item.category === category; 

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());


    return categoryMatch && searchMatch && item.available;

  });

  return (

    <div className="container menu-container">

      <div className="hero-section">

        <span className="hero-label">
          WELCOME TO CAFE AROMA
        </span>

        <h1>
          Good Food.
          <br />
          Good Mood.
        </h1>

        <p>
          Freshly prepared food, made with love.
          Choose your favourites and order directly
          from your table.
        </p>

      </div>

      <div className="menu-heading">

        <div>
          <h2>Our Menu</h2>
          <p>Explore our delicious food collection</p>
        </div>

        <div className="search-box">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="category-list">

        {categories.map((item) => (

          <button
            key={item}
            className={
              category === item
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setCategory(item)}
          >

            {item}

          </button>

        ))}

      </div>

      <div className="row g-4">

        {filteredItems.length > 0 ? (

          filteredItems.map((item) => (

            <div
              className="col-12 col-sm-6 col-lg-4 col-xl-3"
              key={item.id}
            >

              <FoodCard item={item} />

            </div>

          ))

        ) : (
 
          <div className="col-12 text-center py-5">

            <h4>No food items found</h4>

          </div>

        )}

      </div>

    </div>

  );

}
export default MenuPage;

