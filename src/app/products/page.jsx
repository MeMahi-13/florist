// app/products/page.jsx
"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';

const ProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/products.json');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  return (
    <div className='max-w-7xl mx-auto'>
      <h1 className='text-4xl font-semibold text-center py-10'>Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="card bg-black shadow-lg">
            <img src={product.image} alt={product.name} className="object-cover rounded-t-md h-48 w-full" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-sm">{product.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-green-500">{product.price}</span>
                <Link className='bg-blue-400 px-5 py-2 text-black rounded-md' href={`/products/${product.id}`}>
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsSection;
