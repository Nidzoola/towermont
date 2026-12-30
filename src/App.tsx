import { ContactForm } from "./components/ContactForm";

const services = [
  {
    number: "01",
    title: "Najam kranova",
    description:
      "Kratkoročni i dugoročni najam provjerenih toranjskih i samomontirajućih kranova prilagođenih zahtjevima vašeg objekta.",
  },
  {
    number: "02",
    title: "Montaža i demontaža",
    description:
      "Sigurna i brza montaža, demontaža i premještanje kranova uz poštivanje svih tehničkih i sigurnosnih standarda.",
  },
  {
    number: "03",
    title: "Servis i podrška",
    description:
      "Redovni tehnički pregledi, hitne intervencije na terenu i tehničko savjetovanje kako vaše gradilište ne bi stajalo.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    alt: "Montaža krana na gradilištu",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    alt: "Toranjski kran u radu",
  },
  {
    src: "https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&w=800&q=80",
    alt: "Građevinska operativa",
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
    alt: "Tehnički pregled konstrukcije",
  },
  {
    src: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=800&q=80",
    alt: "Rad na visini",
  },
  {
    src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80",
    alt: "Industrijsko gradilište",
  },
];

function Logo() {
  return (
    <svg
      viewBox="0 0 380 80"
      className="h-10 sm:h-12 w-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="8" y="25" width="152" height="10" rx="1" fill="#E62319" />
      <rect x="24" y="25" width="10" height="44" rx="1" fill="#E62319" />
      <path
        d="M44 35 L44 47 M41 47 C41 51, 46 53, 44 57 C42 59, 39 58, 39 55"
        stroke="#E62319"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <text
        x="53"
        y="69"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="38"
        fill="#E62319"
        letterSpacing="-0.5"
      >
        OWER
      </text>
      <text
        x="167"
        y="69"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="38"
        fill="#1A1A1A"
        letterSpacing="-0.5"
      >
        MONT
      </text>
      <text
        x="292"
        y="69"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill="#1A1A1A"
      >
        d.o.o.
      </text>
    </svg>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-white text-brand-black antialiased selection:bg-brand-red selection:text-white">
      {/* Header / Navigacija */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 rounded"
            aria-label="TowerMont d.o.o. početna"
          >
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
            <a href="#usluge" className="hover:text-brand-red transition">
              Usluge
            </a>
            <a href="#galerija" className="hover:text-brand-red transition">
              Galerija
            </a>
            <a href="#kontakt" className="hover:text-brand-red transition">
              Lokacija i kontakt
            </a>
            <a
              href="#kontakt"
              className="bg-brand-red hover:bg-brand-darkRed text-white px-5 py-2.5 rounded-lg transition shadow-sm"
            >
              Zatraži ponudu
            </a>
          </nav>

          <a href="#kontakt" className="md:hidden bg-brand-red text-white text-xs font-bold px-4 py-2 rounded-lg">
            Upit
          </a>
        </div>
      </header>

      {/* Hero Sekcija */}
      <section className="relative bg-brand-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80"
          alt="Građevinski kran na gradilištu"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />

        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <span className="inline-block bg-brand-red/20 border border-brand-red/40 text-brand-red font-semibold text-xs uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Najam • Montaža • Servis
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Pouzdan najam i montaža <span className="text-brand-red">građevinskih kranova</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8">
              Brza isporuka, stručna montaža i redovno održavanje toranjskih kranova za stambene, poslovne i industrijske projekte.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#kontakt"
                className="bg-brand-red hover:bg-brand-darkRed text-white font-bold px-7 py-3.5 rounded-lg transition text-sm sm:text-base"
              >
                Zatraži ponudu
              </a>
              <a
                href="#galerija"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-lg transition text-sm sm:text-base backdrop-blur-sm"
              >
                Pogledaj projekte
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Osnovne usluge */}
      <section id="usluge" className="py-20 bg-brand-gray">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black mb-3">Naše usluge</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Kompletna podrška na vašem gradilištu — od planiranja do demontaže.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.number}
                className="bg-white p-7 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center mb-5 font-extrabold text-xl">
                  {service.number}
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galerija */}
      <section id="galerija" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black mb-2">Galerija radova</h2>
              <p className="text-gray-600">Izdvojeni kranovi i projekti s terena.</p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {galleryImages.length} fotografija
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div
                key={img.src}
                className="group overflow-hidden rounded-xl border border-gray-200 aspect-[4/3] bg-gray-100"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt i lokacija */}
      <section id="kontakt" className="py-20 bg-brand-gray border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <ContactForm />

            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Kontakt podaci</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-brand-black w-20 shrink-0">Firma:</span>
                    <span>TowerMont d.o.o.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-brand-black w-20 shrink-0">Lokacija:</span>
                    <span>Dopuniti adresu / grad</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-brand-black w-20 shrink-0">Telefon:</span>
                    <span className="text-brand-red font-semibold">Dopuniti broj</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-brand-black w-20 shrink-0">Email:</span>
                    <a
                      href="mailto:nikola.pervan21@gmail.com"
                      className="text-brand-red font-semibold hover:underline"
                    >
                      nikola.pervan21@gmail.com
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-brand-black w-20 shrink-0">Radno vr.:</span>
                    <span>Pon – Sub: 07:00 – 17:00</span>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm h-72 bg-gray-100 flex items-center justify-center text-sm text-gray-500 px-6 text-center">
                Mapa će biti dodana nakon potvrde lokacije klijenta.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-gray-400 py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {year} TowerMont d.o.o. Sva prava pridržana.</p>
          <p>Lokacija na upit</p>
        </div>
      </footer>
    </div>
  );
}
