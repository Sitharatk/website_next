// app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 bg-gray-50">
      {/* Hero Section */}
      <div className="max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Welcome to <span className="text-blue-600">ShopEase</span>
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Discover the best products at unbeatable prices. Shop smart, shop easy!
        </p>
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200"
        >
          Shop Now
        </Link>
      </div>

      {/* Hero Image */}
      <div className="mt-12">
        <Image
          src="/hero-image.png" // put any image inside /public folder with this name
          alt="Shopping illustration"
          width={500}
          height={400}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
}
