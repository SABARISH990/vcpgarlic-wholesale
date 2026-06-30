import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Calculator, 
  Check, 
  HelpCircle, 
  Scale, 
  Truck, 
  Package, 
  Sparkles, 
  Layers,
  ArrowRight
} from "lucide-react";
import { GARLIC_PRODUCTS } from "../data";

export default function Pricing() {
  const navigate = useNavigate();
  
  // Calculator States
  const [selectedProductId, setSelectedProductId] = useState("fresh-garlic");
  const [quantity, setQuantity] = useState(1000); // Default 1000 kg
  const [packaging, setPackaging] = useState("mesh"); // mesh, carton, jute
  
  const activeProduct = GARLIC_PRODUCTS.find(p => p.id === selectedProductId) || GARLIC_PRODUCTS[0];

  // Price Calculation Logic
  const pricePerKg = activeProduct.pricePerKg;
  const rawSubtotal = pricePerKg * quantity;

  // Volume discount tiers:
  // >= 2000kg: 5% discount
  // >= 5000kg: 10% discount
  // >= 10000kg: 15% discount
  let discountPercentage = 0;
  if (quantity >= 10000) discountPercentage = 15;
  else if (quantity >= 5000) discountPercentage = 10;
  else if (quantity >= 2000) discountPercentage = 5;

  const discountAmount = rawSubtotal * (discountPercentage / 100);

  // Packaging costs per kg:
  // mesh: ₹0 (default included)
  // carton: ₹4 / kg
  // jute: ₹2 / kg
  const packagingSurchargePerKg = packaging === "carton" ? 4 : packaging === "jute" ? 2 : 0;
  const packagingTotal = packagingSurchargePerKg * quantity;

  const finalTotalEstimate = rawSubtotal - discountAmount + packagingTotal;
  const averagePricePerKg = finalTotalEstimate / quantity;

  // Handle setting minimum quantity if user switches to a product with higher MOQ
  useEffect(() => {
    if (quantity < activeProduct.minOrderQuantityKg) {
      setQuantity(activeProduct.minOrderQuantityKg);
    }
  }, [selectedProductId]);

  const handlePreFillEnquiry = () => {
    // Navigate to Enquiry and pass the selection via state
    navigate("/enquiry", {
      state: {
        productType: activeProduct.id,
        quantityKg: quantity,
        packagingPreference: packaging,
        notes: `Pre-filled estimate from calculator. Base: ₹${pricePerKg}/kg, Est Average: ₹${averagePricePerKg.toFixed(1)}/kg, Discount tier: ${discountPercentage}%.`
      }
    });
  };

  return (
    <div id="pricing-page" className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
            <Calculator className="w-3.5 h-3.5" />
            <span>FOB & CIF Standard Sourcing Quotes</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight leading-none">
            Wholesale Pricing & Sizing
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Transparent, bulk price thresholds. Direct shipping coordinates from Pune Cold Warehouse with robust volume discount brackets for international and domestic partners.
          </p>
        </div>

        {/* 1. PRODUCT CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {GARLIC_PRODUCTS.map((product) => {
            const isOrganic = product.id === "organic-garlic";
            const isPremium = product.id === "premium-garlic";
            
            return (
              <div 
                id={`pricing-card-${product.id}`}
                key={product.id}
                className={`bg-white rounded-3xl overflow-hidden border flex flex-col justify-between transition-all duration-300 relative group shadow-xs ${
                  isPremium 
                    ? "border-emerald-500 shadow-md ring-4 ring-emerald-500/10 md:-translate-y-2" 
                    : "border-slate-100 hover:border-slate-300 hover:shadow-lg"
                }`}
              >
                {/* Popularity Badge */}
                {isPremium && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 bg-emerald-600 text-white font-bold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-b-xl shadow-sm z-10">
                    Highest Exporter Choice
                  </div>
                )}
                {isOrganic && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 bg-teal-600 text-white font-bold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-b-xl shadow-sm z-10">
                    100% Eco Certified
                  </div>
                )}

                {/* Card Top */}
                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      {product.grade}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {product.name}
                    </h3>
                  </div>

                  {/* Pricing Circle */}
                  <div className="flex items-baseline space-x-1.5">
                    <span className="font-display font-black text-5xl text-slate-900">
                      ₹{product.pricePerKg}
                    </span>
                    <span className="text-slate-500 font-medium text-sm">/ Per Kg</span>
                  </div>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-4 pt-4 border-t border-slate-50">
                    <h4 className="text-xs uppercase font-extrabold text-slate-900 tracking-wider flex items-center">
                      <Layers className="w-4 h-4 text-emerald-600 mr-1.5 shrink-0" />
                      Grade Characteristics
                    </h4>
                    <ul className="space-y-2.5">
                      {product.characteristics.map((char, index) => (
                        <li key={index} className="flex items-start text-xs text-slate-600">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mr-2 mt-0.5" />
                          <span>{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Details */}
                <div className="p-8 bg-slate-50 border-t border-slate-100 space-y-4">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Minimum Order (MOQ):</span>
                      <span className="font-bold text-slate-900">{product.minOrderQuantityKg} kg</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Available Packaging:</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {product.packagingOptions[0].split(" ")[0]} Mesh / Jute / Cartons
                      </span>
                    </div>
                  </div>

                  <button
                    id={`pricing-btn-select-${product.id}`}
                    onClick={() => {
                      setSelectedProductId(product.id);
                      setQuantity(product.minOrderQuantityKg);
                      // scroll to calculator smoothly
                      const calcElement = document.getElementById("quote-calculator");
                      if (calcElement) {
                        calcElement.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                      isPremium 
                        ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/10" 
                        : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
                    }`}
                  >
                    Load into Cost Calculator
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. INTERACTIVE ESTIMATION CALCULATOR */}
        <div id="quote-calculator" className="bg-white border border-slate-200/60 rounded-3xl shadow-xl overflow-hidden mb-16">
          <div className="bg-gradient-to-r from-emerald-800 to-teal-950 p-6 sm:p-8 text-white relative">
            <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center space-x-1 text-xs bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-emerald-500/30">
                  <Sparkles className="w-3 h-3 text-emerald-400 animate-spin" />
                  <span>Interactive Estimation Panel</span>
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  Wholesale Volume & Logistics Calculator
                </h2>
                <p className="text-emerald-100 text-xs sm:text-sm">
                  Estimate final wholesale rates with instant volume discounts and custom packaging configurations.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shrink-0">
                <span className="block text-[10px] text-emerald-300 uppercase font-bold tracking-widest text-center">Discount Tiers</span>
                <span className="block text-xs text-white text-center mt-1">2T+: <span className="font-bold text-emerald-300">5%</span> | 5T+: <span className="font-bold text-emerald-300">10%</span> | 10T+: <span className="font-bold text-emerald-300">15%</span></span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Calculator Controls (Left 7 Columns) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-8">
              
              {/* Product Select buttons */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  1. Select Garlic Grade
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {GARLIC_PRODUCTS.map((p) => {
                    const isSelected = selectedProductId === p.id;
                    return (
                      <button
                        id={`calc-grade-select-${p.id}`}
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProductId(p.id)}
                        className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all ${
                          isSelected 
                            ? "border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-500/10" 
                            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span className={`text-[10px] uppercase font-bold mb-1 ${isSelected ? "text-emerald-700" : "text-slate-400"}`}>
                          ₹{p.pricePerKg}/kg
                        </span>
                        <span className="font-display font-bold text-sm text-slate-900 leading-none">
                          {p.name.split(" ")[1]} Grade
                        </span>
                        <span className="text-[10px] text-slate-500 mt-2">
                          MOQ: {p.minOrderQuantityKg}kg
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Input slider and textbox */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    2. Order Quantity (in Kilograms)
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      id="calc-quantity-input"
                      type="number"
                      min={activeProduct.minOrderQuantityKg}
                      max={25000}
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setQuantity(val);
                      }}
                      className="w-28 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-semibold font-mono text-center focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                    />
                    <span className="text-sm font-bold text-slate-500">kg</span>
                  </div>
                </div>

                {/* Slider */}
                <div className="space-y-2">
                  <input
                    id="calc-quantity-slider"
                    type="range"
                    min={activeProduct.minOrderQuantityKg}
                    max={25000}
                    step={100}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <span>MOQ: {activeProduct.minOrderQuantityKg}kg</span>
                    <span>10,000kg (10 Tons)</span>
                    <span>25,000kg (25 Tons)</span>
                  </div>
                </div>

                {/* Error safeguard check */}
                {quantity < activeProduct.minOrderQuantityKg && (
                  <p className="text-rose-600 text-xs font-semibold">
                    * The minimum wholesale volume for {activeProduct.name} is {activeProduct.minOrderQuantityKg} kg.
                  </p>
                )}
              </div>

              {/* Packaging Type Selector */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  3. Select Bulk Packaging Material
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "mesh", name: "Mesh Bags", price: "Free", desc: "5kg-20kg breathable ventilation" },
                    { id: "jute", name: "Jute Sacks", price: "+₹2/kg", desc: "10kg-20kg ecological organic fabric" },
                    { id: "carton", name: "Corrugated Cartons", price: "+₹4/kg", desc: "10kg dry luxury export boxes" }
                  ].map((pkg) => {
                    const isSelected = packaging === pkg.id;
                    return (
                      <button
                        id={`calc-pkg-select-${pkg.id}`}
                        key={pkg.id}
                        type="button"
                        onClick={() => setPackaging(pkg.id)}
                        className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all ${
                          isSelected 
                            ? "border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-500/10" 
                            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="font-display font-bold text-sm text-slate-900 leading-none">
                            {pkg.name}
                          </span>
                          <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-sm font-bold font-mono">
                            {pkg.price}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 mt-2 leading-tight">
                          {pkg.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Calculations Result (Right 5 Columns) */}
            <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col justify-between">
              
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg text-slate-900 border-b pb-3 flex items-center">
                  <Scale className="w-5 h-5 text-emerald-600 mr-2 shrink-0" />
                  Estimate Breakdown
                </h3>

                {/* Sub-computations */}
                <div className="space-y-3.5 text-sm font-medium text-slate-600 font-mono">
                  
                  {/* Base rate */}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Base Garlic Price:</span>
                    <span className="text-slate-900">₹{pricePerKg} / kg</span>
                  </div>

                  {/* Quantity volume total */}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Raw Subtotal ({quantity} kg):</span>
                    <span className="text-slate-900">₹{rawSubtotal.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Discount percentage */}
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 flex items-center">
                      Volume Discount:
                      {discountPercentage > 0 && (
                        <span className="ml-1.5 bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-sm">
                          {discountPercentage}% Off
                        </span>
                      )}
                    </span>
                    <span className={discountAmount > 0 ? "text-emerald-600 font-bold" : "text-slate-400"}>
                      - ₹{discountAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Packaging cost */}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Packaging Surcharge:</span>
                    <span className={packagingTotal > 0 ? "text-slate-900" : "text-slate-400"}>
                      + ₹{packagingTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-dashed border-slate-200 my-4"></div>

                  {/* Total Estimate */}
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="font-sans font-bold text-slate-900 text-base">Final Est. Quote:</span>
                    <div className="text-right">
                      <span className="font-display font-black text-3xl text-emerald-700 block">
                        ₹{finalTotalEstimate.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-0.5 uppercase">
                        (Average ₹{averagePricePerKg.toFixed(1)}/kg)
                      </span>
                    </div>
                  </div>

                </div>

                {/* Warning / Informative note */}
                <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-[11px] leading-relaxed">
                  <strong>* Logistics Disclaimer:</strong> Calculated estimate does not include interstate customs taxes, GST (if applicable), or ocean container freight (CIF) tariffs. Speak to our team for exact shipping terms.
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 mt-6 border-t border-slate-200">
                <button
                  id="calc-submit-enquiry-btn"
                  onClick={handlePreFillEnquiry}
                  disabled={quantity < activeProduct.minOrderQuantityKg}
                  className="w-full flex items-center justify-center py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-2xl font-bold text-base transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
                >
                  Apply This Estimate to RFQ
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* 3. LOGISTICAL TERMS DETAILS */}
        <div className="bg-slate-900 text-slate-300 rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none"></div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <div className="space-y-4">
              <span className="text-emerald-400 font-bold uppercase text-xs tracking-wider">Export Agreements</span>
              <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
                Standard Wholesale Shipping Options
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                We accommodate multiple global delivery terms. Depending on your regulatory needs, our cargo coordinators provide structured paperwork for international custom channels.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start">
                  <span className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 font-bold font-mono text-xs flex items-center justify-center mr-3 shrink-0 mt-0.5">FOB</span>
                  <div>
                    <span className="text-white font-semibold block text-sm">Free On Board (FOB JNPT / Mundra Port)</span>
                    <span className="text-xs text-slate-400 leading-normal block">We handle land transport, packing, and loading onto the ship in India. Buyer takes responsibility of ocean freight.</span>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 font-bold font-mono text-xs flex items-center justify-center mr-3 shrink-0 mt-0.5">CIF</span>
                  <div>
                    <span className="text-white font-semibold block text-sm">Cost, Insurance & Freight (Global Destination Ports)</span>
                    <span className="text-xs text-slate-400 leading-normal block">We coordinate ocean freight and cargo insurance directly to your country's receiving harbor. Recommended for new importers.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-emerald-400 font-bold uppercase text-xs tracking-wider block">Logistics Surcharges</span>
              <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
                Bulk Cargo Loading Schedule
              </h3>
              <div className="border border-slate-800 rounded-2xl overflow-hidden font-mono text-xs">
                <div className="grid grid-cols-3 bg-slate-800 p-3 font-semibold text-white">
                  <span>Capacity Block</span>
                  <span>Transit Temp</span>
                  <span>Port Cleared</span>
                </div>
                <div className="p-3 border-t border-slate-800 flex justify-between text-slate-300">
                  <span>20ft Reefer Container (12-14 Tons)</span>
                  <span className="text-emerald-400">-1.5°C to 0°C</span>
                  <span>JNPT Port</span>
                </div>
                <div className="p-3 border-t border-slate-800 flex justify-between text-slate-300">
                  <span>40ft High Cube Reefer (24-26 Tons)</span>
                  <span className="text-emerald-400">-2°C to 0°C</span>
                  <span>Mundra Port</span>
                </div>
                <div className="p-3 border-t border-slate-800 flex justify-between text-slate-300">
                  <span>Domestic Dry Trucking (5 to 16 Tons)</span>
                  <span className="text-amber-400">Ventilated ambient</span>
                  <span>Pune Terminal</span>
                </div>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                * Note: Freight rates fluctuate weekly depending on container supply indices. Contact our dispatch department to secure stable price locks.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
