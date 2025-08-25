const INIT_STATE = {
  cart: [],
};

const cartReducer = (state = INIT_STATE, action) => {
  var itemIndex = state.cart.findIndex((item) => item.id === action.payload.id);
  switch (action.type) {
    case "ADD_TO_CART":
      if (itemIndex >= 0) {
        state.cart[itemIndex].qnty += 1;
        return {
          cart: [...state.cart],
        };
      } else {
        const temp = { ...action.payload, qnty: 1 };
        return {
          cart: [temp, ...state.cart],
        };
      }

    case "DLT_FROM_CART":
      let item = state.cart[itemIndex];
      if (item.qnty > 1) {
        item.qnty -= 1;
        return {
          cart: [...state.cart],
        };
      } else {
        item.qnty = 0;
        return {
          cart: [...state.cart.filter((item) => item.id !== action.payload)],
        };
      }

    default:
      return state;
  }
};

export default cartReducer;
