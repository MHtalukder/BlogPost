import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 px-4">
      {/* Card Container */}
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-10 text-center">
        {/* Title */}
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Blog<span className="text-blue-600">Cast</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-lg mb-8">
          A place where I share insights, tutorials, and experiences on
          <span className="font-medium text-gray-800">
            {" "}
            development & tech.
          </span>
        </p>

        {/* CTA Button */}
        <Link
          href="/blog"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md text-lg font-medium hover:bg-blue-700 transition"
        >
          🚀 Take Me to the Blog
        </Link>
      </div>
    </div>
  );
}
