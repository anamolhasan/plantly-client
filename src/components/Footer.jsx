import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLeaf } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-green-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 pt-10 pb-6 mt-10 border-t">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Logo & Name */}
        <div className="flex items-center gap-2 text-2xl font-bold">
          <FaLeaf className="text-green-600 dark:text-green-400" />
          <span>Plantly</span>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Contact Us</h4>
          <p>Email: mdanamolhasan1998@gmail.com</p>
          <p>Phone: +880 1950029882</p>
          <p>Address: Brhmon-baria, Bangladesh</p>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
          <div className="flex space-x-4 text-xl">
            <a
              href="https://www.facebook.com/an.am.hsan.2024?mibextid=ZbWKwL"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600"
            >
              <FaFacebook />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
        &copy; By Anamol hasan {new Date().getFullYear()} Plantly. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
