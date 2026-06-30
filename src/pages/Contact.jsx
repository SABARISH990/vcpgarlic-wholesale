import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  ShieldCheck, 
  Building,
  UserCheck
} from "lucide-react";
import { CONTACT_DETAILS } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSendMessage = (e) => {
  e.preventDefault();

  if (!name || !email || !message) return;

  const contactMsg = `
📩 *New Contact Message*

👤 Name: ${name}
📧 Email: ${email}
📌 Subject: ${subject || "Not specified"}

📝 Message:
${message}
`;

  const phoneNumber = "9342749278"; // your WhatsApp number

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(contactMsg)}`;

  window.open(whatsappURL, "_blank");

  setSubmitted(true);

  setName("");
  setEmail("");
  setSubject("");
  setMessage("");

  setTimeout(() => setSubmitted(false), 4000);
};

  return (
    <div id="contact-page" className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
            <Building className="w-3.5 h-3.5" />
            <span>Operational Centers & Corporate Access</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight leading-none">
            Connect With Our Team
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Need custom pricing contracts, trade licenses clearance verification, or farm audit scheduling? Contact our sales office in Navi Mumbai or terminal warehouse in Pune.
          </p>
        </div>

        {/* 1. KEY INFO CARDS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          
          {/* Phone */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900">Telephone Lines</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Contact our sales division directly for instant price locks and volume availability.
              </p>
            </div>
            <div className="pt-4 font-mono text-xs sm:text-sm text-slate-900 font-bold border-t border-slate-50 mt-4">
              <a href={`tel:${CONTACT_DETAILS.phone}`} className="block hover:text-emerald-600">
                {CONTACT_DETAILS.phone}
              </a>
              <a href={`tel:${CONTACT_DETAILS.altPhone}`} className="block hover:text-emerald-600 text-slate-500 font-normal">
                {CONTACT_DETAILS.altPhone}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900">Corporate Email</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                For administrative requests, trade partnership applications, and supplier proposals.
              </p>
            </div>
            <div className="pt-4 font-mono text-xs sm:text-sm text-slate-900 font-bold border-t border-slate-50 mt-4 break-all">
              <a href={`mailto:${CONTACT_DETAILS.email}`} className="block hover:text-emerald-600">
                {CONTACT_DETAILS.email}
              </a>
              
            </div>
          </div>

          {/* Corporate Office */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow md:col-span-2">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900">Head Office</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Located inside the Agricultural Produce Market Complex (APMC), Sector 19, Vashi. Best for trade discussions.
              </p>
            </div>
            <div className="pt-4 text-xs text-slate-700 border-t border-slate-50 mt-4 leading-normal">
              <span className="font-semibold block text-slate-900 mb-0.5">Gobi, TamilNadu</span>
              
            </div>
          </div>

        </div>

        {/* 2. FORM & WAREHOUSE SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* General Contact Form (Left 7 Columns) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-xl text-slate-900">
                General Correspondence
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Have a non-wholesale question, press inquiry, or local delivery query? Drop us a line.
              </p>
            </div>

            {submitted && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-3 animate-fade-in">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <strong className="block">Message Dispatched Successfully!</strong>
                  <span>We have received your message and will reply via email shortly.</span>
                </div>
              </div>
            )}

            <form id="contact-form" onSubmit={handleSendMessage} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@email.com"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                  Subject of Inquiry
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Farm audit scheduling or trade sample requests..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                  Detailed Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you need support with in detail..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all resize-none"
                ></textarea>
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4 text-emerald-100" />
                <span>Transmit Secure Message</span>
              </button>

            </form>
          </div>

          {/* Operational hours & Cold Storage Location (Right 5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Terminal Warehouse Card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-slate-900">
                Main Cold Storage Warehouse
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                All bulk cargo loading, packing lines calibration, pre-cooling, and truck dispatches originate directly from our Pune highway terminal.
              </p>
              <div className="pt-4 border-t text-xs text-slate-700 leading-normal font-medium">
                <span className="block text-slate-900 font-bold mb-0.5">NH-48 National Highway, Pune</span>
                {CONTACT_DETAILS.warehouseAddress}
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900">Operational Hours</h3>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between border-b pb-1 text-slate-600">
                  <span>Sales & Contracts Team:</span>
                  <span className="font-bold text-slate-900 text-right">Mon - Sat, 9AM - 7PM</span>
                </div>
                <div className="flex justify-between border-b pb-1 text-slate-600">
                  <span>Cargo Dispatch / Loading:</span>
                  <span className="font-bold text-slate-900 text-right">24 Hours / 7 Days</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Sunday Admin Office:</span>
                  <span className="font-semibold text-rose-600 text-right">Closed</span>
                </div>
              </div>
            </div>

            {/* QA Badges Card */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none"></div>
              <div className="relative z-10 flex items-start space-x-4">
                <ShieldCheck className="w-10 h-10 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm">Verified Wholesaler Security</h4>
                  <p className="text-emerald-100 text-[11px] leading-relaxed">
                    Our trading licenses, agricultural APEDA authorizations, and export declarations are fully registered with the Government of India. Official trade audits are welcome upon formal request.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
