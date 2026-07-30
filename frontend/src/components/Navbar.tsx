function Navbar() {
  return (
    <div className="h-20 bg-slate-900 border-b border-slate-800 flex justify-between items-center px-8">

      <h1 className="text-2xl font-bold">
        Mini ERP CRM
      </h1>

      <div className="flex items-center gap-4">

        <div className="text-right">
          <p className="font-semibold">
            Administrator
          </p>

          <p className="text-gray-400 text-sm">
            admin@erp.com
          </p>
        </div>

        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold">
          A
        </div>

      </div>

    </div>
  );
}

export default Navbar;