import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";

import CustomerTable from "../components/customer/CustomerTable";
import CustomerForm from "../components/customer/CustomerForm";

import Modal from "../components/common/Modal";
import SearchBar from "../components/common/SearchBar";

import {
  getCustomers,
  createCustomer,
  deleteCustomer,
} from "../services/customer";

import type { Customer } from "../types/customer";

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

  async function loadCustomers() {
    try {
      const response = await getCustomers();

      const data = Array.isArray(response)
        ? response
        : response.data || [];

      setCustomers(data);
      setFilteredCustomers(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    const value = search.toLowerCase();

    setFilteredCustomers(
      customers.filter(
        (customer) =>
          customer.name.toLowerCase().includes(value) ||
          customer.businessName.toLowerCase().includes(value) ||
          customer.mobile.includes(value)
      )
    );
  }, [search, customers]);

  async function handleCreate(customer: Omit<Customer, "id">) {
    try {
      await createCustomer(customer);

      setOpenModal(false);

      loadCustomers();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete customer?")) return;

    await deleteCustomer(id);

    loadCustomers();
  }

  function handleEdit(customer: Customer) {
    console.log(customer);

    alert("Edit feature coming next.");
  }

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Customers
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your customers
          </p>

        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
        >
          + Add Customer
        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

      </div>

      <CustomerTable
        customers={filteredCustomers}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <Modal
        open={openModal}
        title="Add Customer"
        onClose={() => setOpenModal(false)}
      >
        <CustomerForm
          onSubmit={handleCreate}
        />
      </Modal>

    </MainLayout>
  );
}

export default Customers;