import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Sprout, 
  ArrowRight, 
  CheckCircle, 
  ChevronDown, 
  ShieldCheck, 
  Award, 
  TrendingUp, 
  Sparkles,
  Truck,
  Building
} from "lucide-react";
import { GARLIC_PRODUCTS, WHOLESALE_STATS, WHOLESALE_BENEFITS, FAQ_ITEMS } from "../data";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div id="home-page" className="relative overflow-hidden bg-slate-50">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative py-20 lg:py-28 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-emerald-100/80 border border-emerald-200/50 px-3.5 py-1.5 rounded-full text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span>India's Trusted Garlic Supply Partner</span>
              </div>
              
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight">
                Premium Bulk Garlic <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-700">
                  Direct From Cultivators
                </span>
              </h1>
              
              <p className="text-slate-600 text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                We supply highest-grade Fresh, Supreme Export, and Certified Organic Garlic bulbs in massive volumes to global spice manufacturers, food giants, and retail chains. Optimized with cold-chain storage.
              </p>

              
              {/* CTAs */}
<div className="flex flex-col sm:flex-row gap-5 pt-6 justify-center lg:justify-start">

  {/* CALL BUTTON */}
  <a
    href="tel:+919876543210"
    className="px-10 py-5 text-lg bg-white text-emerald-900 font-bold hover:bg-green-50 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center min-w-[180px]"
  >
    📞 Call Now
  </a>

  {/* WHATSAPP BUTTON */}
  <a
    href="https://wa.me/919876543210?text=Hi%20I%20need%20bulk%20garlic%20price%20details"
    target="_blank"
    rel="noreferrer"
    className="px-10 py-5 text-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center min-w-[180px]"
  >
     WhatsApp
  </a>

</div>

              {/* Micro Trust badges */}
              <div className="pt-6 flex flex-wrap justify-center lg:justify-start items-center gap-6 text-xs text-slate-500 font-medium border-t border-slate-100 mt-8">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
                  <span>100% Quality Inspected</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Award className="w-4.5 h-4.5 text-emerald-600" />
                  <span>Export Grade Certified</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-4.5 h-4.5 text-emerald-600" />
                  <span>Cold Chain Guaranteed</span>
                </div>
              </div>
            </div>

            {/* Right Graphic Representation */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl blur-2xl opacity-10"></div>
              <div className="relative bg-white border border-slate-100 rounded-3xl p-6 shadow-xl overflow-hidden group">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Harvested Fresh Garlic"
                  className="w-full h-80 object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md border border-slate-100 p-4 rounded-2xl shadow-lg flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-emerald-700">Fresh Stock Available</span>
                    <span className="block font-display font-extrabold text-slate-900 text-lg mt-0.5">₹170 / Kg onwards</span>
                  </div>
                  <Link
                    to="/pricing"
                    className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white hover:bg-emerald-700 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section id="stats-section" className="bg-emerald-900 text-white py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {WHOLESALE_STATS.map((stat, i) => (
              <div key={i} className="space-y-1">
                <span className="block font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-emerald-300">
                  {stat.value}
                </span>
                <span className="block text-xs sm:text-sm text-emerald-100 font-medium tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT INTRO */}
      <section id="product-intro-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-emerald-600 uppercase font-bold tracking-widest text-xs">Agro Catalog</h2>
            <p className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Our Select Garlic Varieties
            </p>
            <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
              We specialize strictly in three high-demand wholesale grades, ensuring complete attention to quality control, drying uniformity, and sorting standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GARLIC_PRODUCTS.map((product) => (
              <div
                id={`product-card-${product.id}`}
                key={product.id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-lg text-sm shadow-md font-mono">
                    ₹{product.pricePerKg}/kg
                  </div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-emerald-900 font-bold px-2.5 py-1 rounded-md text-xs border border-emerald-100">
                    {product.grade}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-50">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Min Order Quantity:</span>
                      <span className="font-semibold text-slate-900">{product.minOrderQuantityKg} Kg</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Optimal Shelf Life:</span>
                      <span className="font-semibold text-slate-900">{product.shelfLife.split(" ")[0]} {product.shelfLife.split(" ")[1]} Months</span>
                    </div>
                  </div>

                  <Link
                    to="/pricing"
                    className="w-full flex items-center justify-center py-3 text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-600 hover:text-white rounded-xl transition-all"
                  >
                    View Grades & Sizing
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section id="why-choose-us" className="py-20 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-emerald-600 uppercase font-bold tracking-widest text-xs">Unmatched Capabilities</h2>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Streamlined Bulk Garlic Distribution Networks
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
                With deep agricultural roots and a high-tech supply chain network, we fulfill multi-ton shipments continuously with extreme grade compliance.
              </p>
              <div className="pt-4 space-y-3">
                <div className="flex items-center space-x-3 text-sm text-slate-700 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Direct contracts with 1,200+ specialized farmers</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-700 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Global customs documentation and phyto-sanitary clearances</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-700 font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>State of the art automated bulb size calibration machinery</span>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center text-sm font-bold text-emerald-700 hover:text-emerald-800 hover:translate-x-1 transition-transform"
                >
                  Learn about our agricultural history
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Right side bento style benefit cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHOLESALE_BENEFITS.map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-300 space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">
                    {idx === 0 && <Building className="w-6 h-6" />}
                    {idx === 1 && <CheckCircle className="w-6 h-6" />}
                    {idx === 2 && <ShieldCheck className="w-6 h-6" />}
                    {idx === 3 && <Truck className="w-6 h-6" />}
                  </div>
                  <h4 className="font-display font-bold text-base text-slate-900">
                    {benefit.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FAQ SECTION */}
      <section id="faq-section" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-emerald-600 uppercase font-bold tracking-widest text-xs">Help & Transparency</h2>
            <p className="font-display font-extrabold text-3xl text-slate-900 tracking-tight">
              Frequently Asked Questions
            </p>
            <p className="text-slate-500 text-sm">
              All you need to know about bulk garlic orders, maritime exports, shipping cold conditions, and transaction security.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen ? "border-emerald-300 bg-emerald-50/20" : "border-slate-100 bg-white hover:border-slate-200"
                  }`}
                >
                  <button
                    id={`faq-btn-${index}`}
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-semibold text-slate-900 text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "transform rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-60 border-t border-slate-100" : "max-h-0"
                    }`}
                  >
                    <p className="p-5 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION CONTAINER */}
      <section id="final-cta" className="py-16 bg-gradient-to-br from-emerald-800 to-teal-950 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl">
            Need Multiple Tons of Certified Fresh Garlic?
          </h3>
          <p className="text-emerald-100 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Get personalized wholesale quotes, container freight estimation (CIF/FOB terms), and custom grade sorting schedules within 2 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              id="cta-enquiry"
              to="/enquiry"
              className="px-8 py-4 bg-white text-emerald-900 font-bold hover:bg-emerald-50 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Request Customs & Pricing Sheet
            </Link>
            <Link
              id="cta-contact"
              to="/contact"
              className="px-8 py-4 border border-emerald-400/50 hover:bg-emerald-700/50 text-white font-bold rounded-xl transition-all"
            >
              Speak with Export Officer
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
