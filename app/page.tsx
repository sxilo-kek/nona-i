import Header from "./components/Header";
import Schools from "./components/Schools";
import Footer from "./components/Footer";
import { site } from "./data/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-10">
        <section className="py-10 sm:py-14">
          <h1 className="text-3xl font-bold text-primary-dark sm:text-4xl">
            {site.nameMn}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground/80">{site.description}</p>
        </section>
        <Schools />
      </main>
      <Footer />
    </>
  );
}
