"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

export default function Home() {
const { addToCart, cart } = useCart();

const [products, setProducts] = useState([]);

useEffect(() => {
fetch("/api/products")
.then((res) => res.json())
.then((data) => {
if (Array.isArray(data)) {
setProducts(data);
} else {
setProducts([]);
console.log(data);
}
})
.catch((error) => {
console.log(error);
setProducts([]);
});
}, []);

return ( <div className="bg-[#f8f5f1] text-black min-h-screen">

```
  {/* Navbar */}
  <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
    <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

      <h1 className="text-lg md:text-xl font-serif tracking-[0.45em]">
        JATISMARA
      </h1>

      <nav className="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-[0.25em]">
        <a href="#products">Shop</a>
        <a href="#about">About</a>
      </nav>

      <Link
        href="/cart"
        className="border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
      >
        Cart ({cart.length})
      </Link>

    </div>
  </header>

  {/* Hero Section */}
  <section className="relative h-[55vh] w-full overflow-hidden">

    <img
      src="https://picsum.photos/id/1011/1600/900"
      alt="Hero"
      className="absolute inset-0 w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-black/35" />

    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">

      <p className="uppercase tracking-[0.5em] mb-4 text-sm">
        Timeless Luxury Ethnic Wear
      </p>

      <h1 className="text-2xl md:text-4xl font-serif leading-snug max-w-xl mx-auto">
        Elegance Crafted For Modern Women
      </h1>

      <a
        href="#products"
        className="mt-10 border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition duration-300 inline-block"
      >
        Explore Collection
      </a>

    </div>

  </section>

  {/* Products */}
  <section
    id="products"
    className="max-w-6xl mx-auto px-4 py-20"
  >

    <div className="text-center mb-10">

      <p className="uppercase tracking-[0.3em] text-xs text-gray-500">
        New Arrivals
      </p>

      <h2 className="text-3xl md:text-4xl font-serif mt-3">
        Shop Our Collection
      </h2>

    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

      {products.map((product) => (
        <div
          key={product._id}
          className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition duration-300"
        >

          <Link href={`/product/${product._id}`}>

            <div className="overflow-hidden">

              <img
                src={
                  product.image
                    ? product.image
                    : "https://via.placeholder.com/400x500?text=No+Image"
                }
                alt={product.name}
                className="w-full h-48 object-cover hover:scale-105 transition duration-500"
              />

            </div>

            <div className="p-3 text-center">

              <h3 className="text-base font-serif">
                {product.name}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                ₹{product.price}
              </p>

            </div>

          </Link>

          <div className="px-3 pb-3">

            <button
              onClick={() => addToCart(product)}
              className="w-full border border-black py-2 rounded-full text-sm hover:bg-black hover:text-white transition"
            >
              Add To Cart
            </button>

          </div>

        </div>
      ))}

    </div>

  </section>

  {/* Footer */}
  <footer
    id="about"
    className="bg-black text-white py-10 mt-20"
  >

    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-14 items-start">

      <div>

        <h3 className="text-2xl font-serif mb-4">
          JATISMARA
        </h3>

        <p className="text-gray-400 leading-7">
          Luxury ethnic wear crafted with timeless elegance and modern sophistication.
        </p>

      </div>

      <div>

        <h4 className="uppercase tracking-widest mb-4 text-sm">
          Quick Links
        </h4>

        <div className="space-y-3 text-gray-400">
          <p>Shop</p>
          <p>About</p>
          <p>Contact</p>
        </div>

      </div>

      <div>

        <h4 className="uppercase tracking-widest mb-4 text-sm">
          Newsletter
        </h4>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 rounded-full text-black outline-none"
        />

        <button
          type="button"
          className="mt-4 bg-white text-black px-6 py-3 rounded-full w-full"
        >
          Subscribe
        </button>

      </div>

    </div>

  </footer>

</div>

);
}
