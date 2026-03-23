import React from "react";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r-2 border-black min-h-screen relative">
        <div className="flex items-center p-4 border-b border-black">
          <button className="text-2xl mr-3 focus:outline-none">&#9776;</button>
          <span className="font-bold text-lg">Menu</span>
        </div>
        <ul className="mt-2">
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/accounts'}>Quản lý tài khoản</li>
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/customers'}>Quản lý khách hàng</li>
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/orders'}>Quản lý hóa đơn</li>
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/products'}>Quản lý sản phẩm</li>
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/stocks'}>Quản lý kho tồn</li>
          <li className="px-4 py-3 border-b border-gray-200 cursor-pointer text-black hover:bg-gray-100 transition" onClick={() => window.location.href='/admin/revenue'}>Thống kê doanh thu</li>
        </ul>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center border-b-2 border-black px-8 py-5 bg-white">
          <span className="text-2xl font-bold text-black">Admin</span>
          <span className="text-xl font-bold text-black border-2 border-black rounded-lg px-6 py-1 bg-white tracking-widest">tenor</span>
        </header>
        {/* Nội dung động */}
        <section className="p-8 flex-1 bg-white">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
