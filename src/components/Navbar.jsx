
 import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sprout, PhoneCall, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Wholesale Pricing", path: "/pricing" },
    { name: "Client Reviews", path: "/reviews" },
    
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-2">
            <Sprout className="text-emerald-600" />
            <span className="font-bold text-xl">
              VCP Garlic <span className="text-emerald-600">Wholesale</span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:text-emerald-600"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* CTA BUTTONS (DESKTOP) */}
          <div className="hidden lg:flex items-center gap-3">

            {/* CALL */}
            <a
              href="tel:+91 93427 49278"
              className="flex items-center px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
            >
              <PhoneCall className="w-4 h-4 mr-2" />
              Call Now
            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/9342749278?text=Hi%20I%20need%20garlic%20wholesale%20details"
              target="_blank"
              rel="noreferrer"
              className="flex items-center px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden p-2 rounded-md"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-4 space-y-3">

          {/* NAV ITEMS */}
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-gray-700 hover:text-emerald-600"
            >
              {item.name}
            </NavLink>
          ))}

          {/* CALL BUTTON */}
          <a
            href="tel:+91 91 93427 49278"
            className="block text-center bg-emerald-600 text-white py-2 rounded-lg"
          >
            📞 Call Now
          </a>

          {/* WHATSAPP BUTTON */}
          <a
            href="https://wa.me/9342749278?text=Hi%20I%20need%20garlic%20details"
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-green-500 text-white py-2 rounded-lg"
          >
            💬 WhatsApp
          </a>

        </div>
      )}

    </nav>
  );
}

