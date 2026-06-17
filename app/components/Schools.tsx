import { schools } from "../data/schools";
import SchoolCard from "./SchoolCard";

export default function Schools() {
  return (
    <section id="schools" className="py-10 sm:py-14">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary-dark">Сургуулиуд</h2>
        <p className="mt-2 text-foreground/80">
          Дэлгэрэнгүй мэдээлэл, элсэлтийн шаардлага болон холбоо барих хэсгийг сургууль бүрт оруулсан.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {schools.map((school) => (
          <SchoolCard key={school.slug} school={school} />
        ))}
      </div>
    </section>
  );
}
