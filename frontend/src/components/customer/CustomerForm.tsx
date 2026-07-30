import { useState } from "react";
import type { Customer } from "../../types/customer";

interface CustomerFormProps {
  onSubmit: (data: Omit<Customer, "id">) => void;
}

function CustomerForm({ onSubmit }: CustomerFormProps) {
  const [form, setForm] = useState<Omit<Customer, "id">>({
    name: "",
    businessName: "",
    mobile: "",
    email: "",
    gstNumber: "",
    customerType: "RETAIL",
    address: "",
    status: "ACTIVE",
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 mb-6"
    >
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Customer Name"
          value={form.name}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <input
          name="businessName"
          placeholder="Business Name"
          value={form.businessName}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <input
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <input
          name="gstNumber"
          placeholder="GST Number"
          value={form.gstNumber}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <select
          name="customerType"
          value={form.customerType}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        >
          <option value="RETAIL">Retail</option>
          <option value="WHOLESALE">Wholesale</option>
          <option value="DISTRIBUTOR">Distributor</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        >
          <option value="ACTIVE">Active</option>
          <option value="LEAD">Lead</option>
          <option value="INACTIVE">Inactive</option>
        </select>

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
        />
      </div>

      <button
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Save Customer
      </button>
    </form>
  );
}

export default CustomerForm;