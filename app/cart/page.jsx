"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
 

 const {
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = useCart();

 const total = cart.reduce(
  (acc, item) =>
    acc + Number(item.price) * item.quantity,
  0
);

  return (
    <div className="min-h-screen bg-[#f8f5f1] px-6 py-20">

      <div className="max-w-5xl mx-auto">

        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-serif">
            Shopping Cart
          </h1>

          <Link
            href="/"
            className="border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
          >
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">
              Your cart is empty
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {cart.map((item) => (
  <div
    key={item.Id}
    className="bg-white rounded-3xl p-5 flex items-center gap-6"
  >

    <img
      src={item.image}
      alt={item.name}
      className="w-28 h-28 object-cover rounded-2xl"
    />

   <div className="flex-1">
  <h2 className="text-2xl font-serif">
    {item.name}
  </h2>

  <p className="text-gray-500 mt-2">
    ₹{item.price}
  </p>

  {/* Quantity Controls */}
  <div className="flex items-center gap-4 mt-4">

    <button
      onClick={() => decreaseQuantity(item._id)}
      className="w-10 h-10 rounded-full border border-black"
    >
      -
    </button>

    <span className="text-xl">
      {item.quantity}
    </span>

    <button
      onClick={() =>increaseQuantity(item._id)}
      className="w-10 h-10 rounded-full border border-black"
    >
      +
    </button>

  </div>
</div>

<button
  onClick={() => removeFromCart(item.id)}
  className="border border-red-500 text-red-500 px-4 py-2 rounded-full hover:bg-red-500 hover:text-white transition"
>
  Remove
</button>
  </div>
))}

            <div className="bg-white rounded-3xl p-8 mt-10">

              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-serif">
                  Total
                </h2>

                <p className="text-3xl">
                  ₹{total}
                </p>
              </div>

              <Link
  href="/checkout"
  className="mt-8 block text-center w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 transition"
>
  Proceed To Checkout
</Link>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}