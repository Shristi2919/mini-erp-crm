import type {
  Product,
  ChallanItem,
} from "../../types/challan";

interface Props {
  index: number;
  item: ChallanItem;
  products: Product[];
  updateItem: (
    index: number,
    field: keyof ChallanItem,
    value: string | number
  ) => void;
}

function ChallanItemRow({
  index,
  item,
  products,
  updateItem,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 mb-4">

      <select
        value={item.productId}
        onChange={(e) =>
          updateItem(
            index,
            "productId",
            e.target.value
          )
        }
        className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
      >
        <option value="">
          Select Product
        </option>

        {products.map((product) => (

          <option
            key={product.id}
            value={product.id}
          >
            {product.name} ({product.currentStock})
          </option>

        ))}

      </select>

      <input
        type="number"
        min={1}
        value={item.quantity}
        onChange={(e) =>
          updateItem(
            index,
            "quantity",
            Number(e.target.value)
          )
        }
        className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
      />

    </div>
  );
}

export default ChallanItemRow;