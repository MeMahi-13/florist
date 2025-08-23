"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products"); // ✅ call API route
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading products...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-semibold text-center py-10">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id} // 👈 MongoDB uses _id
            className="card bg-black shadow-lg rounded-md"
          >
            <img
              src={product.image}
              alt={product.name}
              className="object-cover rounded-t-md h-48 w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-sm">{product.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-green-500">{product.price}</span>
                <Link
                  className="bg-blue-400 px-5 py-2 text-black rounded-md"
                  href={`/products/${product._id}`} // 👈 use _id
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
