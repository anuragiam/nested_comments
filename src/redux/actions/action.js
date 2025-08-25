export const ADD = (item) => {
  return {
    type: "ADD_TO_CART",
    payload: item,
  };
};

export const DLT = (id) => {
  return {
    type: "DLT_FROM_CART",
    payload: id,
  };
};
