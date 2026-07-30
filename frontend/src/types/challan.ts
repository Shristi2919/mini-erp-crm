export interface Customer {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  currentStock: number;
  unitPrice?: number;
}

export interface ChallanItem {
  productId: string;
  quantity: number;
}

export interface SalesChallan {
  id: string;
  challanNumber: string;
  customer: Customer;
  totalQuantity: number;
  createdAt: string;
}