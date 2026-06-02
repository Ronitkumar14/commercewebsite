import React from 'react';
import { Link } from 'react-router-dom';
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 my-2 text-black py-3  w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-start px-4">
        <div className="flex items-center gap-2 justify-center md:justify-start">
          <img src="/shopease.svg" alt="ShopEase" className="w-6 h-6"/>
          <h1 className="text-lg font-bold">ShopEase</h1>
        </div>
        <div className="flex justify-center gap-4 text-sm">
          <Link to="/home" className="hover:text-blue-400">Home</Link>
          <Link to="/products" className="hover:text-blue-400">Products</Link>
          <Link to="/cart" className="hover:text-blue-400">Cart</Link>
          <Link to="/login" className="hover:text-blue-400">Login</Link>
        </div>
        <div className="flex flex-col text-center md:text-right gap-1 justify-center">
          <p>Email: support@shopease.com</p>
          <p>Phone: +92 300 1234567</p>
        </div>
      </div>
      <div className="text-center mt-4 text-gray-400 text-xs">
        © 2025 ShopEase. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;