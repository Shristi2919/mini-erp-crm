import api from "./api";
import type { Customer } from "../types/customer";

export async function getCustomers() {
  const res = await api.get("/customers");
  return res.data;
}

export async function createCustomer(data: Omit<Customer, "id">) {
  const res = await api.post("/customers", data);
  return res.data;
}

export async function updateCustomer(
  id: string,
  data: Partial<Customer>
) {
  const res = await api.put(`/customers/${id}`, data);
  return res.data;
}

export async function deleteCustomer(id: string) {
  const res = await api.delete(`/customers/${id}`);
  return res.data;
}