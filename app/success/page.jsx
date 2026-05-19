"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f5f1]">

      <div className="bg-white p-12 rounded-3xl text-center max-w-xl">

        <h1 className="text-5xl font-serif mb-6">
          Order Successful 🎉
        </h1>

        <p className="text-gray-600 text-lg">
          Thank you for shopping with JATISMARA.
        </p>

        <Link
          href="/"
          className="mt-10 inline-block bg-black text-white px-8 py-4 rounded-full"
        >
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}