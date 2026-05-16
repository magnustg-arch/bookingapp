import Link from "next/link";

export default function StadfestingPage({
  searchParams,
}: {
  searchParams: { namn?: string };
}) {
  const namn = searchParams.namn ?? "gjest";

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow p-10 text-center max-w-md w-full">
        <div className="text-5xl mb-4">✓</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Takk for bookinga, {namn}!
        </h1>
        <p className="text-gray-500 mb-8">
          Vi gleder oss til å ta imot deg. Ei stadfesting vil bli sendt til
          e-posten din.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Tilbake til framsida
        </Link>
      </div>
    </main>
  );
}
