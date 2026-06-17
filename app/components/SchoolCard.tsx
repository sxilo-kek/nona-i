import Image from "next/image";
import Link from "next/link";
import type { School } from "../data/schools";

export default function SchoolCard({ school }: { school: School }) {
  return (
    <Link
      href={`/schools/${school.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-primary-light/50 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative h-44">
        <Image
          src={school.image}
          alt={school.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {school.scholarship && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-white">
            Тэтгэлэгт
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-primary">{school.city}</p>
        <h3 className="mt-1 font-semibold text-primary-dark group-hover:text-primary">
          {school.name}
        </h3>
        <p className="mt-1 text-xs text-foreground/60">{school.nameZh}</p>
        <p className="mt-2 flex-1 text-sm text-foreground/80">{school.highlight}</p>
        <span className="mt-3 text-sm font-medium text-primary">
          Дэлгэрэнгүй үзэх →
        </span>
      </div>
    </Link>
  );
}
