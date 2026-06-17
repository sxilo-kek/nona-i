import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-primary-light/40 bg-white py-6">
      <div className="mx-auto max-w-5xl px-4 text-center text-sm text-foreground/60">
        <p className="font-medium text-primary-dark">{site.name}</p>
        <p className="mt-1">{site.description}</p>
        <p className="mt-3">&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
