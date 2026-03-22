export default function Info() {
  return (
    <section id="infos" className="bg-[#1a0f0a] py-24 px-6 border-t border-[#C9A96E]/15">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-sans mb-3">
            Nous trouver
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5ECD7] mb-4">
            Infos pratiques
          </h2>
          <div className="w-16 h-px bg-[#C9A96E] mx-auto" />
        </div>

        <div className="grid sm:grid-cols-3 gap-10 text-center">
          {/* Adresse */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border border-[#C9A96E]/40 flex items-center justify-center text-[#C9A96E]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-[#C9A96E]">Adresse</h3>
            <div className="font-sans text-[#F5ECD7]/70 text-sm leading-relaxed">
              <p>4, allée du Peyrou</p>
              <p>34000 Montpellier</p>
              <p className="mt-2 text-[#F5ECD7]/40 text-xs">
                Face à la Promenade du Peyrou
              </p>
            </div>
          </div>

          {/* Horaires */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border border-[#C9A96E]/40 flex items-center justify-center text-[#C9A96E]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 15.5" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-[#C9A96E]">Horaires</h3>
            <div className="font-sans text-[#F5ECD7]/70 text-sm leading-relaxed space-y-1">
              <p>
                <span className="text-[#F5ECD7]/40">Lun – Ven</span>
                <br />
                12h00 – 14h30 · 19h00 – 22h30
              </p>
              <p>
                <span className="text-[#F5ECD7]/40">Sam</span>
                <br />
                12h00 – 15h00 · 19h00 – 23h00
              </p>
              <p>
                <span className="text-[#F5ECD7]/40">Dim</span>
                <br />
                Fermé
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border border-[#C9A96E]/40 flex items-center justify-center text-[#C9A96E]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.93 9.93a19.79 19.79 0 01-3.07-8.67A2 2 0 012.84 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-[#C9A96E]">Contact</h3>
            <div className="font-sans text-[#F5ECD7]/70 text-sm leading-relaxed space-y-2">
              <p>
                <a
                  href="tel:+33467123456"
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  +33 (0)4 67 12 34 56
                </a>
              </p>
              <p>
                <a
                  href="mailto:contact@echoppe-peyrou.fr"
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  contact@echoppe-peyrou.fr
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
