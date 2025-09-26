import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/commen/Sidebar";
import Footer from "./components/commen/Footer";

const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen dark:bg-gray-900 dark:text-white">
      {/* Sidebar fixed height, no scroll */}
      <div className="h-screen flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content scrollable */}
      <main className="flex-1 flex flex-col max-h-screen overflow-y-auto">
        <div className="flex-1 p-4">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default Layout;
