import type { Customer } from "../../types/customer";

interface CustomerTableProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

function CustomerTable({
  customers,
  onEdit,
  onDelete,
}: CustomerTableProps) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-800 text-gray-200">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Business</th>
            <th className="p-3 text-left">Mobile</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-8 text-gray-400">
                No customers found.
              </td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr
                key={customer.id}
                className="border-b border-slate-800 hover:bg-slate-800 transition"
              >
                <td className="p-4 text-gray-200">{customer.name}</td>
                <td className="p-4 text-gray-200">{customer.businessName}</td>
                <td className="p-4 text-gray-200">{customer.mobile}</td>
                <td className="p-4 text-gray-200">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      customer.status === "ACTIVE"
                        ? "bg-green-500"
                        : customer.status === "LEAD"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => onEdit(customer)}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(customer.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerTable;