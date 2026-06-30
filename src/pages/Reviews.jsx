import React, { useState } from "react";
import { Star, MessageSquare, Quote, CheckCircle, Sparkles, UserCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState(TESTIMONIALS);
  
  // Submit Review States
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name || !text || !company) return;

    const newTestimonial = {
      id: String(Date.now()),
      clientName: name,
      companyName: company,
      role: role || "Corporate Partner",
      rating: rating,
      text: text,
      location: location || "India",
      date: "Today",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" // default placeholder avatar
    };

    setReviewsList([newTestimonial, ...reviewsList]);
    setSuccess(true);
    
    // Clear Form fields
    setName("");
    setCompany("");
    setRole("");
    setLocation("");
    setRating(5);
    setText("");

    // Reset success banner after 4 seconds
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div id="reviews-page" className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Verified Supply Chain Feedback</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight leading-none">
            Partner Testimonials
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Read real feedback from international importers, food manufacturing companies, and supermarket logistics heads who source several metric tons of premium garlic from us.
          </p>
        </div>

        {/* Global Summary Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-xs">
            <div className="flex justify-center text-amber-400 space-x-1 mb-2">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="block font-display font-extrabold text-2xl text-slate-900">4.9 / 5.0 Rating</span>
            <span className="block text-xs text-slate-500 font-semibold uppercase mt-1">Based on 140+ Wholesale Buyers</span>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-xs">
            <span className="block font-display font-extrabold text-2xl text-emerald-600">98.4%</span>
            <span className="block font-bold text-slate-900 text-sm mt-1">Retention Sourcing Rate</span>
            <span className="block text-xs text-slate-500 mt-0.5">Annual recurring corporate supply agreements</span>
          </div>
          <div className="bg-white border border-slate-100 p-6 rounded-2xl text-center shadow-xs">
            <span className="block font-display font-extrabold text-2xl text-emerald-600">Zero Spoilage Cargo</span>
            <span className="block font-bold text-slate-900 text-sm mt-1">Under Refrigerated Sea Transit</span>
            <span className="block text-xs text-slate-500 mt-0.5">Compliant with Rotterdam / APEDA standards</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Reviews List column (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-extrabold text-xl text-slate-900 flex items-center">
              <MessageSquare className="w-5 h-5 text-emerald-600 mr-2 shrink-0" />
              Client Endorsements ({reviewsList.length})
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {reviewsList.map((review) => (
                <div
                  id={`review-card-${review.id}`}
                  key={review.id}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all relative group flex flex-col justify-between"
                >
                  {/* Decorative Quote Icon */}
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-emerald-50 opacity-80 group-hover:text-emerald-100 transition-colors pointer-events-none" />

                  <div className="space-y-4">
                    {/* Star Row */}
                    <div className="flex text-amber-400 space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-current" : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Review Body */}
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Client Bio */}
                  <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-slate-50">
                    <img
                      src={review.avatar}
                      alt={review.clientName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block font-display font-bold text-sm text-slate-900">
                        {review.clientName}
                      </span>
                      <span className="block text-[10px] sm:text-xs text-slate-500">
                        {review.role}, <span className="text-emerald-700 font-semibold">{review.companyName}</span> ({review.location})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit review interactive form (Right 5 Columns) */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-md sticky top-24 space-y-6">
              <div className="space-y-2">
                <span className="text-emerald-600 font-bold uppercase text-[10px] tracking-wider block">Cooperative Trust</span>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  Submit Corporate Review
                </h3>
                <p className="text-slate-500 text-xs leading-normal">
                  Are you a current wholesale or distribution partner? Help our farming community by providing your supply chain feedback.
                </p>
              </div>

              {/* Success state */}
              {success && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center space-x-2.5 animate-bounce">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div className="text-xs">
                    <strong className="block">Review Saved Successfully!</strong>
                    <span>Your testimonial has been dynamically added to our listings below.</span>
                  </div>
                </div>
              )}

              <form id="client-review-form" onSubmit={handleSubmitReview} className="space-y-4">
                
                {/* Star rating picker */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Your Rating Score
                  </label>
                  <div className="flex items-center space-x-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        id={`star-btn-${starValue}`}
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        className="p-1 focus:outline-none hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            starValue <= rating 
                              ? "text-amber-400 fill-current" 
                              : "text-slate-200 hover:text-amber-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-500 ml-2">({rating} Stars)</span>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    id="review-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anand Mahindra"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Company / Org *
                    </label>
                    <input
                      id="review-company-input"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Spice Corp"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                      Your Corporate Role
                    </label>
                    <input
                      id="review-role-input"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Sourcing Manager"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Company Location
                  </label>
                  <input
                    id="review-location-input"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Delhi, India"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Textarea */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Supply Feedback *
                  </label>
                  <textarea
                    id="review-text-input"
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Describe garlic quality, curing, shipping packaging, sizing accuracy, and logistics punctuality..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  id="review-submit-btn"
                  type="submit"
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm tracking-wide transition-all shadow-md mt-2 flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Publish Supply Testimonial</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
