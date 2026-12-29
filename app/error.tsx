"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-[60vh] center px-5 py-20">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Something went wrong.</h1>
        <button
          type="button"
          onClick={reset}
          className="bg-black text-white center capitalize py-2 px-5 rounded-lg cursor-pointer duration-300 hover:opacity-90"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
