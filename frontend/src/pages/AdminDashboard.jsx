
import React from "react";

export default function AdminDashboard() {
  return (
    <>
      <div className="border-2 border-black rounded-xl bg-white mb-8 p-6">
        <h3 className="text-lg font-semibold mb-4">Thống kê tổng quan</h3>
        <div className="flex gap-8">
          <div className="flex-1 border border-black rounded-lg p-4 bg-white text-center">
            <div className="text-gray-600 mb-2">Tổng doanh thu</div>
            <div className="text-2xl font-bold text-black">1,7M</div>
          </div>
          <div className="flex-1 border border-black rounded-lg p-4 bg-white text-center">
            <div className="text-gray-600 mb-2">Số hóa đơn</div>
            <div className="text-2xl font-bold text-black">9,000</div>
          </div>
          <div className="flex-1 border border-black rounded-lg p-4 bg-white text-center">
            <div className="text-gray-600 mb-2">Khách hàng mới</div>
            <div className="text-2xl font-bold text-black">563</div>
          </div>
        </div>
      </div>
      <div className="border-2 border-black rounded-xl bg-white p-6">
        <h3 className="text-lg font-semibold mb-4">Trạng thái hệ thống</h3>
        <div className="text-gray-400">Đang cập nhật...</div>
      </div>
    </>
  );
}
