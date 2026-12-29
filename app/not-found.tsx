import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] center px-5 py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="muted-text mb-6">
          The page you are looking for could not be found.
        </p>
        <Link
          href="/"
          className="bg-black text-white center capitalize py-2 px-5 rounded-lg cursor-pointer duration-300 hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
