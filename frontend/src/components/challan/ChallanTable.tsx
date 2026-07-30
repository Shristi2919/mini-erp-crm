import type { Product, ChallanItem } from "../../types/challan";

interface Props {
  items: ChallanItem[];
  products: Product[];
  removeItem: (index: number) => void;
}

function ChallanTable({
  items,
  products,
  removeItem,
}: Props) {
  return (
    <div className="mt-8">

      <table className="w-full text-white">

        <thead>

          <tr className="border-b border-slate-700">

            <th className="text-left py-3">Product</th>

            <th className="text-left py-3">Quantity</th>

            <th className="text-left py-3">Action</th>

          </tr>

        </thead>

        <tbody>

          {items.map((item, index) => {
            const product = products.find(
              (p) => p.id === item.productId
            );

            return (
              <tr
                key={index}
                className="border-b border-slate-800"
              >
                <td className="py-3">
                  {product?.name || "-"}
                </td>

                <td>{item.quantity}</td>

                <td>
                  <button
                    onClick={() => removeItem(index)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}

export default ChallanTable;