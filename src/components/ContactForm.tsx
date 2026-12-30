import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

type ContactFormProps = {
  className?: string;
};

export function ContactForm({ className }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    setStatus("sending");
    setError("");

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.error || "Slanje nije uspjelo.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Greška pri slanju.");
    }
  }

  return (
    <div className={`bg-white p-8 rounded-2xl border border-gray-200 shadow-sm ${className}`}>
      <h2 className="text-3xl font-extrabold text-brand-black mb-2">Pošaljite upit</h2>
      <p className="text-gray-600 text-sm mb-6">
        Odgovaramo u najkraćem roku s informacijom o dostupnosti i cijeni.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
            Ime i prezime / Firma *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={status === "sending"}
            placeholder="npr. Gradnja d.o.o."
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
              Telefon *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              disabled={status === "sending"}
              placeholder="Unesite broj telefona"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              disabled={status === "sending"}
              placeholder="info@domena.com"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
            Opis projekta / Lokacija gradilišta *
          </label>
            <textarea
            id="message"
            name="message"
            rows={4}
            required
            disabled={status === "sending"}
            placeholder="Navedite lokaciju, okvirno trajanje najma i željenu visinu/doseg krana..."
            className="w-full h-32 resize-none px-4 py-2.5 rounded-lg border border-gray-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition"
          />

        </div>

        {status === "sent" && (
          <div
            role="status"
            className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
          >
            Upit je uspješno poslan. Javljamo vam se u najkraćem roku.
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-brand-red hover:bg-brand-darkRed disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition shadow-sm"
        >
          {status === "sending" ? "Slanje..." : "Pošalji upit"}
        </button>
      </form>
    </div>
  );
}
