import ChallanItemRow from "./ChallanItemRow";
import type {
  Customer,
  Product,
  ChallanItem,
} from "../../types/challan";

interface Props {
  customers: Customer[];
  products: Product[];
  customerId: string;
  setCustomerId: (id: string) => void;
  items: ChallanItem[];
  addItem: () => void;
  updateItem: (
    index: number,
    field: keyof ChallanItem,
    value: string | number
  ) => void;
}

function ChallanForm({
  customers,
  products,
  customerId,
  setCustomerId,
  items,
  addItem,
  updateItem,
}: Props) {
  return (
    <div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Customer */}

        <div>

          <label className="block text-gray-300 mb-2">
            Customer
          </label>

          <select
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
          >
            <option value="">
              Select Customer
            </option>

            {customers.map((customer) => (

              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.name}
              </option>

            ))}

          </select>

        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-xl text-white font-semibold">
            Products
          </h2>

          <button
            onClick={addItem}
            className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg text-white"
          >
            + Add Item
          </button>

        </div>

        {items.map((item, index) => (

          <ChallanItemRow
            key={index}
            index={index}
            item={item}
            products={products}
            updateItem={updateItem}
          />

        ))}

      </div>

    </div>
  );
}

export default ChallanForm;