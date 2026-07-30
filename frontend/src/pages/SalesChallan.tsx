import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ChallanForm from "../components/challan/ChallanForm";
import ChallanTable from "../components/challan/ChallanTable";
import {
  createChallan,
  getCustomers,
  getProducts,
} from "../services/challan";
import type {
  Customer,
  Product,
  ChallanItem,
} from "../types/challan";

function SalesChallan() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [customerId, setCustomerId] = useState("");

  const [items, setItems] = useState<ChallanItem[]>([]);

  const loadData = async () => {
    try {
      const customerRes = await getCustomers();
      const productRes = await getProducts();

      setCustomers(customerRes.data.data);
      setProducts(productRes.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addItem = () => {
    setItems([
      ...items,
      {
        productId: "",
        quantity: 1,
      },
    ]);
  };

  const updateItem = (
    index: number,
    field: keyof ChallanItem,
    value: string | number
  ) => {
    const updated = [...items];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setItems(updated);
  };

  const removeItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);

    setItems(updated);
  };

  const submitChallan = async () => {
    try {
      await createChallan({
        customerId,
        items,
      });

      alert("Sales Challan Created Successfully");

      setCustomerId("");
      setItems([]);

    } catch (error) {
      console.error(error);
      alert("Failed to create challan");
    }
  };

  return (
    <MainLayout>

      <h1 className="text-3xl font-bold text-white mb-8">
        Sales Challan
      </h1>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <ChallanForm
          customers={customers}
          products={products}
          customerId={customerId}
          setCustomerId={setCustomerId}
          items={items}
          addItem={addItem}
          updateItem={updateItem}
        />

        <ChallanTable
          items={items}
          products={products}
          removeItem={removeItem}
        />

        <div className="flex justify-end mt-8">

          <button
            onClick={submitChallan}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl text-white font-semibold"
          >
            Create Challan
          </button>

        </div>

      </div>

    </MainLayout>
  );
}

export default SalesChallan;