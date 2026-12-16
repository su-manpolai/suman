import React, {
    createContext,
    useContext,
    useState,
    useEffect
  } from "react";
  
  const CartContext = createContext();
  
  export const CartProvider = ({ children }) => {
  
    const [cart, setCart] = useState(() => {
      const savedCart = localStorage.getItem("cafeCart");
  
      return savedCart ? JSON.parse(savedCart) : [];
    });
  
    useEffect(() => {
      localStorage.setItem("cafeCart", JSON.stringify(cart));
    }, [cart]);
  
    const addToCart = (item) => {
  
      setCart((previousCart) => {
  
        const existingItem = previousCart.find(
          (cartItem) => cartItem.id === item.id
        );
  
        if (existingItem) {
  
          return previousCart.map((cartItem) =>
            cartItem.id === item.id
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity + 1
                }
              : cartItem
          );
  
        }
  
        return [
          ...previousCart,
          {
            ...item,
            quantity: 1
          }
        ];
  
      });
  
    };
  
    const increaseQuantity = (id) => {
  
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
  
    };
  
    const decreaseQuantity = (id) => {
  
      setCart((previousCart) =>
        previousCart
          .map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
  
    };
  
    const removeItem = (id) => {
  
      setCart((previousCart) =>
        previousCart.filter((item) => item.id !== id)
      );
  
    };
  
    const clearCart = () => {
      setCart([]);
    };
  
    const totalAmount = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  
    const totalItems = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  
    return (
  
      <CartContext.Provider
        value={{
          cart,
          addToCart,
          increaseQuantity,
          decreaseQuantity,
          removeItem,
          clearCart,
          totalAmount,
          totalItems
        }}
      >
  
        {children}
  
      </CartContext.Provider>
  
    );
  
  };
  
  export const useCart = () => useContext(CartContext);