import React, { useEffect, useState } from "react";

const About = () => {
  const [bir, setBir] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setBir(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  });
  if (loading) return <p>Loading recipes...</p>;
  return (
    <>
      <main className="h-[620px]">
        <div>
          <h1 className="text-2xl font-bold mb-4">About </h1>
          <ul>
            {bir.map((bir) => (
              <li key={bir.id}>
                <h3 className="font-semibold">{bir.title}</h3>
                <p>{bir.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
};

export default About;
