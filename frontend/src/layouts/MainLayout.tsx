import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

interface Props {
  children: ReactNode;
}

function MainLayout({ children }: Props) {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen">

      <Sidebar />

      <div className="ml-64 flex-1">

        <Navbar />

        <div className="p-8">
          {children}
        </div>

      </div>

    </div>
  );
}

export default MainLayout;