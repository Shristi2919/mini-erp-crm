import api from "./api";
import type { Product } from "../types/product";

export async function getProducts() {
  const res = await api.get("/products");
  return res.data;
}

export async function createProduct(data: Omit<Product, "id">) {
  const res = await api.post("/products", data);
  return res.data;
}

export async function updateProduct(
  id: string,
  data: Partial<Product>
) {
  const res = await api.put(`/products/${id}`, data);
  return res.data;
}

export async function deleteProduct(id: string) {
  const res = await api.delete(`/products/${id}`);
  return res.data;
}