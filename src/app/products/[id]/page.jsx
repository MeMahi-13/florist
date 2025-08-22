"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const response = await fetch("/products.json");
        const products = await response.json();
        const found = products.find((p) => p.id === id);
        setProduct(found);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center text-gray-500 dark:text-gray-400">Loading product details...</p>;
  if (!product) return <p className="text-center text-red-500 dark:text-red-400">Product not found.</p>;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/2 h-64 overflow-hidden rounded-md">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {product.name}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {product.description}
          </p>
          <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {product.price}
          </p>
        </div>
      </div>
    </div>
  );
}
