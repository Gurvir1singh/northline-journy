"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const SCOPES = [
  "Custom Kitchen",
  "Kitchen + Pantry & Mudroom",
  "Architectural Built-Ins",
  "Vanities & Wardrobes",
  "Full Residence Millwork",
];

const MOODS = [
  "Rift White Oak",
  "Black Walnut",
  "2K Matte Lacquer",
  "Mixed Timber & Stone",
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
    <div className="bg-[#FAF8F4] hairline-all p-7 md:p-11">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-10"
        >
          <div className="w-10 h-10 rounded-full bg-[#39453B] text-[#F5F2EC] flex items-center justify-center mb-6">
            <Check className="w-5 h-5" />
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E653E]">
            Inquiry Logged · Preview Mode
          </span>
          <h3 className="mt-3 font-serif text-3xl text-[#141311]">
            Thank you, {name}.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#534E47] max-w-md">
            On your live production site, this architectural brief for{" "}
            <strong className="font-medium text-[#141311]">{scope}</strong> ({mood}) in{" "}
            <strong className="font-medium text-[#141311]">
              {neighborhood || "Calgary, AB"}
            </strong>{" "}
            routes directly to your studio inbox or CRM.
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
            className="mt-8 font-mono text-xs tracking-[0.14em] uppercase text-[#141311] underline underline-offset-4 hover:text-[#8E653E]"
          >
            Submit Another Brief
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#6B655D] mb-3">
              01 · Project Scope
            </span>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((item) => {
                const active = scope === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? "bg-[#141311] text-[#F5F2EC]"
                        : "bg-transparent text-[#534E47] hairline-all hover:border-[#141311]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#6B655D] mb-3">
              02 · Timber Direction
            </span>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((item) => {
                const active = mood === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMood(item)}
                    className={`px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? "bg-[#8E653E] text-[#F5F2EC]"
                        : "bg-transparent text-[#534E47] hairline-all hover:border-[#141311]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div>
              <label
                htmlFor="nl-name"
                className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D] mb-2"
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
                className="w-full bg-transparent pb-2.5 text-sm text-[#141311] placeholder:text-[#A0998E] border-b border-[#141311]/20 focus:border-[#141311] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="nl-email"
                className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D] mb-2"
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
                className="w-full bg-transparent pb-2.5 text-sm text-[#141311] placeholder:text-[#A0998E] border-b border-[#141311]/20 focus:border-[#141311] focus:outline-none transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="nl-area"
                className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D] mb-2"
              >
                Calgary Neighbourhood / Foothills Area
              </label>
              <input
                id="nl-area"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="e.g. Elbow Park, Altadore, Springbank"
                className="w-full bg-transparent pb-2.5 text-sm text-[#141311] placeholder:text-[#A0998E] border-b border-[#141311]/20 focus:border-[#141311] focus:outline-none transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="nl-notes"
                className="block font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D] mb-2"
              >
                Brief Project Notes
              </label>
              <textarea
                id="nl-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Approximate dimensions, target move-in season, or builder/architect details..."
                className="w-full bg-transparent pb-2.5 text-sm text-[#141311] placeholder:text-[#A0998E] border-b border-[#141311]/20 focus:border-[#141311] focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="font-mono text-[10px] tracking-[0.1em] text-[#6B655D]">
              NEXT.JS INTERACTIVE BRIEF · NO DATA SENT
            </span>
            <button
              type="submit"
              className="px-7 py-3.5 text-xs font-medium tracking-[0.12em] uppercase bg-[#141311] text-[#F5F2EC] hover:bg-[#8E653E] transition-colors duration-300"
            >
              Request Site Measure
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
