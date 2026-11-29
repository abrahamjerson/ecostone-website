import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-mist px-5 pt-24 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-brand/20">404</p>
        <h1 className="mt-4 text-3xl font-bold">This page isn&apos;t built yet.</h1>
        <p className="mt-3">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/projects/completed/" className="btn-outline">
            See our projects
          </Link>
        </div>
      </div>
    </section>
  );
}
