// app/products/[id]/page.jsx
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="text-center py-10">Loading product...</p>;
  }

  if (!product || product.error) {
    return <p className="text-center py-10 text-red-500">Product not found</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link href="/products" className="text-blue-500 underline">
        ← Back to Products
      </Link>

      <div className="bg-white text-black shadow-md rounded-lg overflow-hidden mt-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-gray-700 mt-4">{product.description}</p>
          <p className="text-xl font-semibold text-green-600 mt-6">
            {product.price}
          </p>
        </div>
      </div>
    </div>
  );
}
