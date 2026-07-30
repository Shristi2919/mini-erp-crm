import { useEffect, useState } from "react";

import MainLayout from "../layouts/MainLayout";
import Modal from "../components/common/Modal";
import SearchBar from "../components/common/SearchBar";

import ProductForm from "../components/product/ProductForm";
import ProductTable from "../components/product/ProductTable";

import {
  getProducts,
  createProduct,
  deleteProduct,
} from "../services/product";

import type { Product } from "../types/product";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  async function loadProducts() {
    try {
      const response = await getProducts();

      const data = Array.isArray(response)
        ? response
        : response.data || [];

      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const value = search.toLowerCase();

    setFilteredProducts(
      products.filter(
        (product) =>
          product.name.toLowerCase().includes(value) ||
          product.sku.toLowerCase().includes(value) ||
          product.category.toLowerCase().includes(value)
      )
    );
  }, [search, products]);

  async function handleCreate(product: Omit<Product, "id">) {
    await createProduct(product);
    setOpen(false);
    loadProducts();
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete Product?")) return;

    await deleteProduct(id);

    loadProducts();
  }

  function handleEdit(product: Product) {
    console.log(product);
    alert("Edit coming next");
  }

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Products
          </h1>

          <p className="text-gray-400">
            Manage Products
          </p>

        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 px-6 py-3 rounded-xl"
        >
          + Add Product
        </button>

      </div>

      <div className="mb-6">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

      </div>

      <ProductTable
        products={filteredProducts}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <Modal
        open={open}
        title="Add Product"
        onClose={() => setOpen(false)}
      >
        <ProductForm
          onSubmit={handleCreate}
        />
      </Modal>

    </MainLayout>
  );
}

export default Products;