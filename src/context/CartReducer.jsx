export const initialState = {
  cartItems: [],
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload;

      const existingItem = state.cartItems.find(
        (cartItems) => cartItems.id === item.id,
      );

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((cartItems) =>
            cartItems.id === item.id
              ? {
                  ...cartItems,
                  quantity: cartItems.quantity + 1,
                }
              : cartItems,
          ),
        };
      }

      return {
        ...state,
        cartItems: [...state.cartItems, { ...item, quantity: 1 }],
      };
    }

    case "DECREMENT": {
      const id = action.payload;

      return {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case "INCREMENT": {
      const id = action.payload;

      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      };
    }

    case "REMOVE_FROM_CART":{
       const id = action.payload;
       
       return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !==id),
       };
    }

    default:
        return state;
  }
}
