import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Google Map */}
        <div className="w-full h-64 md:h-80">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.999473592058!2d2.292292615674!3d48.85837307928795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fddf0c0b1b3%3A0x8d9c3f6e3e6f6f6f!2sEiffel%20Tower!5e0!3m2!1sen!2sfr!4v1610000000000!5m2!1sen!2sfr"
            className="w-full h-full border-0 rounded-lg"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        {/* Contact + Subscribe */}
        <div className="flex flex-col justify-between">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
            <p className="flex items-center gap-2 mb-2">
              <span className="material-icons">phone</span> +01 123467890
            </p>
            <p className="flex items-center gap-2 mb-2">
              <span className="material-icons">email</span> demo@gmail.com
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-yellow-400">Facebook</a>
              <a href="#" className="hover:text-yellow-400">Twitter</a>
              <a href="#" className="hover:text-yellow-400">LinkedIn</a>
              <a href="#" className="hover:text-yellow-400">Instagram</a>
            </div>
          </div>

          {/* Subscribe Form */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold mb-2">Subscribe</h4>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="flex-1 bg-white px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-white text-center py-4 text-sm text-black">
        <p>Copyright 2019 All Right Reserved By. Free html Templates</p>
        <p>Distributed By. ThemeWagon</p>
      </div>
    </footer>
  );
};

export default Footer;
