"use client";

import { FormEvent, useState } from "react";
import { site } from "../data/site";

type Props = {
  schoolName?: string;
};

export default function ContactSection({ schoolName }: Props) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="rounded-xl border border-primary-light/50 bg-white p-5 sm:p-6">
      <h2 className="text-xl font-bold text-primary-dark">Холбоо барих</h2>
      {schoolName && (
        <p className="mt-1 text-sm text-foreground/70">
          <span className="font-medium text-primary-dark">{schoolName}</span> сургуулийн талаар асуулт илгээнэ үү.
        </p>
      )}

      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div className="space-y-3 text-sm">
          <div>
            <p className="font-medium text-primary-dark">Утас</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
              {site.phone}
            </a>
          </div>
          <div>
            <p className="font-medium text-primary-dark">И-мэйл</p>
            <a href={`mailto:${site.email}`} className="text-primary hover:underline">
              {site.email}
            </a>
          </div>
          <div>
            <p className="font-medium text-primary-dark">Хаяг</p>
            <p className="text-foreground/80">{site.address}</p>
          </div>
          <div>
            <p className="font-medium text-primary-dark">Ажлын цаг</p>
            <p className="text-foreground/80">{site.workingHours}</p>
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="flex h-full items-center justify-center rounded-lg bg-primary-light/20 p-6 text-center">
              <div>
                <p className="font-semibold text-primary-dark">Баярлалаа!</p>
                <p className="mt-1 text-sm text-foreground/70">Таны хүсэлтийг хүлээн авлаа.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                type="text"
                required
                placeholder="Таны нэр"
                className="w-full rounded-lg border border-primary-light/60 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <input
                name="phone"
                type="tel"
                required
                placeholder="Утасны дугаар"
                className="w-full rounded-lg border border-primary-light/60 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <textarea
                name="message"
                rows={3}
                placeholder="Асуултаа бичнэ үү..."
                className="w-full resize-none rounded-lg border border-primary-light/60 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
              >
                Илгээх
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
