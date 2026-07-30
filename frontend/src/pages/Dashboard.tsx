import { useEffect, useState, useCallback } from "react";
import MainLayout from "../layouts/MainLayout";
import { getDashboardStats } from "../services/dashboard";
import { FaUsers, FaBoxOpen, FaExclamationTriangle } from "react-icons/fa";

interface DashboardData {
  totalCustomers: number;
  totalProducts: number;
  lowStock: number;
}

function Dashboard() {
  const [stats, setStats] = useState<DashboardData>({
    totalCustomers: 0,
    totalProducts: 0,
    lowStock: 0,
  });

  const loadDashboard = useCallback(async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <MainLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Welcome to Mini ERP CRM
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Customers */}

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 hover:border-blue-500 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-400">
                Customers
              </p>

              <h2 className="text-5xl font-bold text-blue-400 mt-5">
                {stats.totalCustomers}
              </h2>

            </div>

            <div className="text-5xl text-blue-400">
              <FaUsers />
            </div>

          </div>

        </div>

        {/* Products */}

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 hover:border-green-500 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-400">
                Products
              </p>

              <h2 className="text-5xl font-bold text-green-400 mt-5">
                {stats.totalProducts}
              </h2>

            </div>

            <div className="text-5xl text-green-400">
              <FaBoxOpen />
            </div>

          </div>

        </div>

        {/* Low Stock */}

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 hover:border-red-500 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-400">
                Low Stock
              </p>

              <h2 className="text-5xl font-bold text-red-400 mt-5">
                {stats.lowStock}
              </h2>

            </div>

            <div className="text-5xl text-red-400">
              <FaExclamationTriangle />
            </div>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}

export default Dashboard;