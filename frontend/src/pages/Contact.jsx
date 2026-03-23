import React from "react";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-10 mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">Liên hệ với chúng tôi</h2>
          <p className="text-lg text-gray-600 mb-8 text-center">Bạn có thắc mắc, góp ý hoặc cần tư vấn? Hãy gửi thông tin cho chúng tôi, đội ngũ sẽ phản hồi sớm nhất!</p>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Họ và tên</label>
              <input id="name" name="name" type="text" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-black focus:border-black" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input id="email" name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-black focus:border-black" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Nội dung</label>
              <textarea id="message" name="message" rows={4} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-black focus:border-black" />
            </div>
            <div>
              <button type="submit" className="w-full py-3 px-6 bg-black text-white font-semibold rounded-md shadow hover:bg-gray-800 transition">Gửi liên hệ</button>
            </div>
          </form>
          <div className="mt-8 text-center text-gray-500 text-sm">
            <div>Địa chỉ: 123 Đường Lớn, Quận 1, TP.HCM</div>
            <div>Hotline: 0901 234 567</div>
            <div>Email: support@tenor.vn</div>
          </div>
        </div>
        {/* Google Map nhúng địa chỉ */}
        <div className="w-full max-w-2xl h-64 md:h-80 mb-8 rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.502234833635!2d106.7004233153346!3d10.77637429232247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f1c1b1b1b1b%3A0x123456789abcdef!2zMTIzIMSQxrDhu51uZyBM4bujaSwgUXXhuq1uIDEsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVMOibiBI4buTIENow60gTWluaCwgVmlldG5hbQ!5e0!3m2!1svi!2s!4v1610000000000!5m2!1svi!2s"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
      <Footer />
    </div>
  );
}
