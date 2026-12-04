import Link from "next/link";
export default function NotFound() {
  return (
    <div className="pt-40 pb-32 bg-bone min-h-screen text-center px-5">
      <p className="display-xl text-7xl">404</p>
      <p className="mt-4 text-smoke/70">This page unfolded into nothing.</p>
      <Link href="/" className="inline-block mt-8 bg-ink text-bone px-7 py-4 text-xs tracking-widest2 font-bold">BACK HOME</Link>
    </div>
  );
}
