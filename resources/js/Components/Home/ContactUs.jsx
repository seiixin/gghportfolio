import React, { useState } from "react";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";

/* ===============================
   MESSAGE TEMPLATES
================================ */

const TEMPLATES = {
  "Software Development": `Project Type: Software Development

System Overview:
- What kind of system are you planning?

Core Features:
- Feature 1
- Feature 2
- Feature 3

Timeline:
- Target start:
- Target launch:

Budget Range:
- ₱

Additional Notes:
`,

  "Website Development": `Project Type: Website Development

Website Purpose:
- Company Profile / E-commerce / Portfolio

Pages Needed:
- Home
- About
- Services
- Contact

Timeline:
- Target launch date:

Budget Range:
- ₱

Additional Notes:
`,

  "Mobile App Development": `Project Type: Mobile App Development

Platform:
- Android / iOS / Both

App Concept:
- Short description

Key Features:
- Feature 1
- Feature 2

Timeline:
- Target release:

Budget Range:
- ₱

Additional Notes:
`,

  "Blockchain / Web3": `Project Type: Blockchain / Web3

Use Case:
- Token / DApp / Smart Contract / NFT

Network:
- Ethereum / Polygon / BSC

Required Components:
- Smart Contract
- Backend
- Frontend

Timeline:
- Target delivery:

Budget Range:
- ₱

Additional Notes:
`,

  "General Inquiry": `Inquiry Type: General

Message:
- Please describe your inquiry

Preferred Contact Method:
- Email / Phone

Additional Notes:
`,
};

export default function ContactUs() {
  const [inquiry, setInquiry] = useState("");
  const [message, setMessage] = useState("");

  function handleInquiryChange(e) {
    const value = e.target.value;
    setInquiry(value);
    setMessage(TEMPLATES[value] ?? "");
  }

  return (
    <section className="relative py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* HEADER */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight">Contact Us</h2>
          <p className="mt-4 text-white/70">
            Tell us about your project and we’ll get back to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
          {/* ================= LEFT INFO (NO GLASS) ================= */}
          <div className="order-2 md:order-1 space-y-8">
            <InfoCard
              icon={<HiOutlineLocationMarker />}
              title="Address"
              value="Fairview, Quezon City"
            />

            <InfoCard
              icon={<FiPhone />}
              title="Phone"
              value="09928041384"
            />

            <InfoCard
              icon={<HiOutlineMail />}
              title="Email"
              value="gghsoftware2024@gmail.com"
            />
          </div>

          {/* ================= FORM (GLASS ONLY HERE) ================= */}
          <div className="order-1 md:order-2">
            <div className="glass-panel">
              <h3 className="mb-8 text-2xl font-semibold">Send a Message</h3>

              <form
                action="https://formspree.io/f/mbddekgb"
                method="POST"
                className="space-y-8"
              >
                <GlassInput
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  required
                />

                <GlassInput
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  required
                />

                <select
                  name="inquiry"
                  value={inquiry}
                  onChange={handleInquiryChange}
                  required
                  className="glass-input w-full"
                >
                  <option value="" className="bg-black">
                    Select Inquiry Type
                  </option>
                  {Object.keys(TEMPLATES).map((key) => (
                    <option key={key} value={key} className="bg-black">
                      {key}
                    </option>
                  ))}
                </select>

                <textarea
                  name="message"
                  rows={10}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Select an inquiry type to load a template..."
                  className="glass-input w-full resize-none"
                />

                <input
                  type="hidden"
                  name="_subject"
                  value={`New Inquiry - ${inquiry || "GGH Software"}`}
                />

                <button type="submit" className="glass-button">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===============================
   SUB COMPONENTS
================================ */

/* FLAT, SOLID INFO CARD (NO GLASS) */
function InfoCard({ icon, title, value }) {
  return (
    <div className="flex items-start gap-5 rounded-2xl border border-white/10 bg-[#121212] p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl">
        {icon}
      </div>

      <div>
        <h4 className="text-sm uppercase tracking-wide text-white/60">
          {title}
        </h4>
        <p className="mt-1 text-base text-white break-all">
          {value}
        </p>

      </div>
    </div>
  );
}

function GlassInput({ type, name, placeholder, required }) {
  return (
    <input
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className="glass-input w-full"
    />
  );
}
