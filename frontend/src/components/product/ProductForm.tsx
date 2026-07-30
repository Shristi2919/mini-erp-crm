import { useState } from "react";
import type { Product } from "../../types/product";

interface Props {
  onSubmit: (product: Omit<Product, "id">) => void;
}

function ProductForm({ onSubmit }: Props) {
  const [form, setForm] = useState<Omit<Product, "id">>({
    name: "",
    sku: "",
    category: "",
    unitPrice: 0,
    currentStock: 0,
    minStockAlert: 0,
    warehouse: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "unitPrice" ||
        name === "currentStock" ||
        name === "minStockAlert"
          ? Number(value)
          : value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSubmit(form);

    setForm({
      name: "",
      sku: "",
      category: "",
      unitPrice: 0,
      currentStock: 0,
      minStockAlert: 0,
      warehouse: "",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        name="sku"
        placeholder="SKU"
        value={form.sku}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        type="number"
        name="unitPrice"
        placeholder="Price"
        value={form.unitPrice}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        type="number"
        name="currentStock"
        placeholder="Current Stock"
        value={form.currentStock}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        type="number"
        name="minStockAlert"
        placeholder="Minimum Stock Alert"
        value={form.minStockAlert}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <input
        name="warehouse"
        placeholder="Warehouse"
        value={form.warehouse}
        onChange={handleChange}
        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-semibold"
      >
        Save Product
      </button>
    </form>
  );
}

export default ProductForm;