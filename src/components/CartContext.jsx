import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext(null);

const loadCart =()=> {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : { items: [] };
  } catch {
    return { items: [] };
  }
}

 const cartReducer =(state, action)=> {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      return {
        items: exists
          ? state.items.map((i) =>
              i.id === exists.id ? { ...i, quantity: i.quantity + 1 } : i
            )
          : [...state.items, { ...action.payload, quantity: 1 }],
      };
    }
    case "INCREASE":
      return {
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    case "DECREASE":
      return {
        items: state.items
          .map((i) =>
            i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i
          )
          .filter((i) => i.quantity > 0),
      };
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.payload) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}




 export const CartProvider=({ children })=> {
  const [state, dispatch] = useReducer(cartReducer, null, loadCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items: state.items, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}




export const useCart=()=> {
  return useContext(CartContext);
}
