import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { 
  FileText, 
  Send, 
  CheckCircle, 
  Package, 
  Calendar, 
  ArrowLeft, 
  TrendingUp, 
  Sparkles,
  Info
} from "lucide-react";
import { GARLIC_PRODUCTS } from "../data";

export default function Enquiry() {
  const location = useLocation();

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [productType, setProductType] = useState("fresh-garlic");
  const [quantity, setQuantity] = useState(1000);
  const [packaging, setPackaging] = useState("mesh");
  const [timeline, setTimeline] = useState("immediate"); // immediate, 30days, contract
  const [destination, setDestination] = useState("");
  const [notes, setNotes] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [rfqTicket, setRfqTicket] = useState("");

  // Pre-fill fields if redirected from Pricing Calculator
  useEffect(() => {
    if (location.state) {
      const state = location.state;
      if (state.productType) setProductType(state.productType);
      if (state.quantityKg) setQuantity(state.quantityKg);
      if (state.packagingPreference) setPackaging(state.packagingPreference);
      if (state.notes) setNotes(state.notes);
    }
  }, [location.state]);

 const handleSubmitRfq = (e) => {
  e.preventDefault();

  const randomId = "RFQ-" + Math.floor(100000 + Math.random() * 900000);

  const message = `
📦 *New Bulk Garlic RFQ*

🆔 ID: ${randomId}

👤 Name: ${name}
🏢 Company: ${company}
📧 Email: ${email}
📞 Phone: ${phone}

🧄 Product: ${selectedProductDetails.name}
⚖️ Quantity: ${quantity} Kg
📦 Packaging: ${packaging}
🚚 Timeline: ${timeline}

🌍 Destination: ${destination || "Not specified"}

📝 Notes: ${notes || "None"}

⚡ Please provide quotation ASAP.
`;

  const phoneNumber = "919876543210"; // your WhatsApp number

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // open WhatsApp
  window.open(whatsappURL, "_blank");

  // optional UI update
  setRfqTicket(randomId);
  setSubmitted(true);

  window.scrollTo({ top: 0, behavior: "smooth" });
};

  const selectedProductDetails = GARLIC_PRODUCTS.find(p => p.id === productType) || GARLIC_PRODUCTS[0];

  return (
    <div id="enquiry-page" className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Back Link if pre-filled */}
        {location.state && !submitted && (
          <Link
            to="/pricing"
            className="inline-flex items-center text-xs font-bold text-emerald-700 hover:text-emerald-800 mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Price Calculator
          </Link>
        )}

        {/* 1. SUBMITTED SUCCESS STATE CARD */}
        {submitted ? (
          <div className="bg-white border border-emerald-100 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-8 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-500/10 flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-3">
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-md">
                RFQ Registered
              </span>
              <h1 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight">
                Bulk Quote Request Received!
              </h1>
              <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-800">{name}</strong>. Your wholesale inquiry is logged successfully. An export pricing coordinator is reviewing your shipping logistics terms.
              </p>
            </div>

            {/* Receipt Summary Block */}
            <div className="bg-slate-50 rounded-2xl p-6 max-w-lg mx-auto text-left border border-slate-100 space-y-4">
              <div className="flex justify-between items-center border-b pb-3 text-xs uppercase font-mono tracking-wider text-slate-500 font-bold">
                <span>Inquiry Receipt</span>
                <span className="text-emerald-700 font-bold">{rfqTicket}</span>
              </div>

              <div className="grid grid-cols-2 gap-y-3 text-xs font-medium">
                <span className="text-slate-400">Company:</span>
                <span className="text-slate-900 text-right">{company}</span>

                <span className="text-slate-400">Sourced Item:</span>
                <span className="text-slate-900 text-right">{selectedProductDetails.name}</span>

                <span className="text-slate-400">Order Mass:</span>
                <span className="text-slate-900 text-right font-mono font-bold">{quantity.toLocaleString()} Kilograms</span>

                <span className="text-slate-400">Packing Mode:</span>
                <span className="text-slate-900 text-right capitalize">{packaging} packing</span>

                <span className="text-slate-400">Timeline Limit:</span>
                <span className="text-slate-900 text-right capitalize">{timeline === "immediate" ? "Immediate Delivery" : timeline === "30days" ? "Within 30 Days" : "Annual Contract Rate"}</span>

                {destination && (
                  <>
                    <span className="text-slate-400">Target Port:</span>
                    <span className="text-slate-900 text-right">{destination}</span>
                  </>
                )}
              </div>
            </div>

            <div className="pt-4 border-t max-w-xl mx-auto flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setQuantity(1000);
                  setDestination("");
                  setNotes("");
                }}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-all"
              >
                Submit New RFQ
              </button>
              <Link
                to="/"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm transition-all shadow-md"
              >
                Return to Homepage
              </Link>
            </div>

            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
              ⚡ SLA Guarantee: Response within 2 business hours with full ocean transit pricing sheet.
            </p>
          </div>
        ) : (
          
          /* 2. THE RFQ FORM CONTAINER */
          <div className="bg-white border border-slate-200/60 rounded-3xl shadow-xl overflow-hidden">
            
            {/* Header banner */}
            <div className="bg-slate-900 p-8 text-white relative">
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none"></div>
              <div className="relative z-10 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-display font-extrabold text-2xl text-white tracking-tight">
                    Wholesale Request For Quote
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm">
                    Fill in your shipping details below to generate a formal wholesale contract proposal.
                  </p>
                </div>
              </div>
            </div>

            {/* Notice for Pre-filled parameters */}
            {location.state && (
              <div className="bg-emerald-50 border-b border-emerald-100 px-8 py-3.5 flex items-center space-x-2.5 text-emerald-800 text-xs font-medium">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>We have pre-filled the garlic grade, weight, and packing preference from your active calculator session!</span>
              </div>
            )}

            {/* Form */}
            <form id="rfq-wholesale-form" onSubmit={handleSubmitRfq} className="p-6 sm:p-10 space-y-6">
              
              {/* SECTION A: CORPORATE PROFILE */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-sm uppercase text-slate-400 tracking-wider border-b pb-2">
                  1. Corporate Identity
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Contact Person *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Company Name *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. SpiceWorld Trading Ltd"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sourcing@company.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Contact Phone *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 555-019-2834"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION B: CARGO SPECIFICATIONS */}
              <div className="space-y-4 pt-4">
                <h3 className="font-display font-bold text-sm uppercase text-slate-400 tracking-wider border-b pb-2">
                  2. Cargo Specifications & Volumes
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Grade selection */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Select Garlic Grade *
                    </label>
                    <select
                      id="rfq-product-type"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    >
                      {GARLIC_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (₹{p.pricePerKg}/kg)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity input */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Required Mass (Kg) *
                    </label>
                    <input
                      id="rfq-quantity"
                      type="number"
                      required
                      min={selectedProductDetails.minOrderQuantityKg}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                    <span className="block text-[10px] text-slate-400 font-semibold mt-0.5">
                      Min MOQ: {selectedProductDetails.minOrderQuantityKg}kg
                    </span>
                  </div>

                  {/* Packaging Preference */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Bulk Packaging Model *
                    </label>
                    <select
                      id="rfq-packaging"
                      value={packaging}
                      onChange={(e) => setPackaging(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    >
                      <option value="mesh">Mesh Bags (included)</option>
                      <option value="jute">Jute Bags (+₹2/kg)</option>
                      <option value="carton">Cardboard Cartons (+₹4/kg)</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* SECTION C: SHIPPING LOGISTICS */}
              <div className="space-y-4 pt-4">
                <h3 className="font-display font-bold text-sm uppercase text-slate-400 tracking-wider border-b pb-2">
                  3. Shipping & Delivery Terms
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Delivery Timeline */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Delivery Schedule *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "immediate", label: "Immediate" },
                        { id: "30days", label: "30 Days" },
                        { id: "contract", label: "Long Contract" }
                      ].map((t) => (
                        <button
                          id={`rfq-timeline-btn-${t.id}`}
                          key={t.id}
                          type="button"
                          onClick={() => setTimeline(t.id)}
                          className={`py-2 px-3 border rounded-xl text-xs font-semibold text-center transition-all ${
                            timeline === t.id 
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" 
                              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Port/Destination */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Target Destination / Port Address
                    </label>
                    <input
                      id="rfq-destination"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Port of Hamburg, Germany (or City/State)"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>

                </div>

                {/* Additional Notes */}
                <div className="space-y-1 pt-2">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Special Shipping Requests or Quality Specifications
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. We require specific phytosanitary testing papers, custom label barcodes, or split container shipping..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Safeguard block */}
              <div className="p-4 bg-slate-50 border rounded-2xl flex items-start space-x-3 text-slate-500 text-xs">
                <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  By submitting this request, you generate a secure digital wholesale query in our system. You are under no obligation to purchase. We will compile a formal quote document (FOB/CIF details) and mail it to you.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex justify-end">
                <button
                  id="rfq-submit-btn"
                  type="submit"
                  disabled={quantity < selectedProductDetails.minOrderQuantityKg}
                  className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-base font-bold rounded-2xl transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center space-x-2 shrink-0"
                >
                  <Send className="w-4 h-4 text-emerald-100" />
                  <span>Request Wholesale Contract proposal</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
