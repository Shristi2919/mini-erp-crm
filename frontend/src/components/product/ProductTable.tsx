import type { Product } from "../../types/product";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

function ProductTable({
  products,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-800">

          <tr>

            <th className="p-4 text-left">Product</th>
            <th className="p-4 text-left">SKU</th>
            <th className="p-4 text-left">Category</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-left">Stock</th>
            <th className="p-4 text-left">Warehouse</th>
            <th className="p-4 text-center">Action</th>

          </tr>

        </thead>

        <tbody>

          {products.map((product) => (

            <tr
              key={product.id}
              className="border-b border-slate-800 hover:bg-slate-800"
            >

              <td className="p-4">{product.name}</td>

              <td className="p-4">{product.sku}</td>

              <td className="p-4">{product.category}</td>

              <td className="p-4">
                ₹ {product.unitPrice}
              </td>

              <td className="p-4">

                {product.currentStock <= product.minStockAlert ? (

                  <span className="bg-red-500 px-3 py-1 rounded-full">

                    {product.currentStock}

                  </span>

                ) : (

                  <span className="bg-green-600 px-3 py-1 rounded-full">

                    {product.currentStock}

                  </span>

                )}

              </td>

              <td className="p-4">
                {product.warehouse}
              </td>

              <td className="p-4 text-center">

                <button
                  onClick={() => onEdit(product)}
                  className="bg-blue-600 px-3 py-2 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(product.id)}
                  className="bg-red-600 px-3 py-2 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ProductTable;