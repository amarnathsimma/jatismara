 
"use client";

import { useEffect, useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useParams, useRouter } from "next/navigation";

export default function ProductPage() {

  const params = useParams();

  const router = useRouter();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  useEffect(() => {

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {

        const foundProduct = data.find(
          (item) => item._id === params.id
        );

        setProduct(foundProduct);

      })
      .catch((error) => {
        console.log(error);
      });

  }, [params.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Loading Product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f5f1] px-6 py-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Product Image */}
        <div>

          <img
            src={
              product.image ||
              "https://via.placeholder.com/600x700?text=No+Image"
            }
            alt={product.name}
            className="w-full rounded-3xl object-cover"
          />

        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            {product.category}
          </p>

          <h1 className="text-4xl md:text-5xl font-serif mt-4">
            {product.name}
          </h1>

          <p className="text-2xl mt-6 text-gray-700">
            ₹{product.price}
          </p>

          <p className="mt-6 leading-8 text-gray-600">
            {product.description}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              router.push("/cart");
            }}
            className="mt-10 bg-black text-white px-8 py-4 rounded-full w-fit hover:bg-gray-800 transition"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}
