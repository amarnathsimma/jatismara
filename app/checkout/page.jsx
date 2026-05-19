"use client";

import { useCart } from "../../context/CartContext";

export default function CheckoutPage() {
 const { cart, setCart } = useCart();

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f5f1] px-6 py-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Left Side */}
        <div className="bg-white p-8 rounded-3xl">

          <h1 className="text-4xl font-serif mb-8">
            Checkout
          </h1>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border p-4 rounded-xl"
            />

            <textarea
              placeholder="Shipping Address"
              className="w-full border p-4 rounded-xl h-32"
            />

          </div>

          <button
  onClick={() => {
    alert("Order Placed Successfully!");

    setCart([]); // clear state
    localStorage.removeItem("cart");

    window.location.href = "/";
  }}
  className="mt-8 block text-center w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 transition"
>
  Place Order
</button>

        </div>

        {/* Right Side */}
        <div className="bg-white p-8 rounded-3xl h-fit">

          <h2 className="text-3xl font-serif mb-6">
            Order Summary
          </h2>

          <div className="space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between"
              >
                <p>
                  {item.name} × {item.quantity}
                </p>

                <p>
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}

          </div>

          <div className="border-t mt-6 pt-6 flex justify-between text-2xl font-semibold">
            <p>Total</p>
            <p>₹{total}</p>
          </div>

        </div>

      </div>

    </div>
  );
}