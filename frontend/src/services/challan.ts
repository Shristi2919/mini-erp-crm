import api from "../api/axios";

export const getCustomers = () => {
  return api.get("/customers");
};

export const getProducts = () => {
  return api.get("/products");
};

export const createChallan = (data: {
  customerId: string;
  items: {
    productId: string;
    quantity: number;
  }[];
}) => {
  return api.post("/challans", data);
};

export const getAllChallans = () => {
  return api.get("/challans");
};