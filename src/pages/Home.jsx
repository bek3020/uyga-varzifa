import React, { useEffect, useState } from "react";

const Home = () => {
  const [products, setProducts] = useState([]); // products to'g'ri yozildi
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products); // products, not praducts
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;

  return (
    <main className="h-[1620px]">
      <div>
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <li key={product.id} className="border rounded p-3">
              <h2 className="font-semibold">{product.title}</h2>
              <p>{product.description}</p>
              <p className="text-green-600 font-bold">${product.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Home;
