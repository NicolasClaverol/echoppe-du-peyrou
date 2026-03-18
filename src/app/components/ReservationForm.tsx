"use client";

import { useState, FormEvent } from "react";

type FormState = {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
};

const timeSlots = [
  "12:00", "12:30", "13:00", "13:30", "14:00",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
];

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "w-full bg-transparent border border-[#C9A96E]/30 text-[#F5ECD7] font-sans text-sm px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-[#F5ECD7]/25";

  const labelClass = "block font-sans text-[#C9A96E]/80 text-xs tracking-widest uppercase mb-2";

  if (submitted) {
    return (
      <section id="reservation" className="bg-[#120A06] py-24 px-6 border-t border-[#C9A96E]/15">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-16 h-16 border border-[#C9A96E] flex items-center justify-center mx-auto mb-6 text-[#C9A96E]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="font-serif text-3xl text-[#F5ECD7] mb-4">
            Merci, {form.name}&nbsp;!
          </h3>
          <p className="font-sans text-[#F5ECD7]/60 text-sm leading-relaxed">
            Votre demande de réservation pour {form.guests} personne{Number(form.guests) > 1 ? "s" : ""} le{" "}
            {form.date} à {form.time} a bien été reçue.
            <br />
            Nous vous confirmerons par e-mail dans les plus brefs délais.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-8 text-[#C9A96E] font-sans text-xs tracking-widest uppercase hover:text-[#F5ECD7] transition-colors"
          >
            Faire une nouvelle réservation
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="bg-[#120A06] py-24 px-6 border-t border-[#C9A96E]/15">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-sans mb-3">
            Réservation
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5ECD7] mb-4">
            Réserver une table
          </h2>
          <div className="w-16 h-px bg-[#C9A96E] mx-auto" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name + Email */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={labelClass}>
                Nom complet
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Jean Dupont"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Adresse e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jean@exemple.fr"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {/* Date + Time + Guests */}
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <label htmlFor="date" className={labelClass}>
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                style={{ colorScheme: "dark" }}
              />
            </div>
            <div>
              <label htmlFor="time" className={labelClass}>
                Heure
              </label>
              <select
                id="time"
                name="time"
                required
                value={form.time}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="" disabled>
                  -- Choisir --
                </option>
                {timeSlots.map((t) => (
                  <option key={t} value={t} className="bg-[#1a0f0a]">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="guests" className={labelClass}>
                Couverts
              </label>
              <select
                id="guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className={inputClass}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n} className="bg-[#1a0f0a]">
                    {n} {n === 1 ? "personne" : "personnes"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="bg-[#C9A96E] text-[#1a0f0a] font-sans font-semibold tracking-widest uppercase text-sm px-14 py-4 hover:bg-[#F5ECD7] transition-colors duration-300"
            >
              Réserver
            </button>
          </div>
        </form>

        <p className="text-center font-sans text-[#F5ECD7]/30 text-xs mt-8">
          Pour les groupes de plus de 8 personnes, contactez-nous directement au{" "}
          <a href="tel:+33467123456" className="text-[#C9A96E]/60 hover:text-[#C9A96E]">
            04 67 12 34 56
          </a>
        </p>
      </div>
    </section>
  );
}
