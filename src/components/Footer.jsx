import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-8 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
            <li><a href="/terms" className="hover:underline">Terms & Services</a></li>
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
          <p>📍 Trivandrum | Ernakulam</p>
          <p>📧 info@chakracom.net</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>

      <p className="text-center mt-6 text-gray-400 text-sm">
        © 2025 ChakraCom. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
