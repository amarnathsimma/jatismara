"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function PaymentPage() {
  const { cart } = useCart();

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f5f1] px-6 py-20">

      <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl">

        <h1 className="text-4xl font-serif mb-10">
          Payment
        </h1>

        <div className="space-y-5">

          <button className="w-full border p-4 rounded-xl text-left hover:bg-gray-100">
            UPI Payment
          </button>

          <button className="w-full border p-4 rounded-xl text-left hover:bg-gray-100">
            Credit / Debit Card
          </button>

          <button className="w-full border p-4 rounded-xl text-left hover:bg-gray-100">
            Cash On Delivery
          </button>

        </div>

        <div className="border-t mt-10 pt-6 flex justify-between text-2xl">
          <p>Total</p>
          <p>₹{total}</p>
        </div>

        <Link
          href="/success"
          className="mt-10 block text-center bg-black text-white py-4 rounded-full"
        >
          Pay Now
        </Link>

      </div>

    </div>
  );
}