"use client";

import { useState } from "react";
import { getTranslationsForLocale } from "@/lib/translations";

type QuoteFormProps = {
  locale: string;
  productName: string;
};

export default function QuoteForm({ locale, productName }: QuoteFormProps) {
  const [loading, setLoading] = useState(false);
  const t = getTranslationsForLocale(locale, "quoteForm");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    try {
      await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      alert(t.success);
    } catch (err) {
      console.error(err);
      alert(t.error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <form onSubmit={handleSubmit} className="border rounded-xl p-6 space-y-4">
      <h3 className="text-xl font-semibold">{t.title}</h3>

      <input name="product" defaultValue={productName} hidden />

      <input
        name="name"
        placeholder={t.namePlaceholder}
        className="w-full border p-2 rounded"
        required
      />

      <input
        name="company"
        placeholder={t.companyPlaceholder}
        className="w-full border p-2 rounded"
      />

      <input
        name="email"
        type="email"
        placeholder={t.emailPlaceholder}
        className="w-full border p-2 rounded"
        required
      />

      <input
        name="quantity"
        placeholder={t.quantityPlaceholder}
        className="w-full border p-2 rounded"
      />

      <textarea
        name="message"
        placeholder={t.messagePlaceholder}
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-white px-6 py-3 rounded-xl w-full"
      >
        {loading ? t.sending : t.submit}
      </button>
    </form>
  );
}
