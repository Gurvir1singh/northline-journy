"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const SCOPES = [
  "Custom Kitchen",
  "Kitchen & Pantry",
  "Living Room Built-Ins",
  "Bathroom Vanity",
  "Closets & Mudroom",
];

const MOODS = [
  "White Oak",
  "Dark Walnut",
  "Pistachio / Green Paint",
  "Not Sure Yet",
];

export function ConsultationForm() {
  const [scope, setScope] = useState(SCOPES[0]);
  const [mood, setMood] = useState(MOODS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-sm border border-[#121C16]/20 shadow-sm p-7 md:p-10">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-10"
        >
          <div className="w-11 h-11 rounded-full bg-[#5C7A52] text-white flex items-center justify-center mb-5">
            <Check className="w-5 h-5" />
          </div>
          <h3 className="text-3xl font-semibold text-[#121C16]">
            Thanks, {name}!
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#2D3B32] max-w-md">
            We got your note for <strong className="font-semibold">{scope}</strong> ({mood}) in{" "}
            <strong className="font-semibold">{neighborhood || "Calgary"}</strong>. Our team will email you back within one business day.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setNeighborhood("");
              setNotes("");
            }}
            className="mt-7 px-5 py-2.5 text-xs font-semibold bg-[#121C16] text-white rounded-sm hover:bg-[#5C7A52] transition-colors"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <span className="block text-sm font-semibold text-[#121C16] mb-3">
              1. What do you need?
            </span>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((item) => {
                const active = scope === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors ${
                      active
                        ? "bg-[#121C16] text-white"
                        : "bg-[#F3F6F0] text-[#121C16] border border-[#121C16]/25 hover:border-[#121C16]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#121C16] mb-3">
              2. What wood or colour do you like?
            </span>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((item) => {
                const active = mood === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMood(item)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors ${
                      active
                        ? "bg-[#5C7A52] text-white"
                        : "bg-[#F3F6F0] text-[#121C16] border border-[#121C16]/25 hover:border-[#5C7A52]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
            <div>
              <label
                htmlFor="nl-name"
                className="block text-sm font-semibold text-[#121C16] mb-2"
              >
                Your Name *
              </label>
              <input
                id="nl-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Taylor"
                className="w-full bg-[#F7F9F5] px-4 py-3 text-sm font-medium text-[#121C16] placeholder:text-[#5B6B60] border border-[#121C16]/30 rounded-sm focus:bg-white focus:border-[#5C7A52] focus:outline-none focus:ring-2 focus:ring-[#5C7A52]/20 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="nl-email"
                className="block text-sm font-semibold text-[#121C16] mb-2"
              >
                Email Address *
              </label>
              <input
                id="nl-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#F7F9F5] px-4 py-3 text-sm font-medium text-[#121C16] placeholder:text-[#5B6B60] border border-[#121C16]/30 rounded-sm focus:bg-white focus:border-[#5C7A52] focus:outline-none focus:ring-2 focus:ring-[#5C7A52]/20 transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="nl-area"
                className="block text-sm font-semibold text-[#121C16] mb-2"
              >
                Where in Calgary do you live?
              </label>
              <input
                id="nl-area"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="e.g. Elbow Park, Altadore, Springbank"
                className="w-full bg-[#F7F9F5] px-4 py-3 text-sm font-medium text-[#121C16] placeholder:text-[#5B6B60] border border-[#121C16]/30 rounded-sm focus:bg-white focus:border-[#5C7A52] focus:outline-none focus:ring-2 focus:ring-[#5C7A52]/20 transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="nl-notes"
                className="block text-sm font-semibold text-[#121C16] mb-2"
              >
                Tell us a bit about your project
              </label>
              <textarea
                id="nl-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your room size, when you want to start, or any ideas you have..."
                className="w-full bg-[#F7F9F5] px-4 py-3 text-sm font-medium text-[#121C16] placeholder:text-[#5B6B60] border border-[#121C16]/30 rounded-sm focus:bg-white focus:border-[#5C7A52] focus:outline-none focus:ring-2 focus:ring-[#5C7A52]/20 transition-all resize-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="text-xs font-medium text-[#425247]">
              Free quote · No pressure
            </span>
            <button
              type="submit"
              className="px-7 py-3.5 text-xs font-semibold tracking-[0.04em] bg-[#121C16] text-white rounded-sm hover:bg-[#5C7A52] transition-colors duration-300"
            >
              Send My Request
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
