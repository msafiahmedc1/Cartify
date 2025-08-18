import axios from "axios";

export const GetProductsData = async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data;
};

export const GetProductById = async (id) => {
  const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
  return response.data;
};
