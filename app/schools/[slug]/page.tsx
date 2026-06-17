import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContactSection from "../../components/ContactSection";
import { site } from "../../data/site";
import { getAllSchoolSlugs, getSchoolBySlug } from "../../data/schools";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllSchoolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) return { title: "Сургууль олдсонгүй" };

  return {
    title: `${school.name} | ${site.name}`,
    description: school.description,
  };
}

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-primary-light/50 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-primary-dark">{title}</h2>
      <div className="mt-3 text-foreground/80">{children}</div>
    </section>
  );
}

export default async function SchoolDetailPage({ params }: Props) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-10">
        <Link
          href="/#schools"
          className="mt-6 inline-block text-sm font-medium text-primary hover:underline"
        >
          ← Буцах
        </Link>

        <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={school.image}
            alt={school.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div className="mt-6">
          <p className="text-sm text-primary">
            {school.province} · {school.city}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-primary-dark sm:text-3xl">
            {school.name}
          </h1>
          <p className="mt-1 text-foreground/60">
            {school.nameEn} · {school.nameZh}
          </p>
          <span className="mt-3 inline-block rounded-full bg-primary-light/30 px-3 py-1 text-xs font-medium text-primary-dark">
            {school.type}
          </span>
        </div>

        <div className="mt-8 space-y-4">
          <InfoBlock title="Байршил">
            <p className="leading-relaxed">{school.location}</p>
          </InfoBlock>

          <InfoBlock title="Сургуулийн мэдээлэл">
            <p className="leading-relaxed">{school.description}</p>
          </InfoBlock>

          {school.scholarship && (
            <InfoBlock title="Тэтгэлэг">
              <p className="rounded-lg bg-primary-light/20 px-4 py-3 font-medium text-primary-dark">
                {school.scholarship}
              </p>
            </InfoBlock>
          )}

          <InfoBlock title="Элсэлтийн шаардлага">
            <ul className="space-y-2">
              <li>Нас: {school.requirements.age}</li>
              {school.requirements.gpa && <li>Голч дүн: {school.requirements.gpa}</li>}
              {school.requirements.health && <li>{school.requirements.health}</li>}
              {school.requirements.other?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </InfoBlock>

          <InfoBlock title="Төлбөр">
            <p>{school.tuition}</p>
          </InfoBlock>

          <InfoBlock title="Хөтөлбөрүүд">
            <ul className="space-y-2">
              {school.programs.map((program) => (
                <li key={program} className="flex items-center gap-2">
                  <span className="text-primary">•</span>
                  {program}
                </li>
              ))}
            </ul>
          </InfoBlock>

          <InfoBlock title="Онцлог">
            <div className="flex flex-wrap gap-2">
              {school.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-primary-light/25 px-3 py-1 text-sm text-primary-dark"
                >
                  {feature}
                </span>
              ))}
            </div>
          </InfoBlock>

          <InfoBlock title="Зурагнууд">
            <div className="grid gap-3 sm:grid-cols-3">
              {school.gallery.map((src, i) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={src}
                    alt={`${school.name} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 240px"
                  />
                </div>
              ))}
            </div>
          </InfoBlock>

          <ContactSection schoolName={school.name} />
        </div>
      </main>
      <Footer />
    </>
  );
}
