import React from "react";
import { Link } from "react-router-dom";
import { Sprout, Mail, Phone, MapPin, Award } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* COMPANY */}
          <div className="space-y-4">

            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                VCP Garlic <span className="text-emerald-400">Wholesale</span>
              </span>
            </div>

           </div>
          {/* LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-4">Trade Links</h3>

            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-emerald-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400">About</Link></li>
              <li><Link to="/pricing" className="hover:text-emerald-400">Pricing</Link></li>
              <li><Link to="/reviews" className="hover:text-emerald-400">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400">Contact</Link></li>
            </ul>
          </div>

          {/* LOCATION */}
          <div>
            <h3 className="text-white font-semibold mb-4">Sourcing Hub</h3>

            <div className="flex items-start text-sm">
              <MapPin className="w-4 h-4 text-emerald-500 mr-2 mt-1" />
              <div>
                <p className="text-white font-medium">Gobi, Tamil Nadu</p>
                <p className="text-slate-400 text-xs">
                  Direct farm garlic sourcing zone
                </p>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>

            <div className="space-y-3 text-sm">

              <div className="flex items-center">
                <Phone className="w-4 h-4 text-emerald-500 mr-2" />
                <a href="tel:+919876543210" className="hover:text-emerald-400">
                  +91 93427 49278
                </a>
              </div>

              <div className="flex items-center">
                <Mail className="w-4 h-4 text-emerald-500 mr-2" />
                <a href="mailto:info@garlic.com" className="hover:text-emerald-400">
                  vcpgarlic@gmail.com
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          © {currentYear}VCP Garlic Wholesale. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}