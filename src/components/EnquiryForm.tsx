"use client";

import React, { useState } from "react";

interface EnquiryFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

export default function EnquiryForm({ compact = false, onSuccess }: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [course, setCourse] = useState("Commercial Pilot (CPL + IR) — $55k–$65k");
  const [qualification, setQualification] = useState("10+2 (Physics & Maths)");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSuccess) onSuccess();
  };

  if (submitted) {
    return (
      <div className="p-6 sm:p-8 bg-[#e4a83b]/15 rounded-2xl border border-[#020e25] text-center animate-fadeIn">
        <span className="material-symbols-outlined text-[#020e25] text-4xl mb-2">
          check_circle
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-[#020e25] mb-1">
          Thank You, {name || "Future Pilot"}!
        </h3>
        <p className="text-xs sm:text-sm text-[#62615d] max-w-md mx-auto mb-4">
          Your enquiry for <strong>{course}</strong> has been received. Our admissions team will reach out to you on WhatsApp or at{" "}
          <span className="font-semibold text-[#020e25]">{email || "your email"}</span>.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-4 py-2 rounded-full bg-[#090e1a] text-white text-xs font-bold hover:bg-[#e4a83b] hover:text-[#020e25] transition-colors cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass = compact
    ? "w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] placeholder:text-[#8c8a82] focus:outline-none focus:border-[#020e25]"
    : "w-full px-4 py-3 rounded-xl bg-white border border-[#d8d4ca] text-sm text-[#020e25] placeholder:text-[#8c8a82] focus:outline-none focus:border-[#020e25]";

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahul Sharma"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            WhatsApp / Phone *
          </label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            City &amp; Country *
          </label>
          <input
            required
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Delhi, India"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            Course Interested In
          </label>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className={inputClass}
          >
            <option>Commercial Pilot (CPL + IR) — $55k–$65k</option>
            <option>Private Pilot Licence (PPL)</option>
            <option>DGCA India Conversion Support</option>
            <option>Flight Instructor (FIL) — $3,000 Off</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#020e25] uppercase tracking-wide mb-1">
            Education / Status
          </label>
          <select
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className={inputClass}
          >
            <option>10+2 (Physics &amp; Maths)</option>
            <option>10+2 (Pursuing / Other Stream)</option>
            <option>Graduate / Working Professional</option>
            <option>Already Hold PPL</option>
          </select>
        </div>
      </div>

      <div className="pt-1.5">
        <button
          type="submit"
          className="w-full py-3.5 rounded-full bg-[#e4a83b] text-[#020e25] border border-[#020e25] text-xs font-bold uppercase tracking-wider tactile-shadow cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Request Free Callback</span>
          <span className="material-symbols-outlined text-[16px]">north_east</span>
        </button>
      </div>
    </form>
  );
}
