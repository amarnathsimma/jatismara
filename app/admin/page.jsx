"use client";

import { useState } from "react";

export default function AdminPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    category: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        ...form,
        price: Number(form.price),
      }),
    });

   if (res.ok) {
  alert("Product Added Successfully!");

  setForm({
    name: "",
    price: "",
    image: "",
    description: "",
    category: "",
  });

  window.location.href = "/";
}
  };

  return (
    <div className="min-h-screen bg-[#f8f5f1] px-6 py-20">

      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl">

        <h1 className="text-4xl font-serif mb-10">
          Admin Dashboard
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value,
              })
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) =>
              setForm({
                ...form,
                image: e.target.value,
              })
            }
            className="w-full border p-4 rounded-xl"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            className="w-full border p-4 rounded-xl h-32"
          />

          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-full"
          >
            Add Product
          </button>

        </form>

      </div>

    </div>
  );
}