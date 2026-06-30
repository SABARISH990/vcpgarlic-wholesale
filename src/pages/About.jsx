import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Sprout, 
  Award, 
  CheckCircle, 
  TrendingUp, 
  Heart, 
  MapPin,
  Clock
} from "lucide-react";

export default function About() {
  const qualitySteps = [
    {
      title: "Curing & Air Drying",
      description: "Harvested garlic bulbs undergo meticulous natural air-drying for 12-15 days in shaded, high-ventilation sheds to lower surface moisture, hardening the skins and locking in garlic flavor."
    },
    {
      title: "Calibration & Sizing",
      description: "Our state-of-the-art sorting lines precisely calibrate bulbs based on diameter (35mm up to 70mm+). Any pre-maturely sprouted, damaged, or double-bulbed units are hand-filtered out."
    },
    {
      title: "Sprout & Humidity Arrest",
      description: "Bulbs are stored in modern humidity-controlled cold chambers operating strictly at 65% relative humidity and sub-zero temperatures (-1.5°C to -3°C) to arrest sprouting and ensure long-term stability."
    },
    {
      title: "Phyto-Sanitary Certification",
      description: "Before loading, shipping cargo undergoes official agricultural inspections. We provide complete chemical residue clearances, non-GMO declarations, and organic verification sheets."
    }
  ];

  const values = [
    {
      icon: <Sprout className="w-6 h-6 text-emerald-600" />,
      title: "Agro-Ecological Care",
      text: "We promote sustainable, certified organic cultivation techniques that nourish rural soils, protect local water streams, and prevent pesticide pollution."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: "Trace-To-Farm Accountability",
      text: "Every bulk mesh bag or master carton includes a QR dispatch code, allowing wholesale buyers to trace the garlic directly to the contract farming cluster."
    },
    {
      icon: <Heart className="w-6 h-6 text-emerald-600" />,
      title: "Fair Grower Pricing",
      text: "We bypass multiple tiers of middlemen and offer guaranteed purchase prices to our 1,200+ partner farmers, creating sustainable rural economies."
    }
  ];

  const timelineEvents = [
    { year: "2015", title: "Humid Soil Foundation", desc: "Started as a regional garlic aggregator with 40 contract farmers in Malwa, Madhya Pradesh." },
    { year: "2018", title: "Cold Chain Deployment", desc: "Constructed our first automated cold storage unit in Pune with 5,000 metric ton capacity." },
    { year: "2021", title: "Global Export Launch", desc: "Acquired APEDA export licenses, delivering the first sea container shipment to Rotterdam." },
    { year: "2024", title: "Certified Organic Line", desc: "Acquired official national organic certificate credentials, launching specialized pesticide-free garlic." }
  ];

  return (
    <div id="about-page" className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            <Award className="w-3.5 h-3.5" />
            <span>Farming Heritage & Quality Excellence</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight leading-none">
            Our Garlic Sourcing Journey
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From the fertile black soils of central India to gourmet kitchens and retail aisles worldwide, we are committed to supply chain excellence, purity, and trace-to-farm accountability.
          </p>
        </div>

        {/* Heritage Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white border border-slate-100 rounded-3xl p-8 shadow-xs mb-20">
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-96 group">
            <img 
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80" 
              alt="Agricultural soil and crop farming" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <span className="text-emerald-400 font-bold uppercase text-xs tracking-wider">Cultivation Hub</span>
                <p className="font-display font-bold text-lg">Central India Garlic Growing Clusters</p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
              Honoring Soil, Uplifting Farmers, Safeguarding Freshness
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Founded over a decade ago, Garlic Wholesale bridged the massive gap between organic garlic growers and industrial bulk processors. Garlic is highly susceptible to humidity decay, early sprouting, and standard weight loss during transit.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              By investing in centralized solar drying yards, automatic bulb-calibration machinery, and a closed-loop humidity-managed cold storage network, we maintain the volatile allicin oils inside each clove, extending shelf life up to 8 full months.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div>
                <span className="block font-display font-extrabold text-2xl text-emerald-600">1.2K+</span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5">Partner Farmers</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-emerald-600">30K+ Sqm</span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5">Drying Sheds</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-emerald-600">100%</span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5">Pesticide Checked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Milestones & Steps */}
        <div className="space-y-12 mb-20">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-emerald-600 uppercase font-bold tracking-widest text-xs">Uncompromising Standard</h2>
            <p className="font-display font-extrabold text-3xl text-slate-900">
              Our 4-Step Quality Control Workflow
            </p>
            <p className="text-slate-500 text-sm">
              We monitor every single step, from farm sorting to cold dispatch, ensuring zero compromised bulbs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualitySteps.map((step, idx) => (
              <div 
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center font-display font-extrabold text-emerald-700">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Values */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden mb-20">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
              <span className="text-emerald-400 font-bold uppercase text-xs tracking-wider block">Agri Principles</span>
              <h2 className="font-display font-extrabold text-3xl tracking-tight text-white">
                Our Core Sourcing Values
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We believe bulk commerce shouldn't come at the cost of the environment or farmer prosperity. Our policies protect everyone involved.
              </p>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((val, idx) => (
                <div key={idx} className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-700/50 flex items-center justify-center">
                    {val.icon}
                  </div>
                  <h3 className="font-display font-bold text-base text-white">
                    {val.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {val.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline representation */}
        

        {/* Bottom banner navigation */}
        <div className="mt-20 border-t border-slate-200 pt-12 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div>
            <p className="font-display font-bold text-lg text-slate-900">Ready to discuss contract farming pricing or specifications?</p>
            <p className="text-slate-500 text-xs sm:text-sm">We provide tailored logistical freight tables (CIF/FOB) for all destinations.</p>
          </div>
          <Link
            id="about-cta"
            to="/pricing"
            className="px-6 py-3 bg-emerald-600 text-white font-bold hover:bg-emerald-700 rounded-xl transition-all"
          >
            Check Bulk Pricing & Sizing
          </Link>
        </div>

      </div>
    </div>
  );
}
