import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold text-[#56BC47] mb-4">404</h1>
        <p className="text-gray-300 mb-8">
          That page doesn&apos;t exist. Maybe it was a limited drop.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#56BC47] text-black font-bold py-3 px-8 rounded-full hover:bg-[#56BC47]/90 transition-colors"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
